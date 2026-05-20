const express = require('express');
const fs = require('fs');
const path = require('path');
const verifyToken = require('../middleware/authMiddleware');

const router = express.Router();
const LOG_FILE = path.join(__dirname, '..', 'uploads', 'transcode-log.json');

// GET /api/list → 回傳該使用者的檔案紀錄（支援分頁與排序）
router.get('/list', verifyToken, (req, res) => {
  try {
    if (!fs.existsSync(LOG_FILE)) {
      // 沒有紀錄檔時，維持回傳結構一致
      return res.json({ total: 0, limit: 0, offset: 0, order: 'desc', items: [] });
    }

    // 讀取全部紀錄
    let logs = JSON.parse(fs.readFileSync(LOG_FILE, 'utf8')) || [];

    // 只回傳當前使用者的紀錄（authMiddleware 需設好 req.user.username）
    logs = logs.filter(entry => entry.user === req.user?.username);

    // 參數：limit / offset / order（asc|desc，預設 desc）
    const limit = Math.max(1, Math.min(parseInt(req.query.limit || '100', 10), 500));
    const offset = Math.max(0, parseInt(req.query.offset || '0', 10));
    const order = (req.query.order || 'desc').toLowerCase() === 'asc' ? 'asc' : 'desc';

    // 以 startedAt 排序
    logs.sort((a, b) => new Date(a.startedAt) - new Date(b.startedAt));
    if (order === 'desc') logs.reverse();

    // 分頁
    const total = logs.length;
    const items = logs.slice(offset, offset + limit);

    return res.json({ total, limit, offset, order, items });
  } catch (err) {
    console.error('Failed to read the list:', err);
    return res.status(500).json({ error: 'Failed to read the list' });
  }
});

module.exports = router;
