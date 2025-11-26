const mongoose = require('mongoose');

const scheduleSchema = new mongoose.Schema({
  lesson_name: { type: String, required: true },
  lesson_days: [{ type: String }], // Məs: "Monday", "2023-10-10" və s.
  syllabus: { type: String } // PDF faylının yolu
}, { timestamps: true });

module.exports = mongoose.model('Schedule', scheduleSchema);