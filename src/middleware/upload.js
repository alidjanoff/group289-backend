const multer = require('multer');
const path = require('path');

// Faylın hara və hansı adla yadda saxlanacağını təyin edirik
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname)); // unikal ad
  }
});

const fileFilter = (req, file, cb) => {
  // Sadəcə şəkil və PDF qəbul edək
  if (file.mimetype.startsWith('image/') || file.mimetype === 'application/pdf') {
    cb(null, true);
  } else {
    cb(new Error('Only images and PDFs are allowed!'), false);
  }
};

const upload = multer({ 
  storage: storage,
  fileFilter: fileFilter
});

module.exports = upload;