const jwt = require('jsonwebtoken');

const verifyToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Insufficient or incorrectly formatted authorization headers' });
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // 把解碼後的使用者資訊放進 req.user
    next();
  } catch (err) {
    return res.status(403).json({ error: 'Token is invalid or has expired' });
  }
};

module.exports = verifyToken;
