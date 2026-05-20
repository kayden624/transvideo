const express = require('express');
const dotenv = require('dotenv');
const path = require('path');

const app = express();
dotenv.config();

// 中介層
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 提供靜態檔案存取（影片下載）
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// 路由 & 中介層
const authRoutes = require('./routes/authRoutes');
const uploadRoutes = require('./routes/uploadRoutes');
const transcodeRoutes = require('./routes/transcodeRoutes');
const listRoutes = require('./routes/listRoutes');   // 引入 listRoutes
const verifyToken = require('./middleware/authMiddleware'); 

// 掛載順序：登入（開放）→ 其它路由（需驗證）
app.use('/api', authRoutes);                        
app.use('/api', verifyToken, uploadRoutes);         
app.use('/api', verifyToken, transcodeRoutes);
app.use('/api', verifyToken, listRoutes);           // 掛載 listRoutes

// 測試首頁
app.get('/', (req, res) => {
  res.send('Video Transcoder API is running!');
});

// 啟動伺服器
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
