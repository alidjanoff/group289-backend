const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
  const token = req.header('token'); // Header-dən 'token' açarını oxuyuruq
  
  if (!token) {
    return res.status(401).json({ message: 'No token, authorization denied' });
  }

  try {
    // "Bearer " hissəsini təmizləyirik (əgər varsa)
    const tokenString = token.startsWith('Bearer ') ? token.slice(7, token.length) : token;
    
    const decoded = jwt.verify(tokenString, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    res.status(401).json({ message: 'Token is not valid' });
  }
};