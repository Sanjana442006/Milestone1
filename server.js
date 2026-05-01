const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const logger = require('./middleware/logger');

dotenv.config();
connectDB();

const app = express();

app.use(express.json());
app.use(logger);

app.use('/assignments', require('./routes/assignmentRoutes'));
app.use('/assignments', require('./routes/submissionRoutes'));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));