const express = require('express');
const router = express.Router();
const Assignment = require('../models/Assignment');

// Create assignment
router.post('/', async (req, res) => {
  try {
    const { title, subject, description, dueDate } = req.body;

    if (!title || !dueDate) {
      return res.status(400).json({ message: "Title and due date required" });
    }

    const assignment = new Assignment({
      title, subject, description, dueDate
    });

    await assignment.save();
    res.status(201).json(assignment);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get all assignments
router.get('/', async (req, res) => {
  const assignments = await Assignment.find();
  res.json(assignments);
});

// Get one assignment
router.get('/:id', async (req, res) => {
  const assignment = await Assignment.findById(req.params.id);
  res.json(assignment);
});

// Update assignment
router.put('/:id', async (req, res) => {
  const updated = await Assignment.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(updated);
});

// Delete assignment
router.delete('/:id', async (req, res) => {
  await Assignment.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted successfully" });
});

module.exports = router;