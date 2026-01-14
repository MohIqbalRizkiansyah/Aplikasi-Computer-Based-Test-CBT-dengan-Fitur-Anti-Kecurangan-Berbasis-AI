// Definisi URL API - Proctor
const express = require('express');
const router = express.Router();
const proctorController = require('../controllers/proctorController');
const uploadMiddleware = require('../middleware/uploadMiddleware');

router.post('/log-cheat', uploadMiddleware.single('evidence'), proctorController.logCheat);

module.exports = router;
