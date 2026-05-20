const path = require('path');
const multer = require('multer');

// 設定檔案儲存方式
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/');
  },
  filename: function (req, file, cb) {
    const ext = path.extname(file.originalname);
    const uniqueName = Date.now() + '-' + Math.round(Math.random() * 1E9) + ext;
    cb(null, uniqueName);
  }
});

const upload = multer({ storage: storage });

// 上傳處理
const handleUpload = (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'Please provide the film file' });
  }
  res.status(200).json({
    message: 'Upload successful',
    filename: req.file.filename,
    path: `/uploads/${req.file.filename}`
  });
};

module.exports = {
  upload,
  handleUpload
};
