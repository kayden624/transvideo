// routes/authRoutes.js
const express = require('express');
const jwt = require('jsonwebtoken');
const router = express.Router();

// 假使用者（作業允許用硬編）
const users = [
  { username: 'admin', password: 'admin123', role: 'admin' },
  { username: 'user',  password: 'user123',  role: 'user'  }
];

router.post('/login', (req, res) => {
  const { username, password } = req.body || {};
  const user = users.find(u => u.username === username && u.password === password);
  if (!user) return res.status(401).json({ message: 'login failed' });

  const token = jwt.sign(
    { username: user.username, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: '1h' }
  );
  res.json({ message: 'Login successful', token });
});

module.exports = router;
