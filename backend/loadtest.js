const axios = require("axios");

const API_BASE = "http://localhost:3000/api";
const USER = { username: "admin", password: "admin123" };

let token = "";

// 先登入拿 token
async function login() {
  const res = await axios.post(`${API_BASE}/login`, USER);
  token = res.data.token;
  console.log("Login success, got token:", token.slice(0, 20) + "...");
}

// 發送轉檔請求
async function sendRequest(i) {
  try {
    const body = {
      filename: "test01.mp4",   // 只傳檔名，不傳檔案
      preset: "h264_720p"
    };

    const res = await axios.post(`${API_BASE}/transcode`, body, {
      headers: { Authorization: `Bearer ${token}` }
    });
    console.log(`[${i}] Job started:`, res.data);
  } catch (err) {
    console.error(
      `[${i}] Error:`,
      err.response?.status,
      err.response?.data || err.message
    );
  }
}

// 主程式：跑 5 分鐘後自動結束
async function main() {
  await login();
  let i = 0;
  const start = Date.now();

  while (true) {
    i++;
    sendRequest(i);
    await new Promise((r) => setTimeout(r, 500));

    if (Date.now() - start > 5 * 60 * 1000) {
      console.log("Load test finished (5 minutes)");
      process.exit(0);
    }
  }
}

main();
