const express = require('express');
const router = express.Router();
const controller = require('../controllers/studentController');
const auth = require('../middleware/auth');
const upload = require('../middleware/upload');

router.get('/student', auth, controller.getStudentProfile);
// PUT üçün şəkli yeniləyə biləcəyimizi nəzərə alaraq upload.single əlavə edirik
router.put('/student/:id', auth, upload.single('student_image'), controller.updateStudent);
router.post('/absent-mark', auth, controller.addAbsentMark);

module.exports = router;