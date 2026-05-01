const express = require('express');
const router = express.Router();

const Assignment = require('../models/Assignment');
const Submission = require('../models/Submission');

// Submit assignment
router.post('/:id/submit', async (req, res) => {
  try {
    const assignment = await Assignment.findById(req.params.id);

    if (!assignment) {
      return res.status(404).json({ message: "Assignment not found" });
    }

    if (new Date() > assignment.dueDate) {
      assignment.status = 'closed';
      await assignment.save();
    }

    if (assignment.status === 'closed') {
      return res.status(400).json({ message: "Assignment closed" });
    }

    const { studentName, content } = req.body;

    // Duplicate check
    const existing = await Submission.findOne({
      assignmentId: assignment._id,
      studentName
    });

    if (existing) {
      return res.status(400).json({ message: "Already submitted" });
    }

    const submission = new Submission({
      assignmentId: assignment._id,
      studentName,
      content
    });

    await submission.save();
    res.status(201).json(submission);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get submissions
router.get('/:id/submissions', async (req, res) => {
  const submissions = await Submission.find({
    assignmentId: req.params.id
  });

  res.json(submissions);
});

module.exports = router;