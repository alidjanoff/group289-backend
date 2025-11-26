const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
  full_name: { type: String, required: true },
  age: { type: Number, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String },
  address: { type: String },
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  student_image: { type: String, default: '' }, // URL path
  lesson_schedule: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Schedule' }],
  absent_mark_count: { type: Number, default: 0 },
  lesson_grade: [
    {
      lesson_id: { type: String }, // Sadəcə ID string kimi saxlayırıq (tələbə əsasən)
      grade: { type: Number }
    }
  ],
  exam_grade: [
    {
      exam_id: { type: String },
      grade: { type: Number }
    }
  ]
}, { timestamps: true });

module.exports = mongoose.model('Student', studentSchema);