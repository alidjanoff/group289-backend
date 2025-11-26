const Student = require('../models/Student');
const Schedule = require('../models/Schedule');

exports.getStudentProfile = async (req, res) => {
  try {
    // req.user.userId auth middleware-dən gəlir
    const student = await Student.findById(req.user.userId).select('-password');
    
    if (!student) return res.status(404).json({ message: 'Student not found' });
    
    // Şəkil üçün tam URL yaradaq
    const studentData = student.toObject();
    if (studentData.student_image) {
        studentData.student_image = `${req.protocol}://${req.get('host')}/${studentData.student_image}`;
    }

    res.status(200).json(studentData);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateStudent = async (req, res) => {
  try {
    const { id } = req.params;
    const { email, phone, address, lesson_grade, exam_grade, lesson_schedule } = req.body;
    
    let updateData = {
      email, phone, address
    };

    // Fayl varsa əlavə edirik
    if (req.file) {
      updateData.student_image = req.file.path.replace(/\\/g, "/"); // Windows path fix
    }

    // Array məlumatlarını parse edirik (çünki form-data string kimi göndərir)
    // Postman-də bu dataları array kimi yox, hər birini ayrı key-lə göndərmək lazımdır 
    // və ya JSON string kimi göndərib burada parse etmək lazımdır.
    // Sadəlik üçün birbaşa body-dən gələni yoxlayırıq.
    
    if (lesson_grade) updateData.lesson_grade = typeof lesson_grade === 'string' ? JSON.parse(lesson_grade) : lesson_grade;
    if (exam_grade) updateData.exam_grade = typeof exam_grade === 'string' ? JSON.parse(exam_grade) : exam_grade;
    if (lesson_schedule) updateData.lesson_schedule = typeof lesson_schedule === 'string' ? JSON.parse(lesson_schedule) : lesson_schedule;

    const updatedStudent = await Student.findByIdAndUpdate(id, updateData, { new: true }).select('-password');

    res.status(200).json(updatedStudent);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.addAbsentMark = async (req, res) => {
  try {
    const { student_id, lesson_id } = req.body;
    
    // Qayıb sayını artırırıq
    const student = await Student.findByIdAndUpdate(
        student_id, 
        { $inc: { absent_mark_count: 1 } },
        { new: true }
    );

    if(!student) return res.status(404).json({message: "Student not found"});

    res.status(200).json({ message: "Absent mark added", current_count: student.absent_mark_count });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};