# 使用輕量 Node.js 映像
FROM node:20-slim

# 安裝 ffmpeg
RUN apt-get update && apt-get install -y ffmpeg && rm -rf /var/lib/apt/lists/*

# 設定工作目錄
WORKDIR /app

# 複製 package.json 和安裝套件
COPY package*.json ./
RUN npm install

# 複製全部程式碼
COPY . .

# 確保 uploads 資料夾存在（存影片與 log）
RUN mkdir -p /app/uploads

# 開放 Port
EXPOSE 3000

# 啟動應用程式
CMD ["npm", "start"]
