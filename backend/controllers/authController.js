const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');

// 假資料庫（模擬兩個使用者）
const users = [
  {
    id: 1,
    username: 'admin',
    password: bcrypt.hashSync('admin123', 10),
    role: 'admin'
  },
  {
    id: 2,
    username: 'guest',
    password: bcrypt.hashSync('guest123', 10),
    role: 'guest'
  }
];

// 登入處理
const login = (req, res) => {
  const { username, password } = req.body;
  const user = users.find(u => u.username === username);
  if (!user) return res.status(401).json({ error: 'The user does not exist' });

  const isMatch = bcrypt.compareSync(password, user.password);
  if (!isMatch) return res.status(401).json({ error: 'The password is incorrect' });

  const token = jwt.sign(
    { id: user.id, username: user.username, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: '1h' }
  );

  res.json({
    message: 'Login successful',
    token
  });
};

module.exports = { login };
