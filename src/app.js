const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

// Konfiqurasiya
dotenv.config();
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(morgan('dev'));
app.use(express.json()); // JSON body parser
app.use(express.urlencoded({ extended: true }));

// Statik qovluq (faylları görmək üçün)
app.use('/uploads', express.static('uploads'));

// Routelar
const authRoutes = require('./routes/authRoutes');
const studentRoutes = require('./routes/studentRoutes');
const scheduleRoutes = require('./routes/scheduleRoutes');

app.use('/api/v1', authRoutes);
app.use('/api/v1', studentRoutes);
app.use('/api/v1', scheduleRoutes);

module.exports = app;