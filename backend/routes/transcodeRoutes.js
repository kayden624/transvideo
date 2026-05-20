const express = require('express');
const router = express.Router();
const { handleTranscode } = require('../controllers/transcodeController');
const verifyToken = require('../middleware/authMiddleware'); // 加這行

// 加上驗證中介層
router.post('/transcode', verifyToken, handleTranscode);

module.exports = router;
