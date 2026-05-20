const express = require('express');
const router = express.Router();
const { upload, handleUpload } = require('../controllers/uploadController');
const verifyToken = require('../middleware/authMiddleware'); // 加這行

// ✅ 加上驗證中介層
router.post('/upload', verifyToken, upload.single('video'), handleUpload);

module.exports = router;
