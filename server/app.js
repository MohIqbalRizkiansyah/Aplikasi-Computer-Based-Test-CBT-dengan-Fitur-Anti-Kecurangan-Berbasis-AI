const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');

// Load environment variables
dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/storage', express.static(path.join(__dirname, 'storage')));

// Database Connection
const db = require('./config/database');

// Routes Placeholder
// const authRoutes = require('./routes/authRoutes');
// const examRoutes = require('./routes/examRoutes');
// const proctorRoutes = require('./routes/proctorRoutes');

// app.use('/api/auth', authRoutes);
// app.use('/api/exam', examRoutes);
// app.use('/api/proctor', proctorRoutes);

app.get('/', (req, res) => {
  res.send('CBT AI Proctoring API is running...');
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
