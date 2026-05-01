Assignment Workflow and Submission Tracking System

Overview
This is a backend system built using Node.js, Express, and MongoDB to manage assignments and submissions.

Features
- Create assignments
- Update and delete assignments
- Submit assignments
- Prevent late submissions
- Assignment status handling (active/closed)
- Logging middleware

Tech stack
- Node.js
- Express.js
- MongoDB
- Mongoose


API endpoints

Assignments
- POST /assignments
- GET /assignments
- GET /assignments/:id
- PUT /assignments/:id
- DELETE /assignments/:id

Submissions
- POST /assignments/:id/submit
- GET /assignments/:id/submissions