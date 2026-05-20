const ffmpeg = require('fluent-ffmpeg');
const path = require('path');
const fs = require('fs');

const LOG_FILE = path.join(__dirname, '..', 'uploads', 'transcode-log.json');

// 從環境變數讀取 TEST_MODE
const TEST_MODE = process.env.TEST_MODE === 'true';

function appendLog(entry) {
  try {
    let logs = [];
    if (fs.existsSync(LOG_FILE)) {
      logs = JSON.parse(fs.readFileSync(LOG_FILE, 'utf8'));
      if (!Array.isArray(logs)) logs = [];
    }
    logs.push(entry);
    fs.writeFileSync(LOG_FILE, JSON.stringify(logs, null, 2));
  } catch (e) {
    console.error('Failed to write transcode log:', e);
  }
}

const handleTranscode = (req, res) => {
  const filename = req.body?.filename;
  if (!filename) return res.status(400).json({ error: 'Missing filename' });

  const inputPath = path.join(__dirname, '..', 'uploads', filename);
  if (!fs.existsSync(inputPath)) {
    return res.status(404).json({ error: 'Original video file not found' });
  }

  // 如果多次轉一樣的檔，避免覆蓋：加時間戳
  const stamp = Date.now();
  const outputFilename = `480p_${stamp}_${filename}`;
  const outputPath = path.join(__dirname, '..', 'uploads', outputFilename);

  const startAt = Date.now();

  // 建立 ffmpeg 指令
  const command = ffmpeg(inputPath)
    .outputOptions([
      '-vf', 'scale=-2:480', // 高度 480p，寬度自動為偶數
      '-c:v', 'libx264',
      '-crf', '23',
      '-preset', 'slow'
    ])
    .on('end', () => {
      const durationMs = Date.now() - startAt;

      //  寫入 metadata / log
      appendLog({
        user: req.user?.username || 'anonymous',
        input: filename,
        output: TEST_MODE ? 'discarded' : outputFilename,
        startedAt: new Date(startAt).toISOString(),
        finishedAt: new Date().toISOString(),
        durationMs
      });

      console.log('File conversion completed:', TEST_MODE ? '(discarded)' : outputFilename);
      res.status(200).json({
        message: 'File conversion successful',
        input: `/uploads/${filename}`,
        output: TEST_MODE ? 'discarded' : `/uploads/${outputFilename}`,
        durationMs
      });
    })
    .on('error', (err) => {
      console.error('File conversion error:', err);
      appendLog({
        user: req.user?.username || 'anonymous',
        input: filename,
        error: String(err),
        failedAt: new Date().toISOString()
      });
      res.status(500).json({ error: 'File conversion failed' });
    });

  //  根據 TEST_MODE 來決定輸出到哪裡
  if (TEST_MODE) {
    command.output('/dev/null').format('mp4').run(); // Mac/Linux
    // command.output('nul').format('mp4').run();    // Windows
  } else {
    command.save(outputPath);
  }
};

module.exports = { handleTranscode };
