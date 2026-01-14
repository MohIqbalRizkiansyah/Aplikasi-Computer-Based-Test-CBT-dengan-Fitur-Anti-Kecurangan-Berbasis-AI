// Definisi URL API - Exam
const express = require('express');
const router = express.Router();
const examController = require('../controllers/examController');
const authMiddleware = require('../middleware/authMiddleware');

router.use(authMiddleware);
router.get('/', examController.getExams);
router.post('/submit', examController.submitExam);

module.exports = router;
