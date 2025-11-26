const express = require('express');
const router = express.Router();
const controller = require('../controllers/scheduleController');
const auth = require('../middleware/auth');
const upload = require('../middleware/upload');

// Syllabus PDF faylı olduğu üçün upload middleware istifadə edirik
router.post('/schedule', auth, upload.single('syllabus'), controller.createSchedule);
router.get('/schedule', auth, controller.getSchedules);

module.exports = router;