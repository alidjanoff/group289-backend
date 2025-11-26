const Student = require('../models/Student');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

exports.register = async (req, res) => {
  try {
    const { full_name, age, email, phone, address, username, password } = req.body;

    // Mövcudluğunu yoxla
    let existingUser = await Student.findOne({ username });
    if (existingUser) return res.status(400).json({ message: 'Username already exists' });

    // Şifrəni hashlə
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newStudent = new Student({
      full_name, age, email, phone, address, username,
      password: hashedPassword
    });

    await newStudent.save();

    // Token yarat
    const payload = { userId: newStudent._id };
    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '24h' });

    res.status(201).json({ access_token: `Bearer ${token}` });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { username, password } = req.body;

    const student = await Student.findOne({ username });
    if (!student) return res.status(400).json({ message: 'Invalid credentials' });

    const isMatch = await bcrypt.compare(password, student.password);
    if (!isMatch) return res.status(400).json({ message: 'Invalid credentials' });

    const payload = { userId: student._id };
    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '24h' });

    res.status(200).json({ access_token: `Bearer ${token}` });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};