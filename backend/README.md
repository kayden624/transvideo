# Transvideo API

This project is a Node.js + Express REST API for video uploading and transcoding using FFmpeg, containerised with Docker and deployed on AWS EC2.

---

## Features

- JWT login (admin / admin123)  
- Upload MP4 video files to the server  
- Transcode uploaded videos to 480p resolution using FFmpeg  
- Automatically stores original and transcoded videos in the `uploads/` folder  
- **Structured data:** JSON job log (`uploads/transcode-log.json`) with user, input/output, timestamps  
- **Unstructured data:** Binary MP4 video files (`uploads/`)  
- Dockerized for easy deployment on EC2  

---

## Tech Stack

- Node.js  
- Express.js  
- Multer (for file uploads)  
- Fluent-ffmpeg (video transcoding)  
- Docker  
- AWS EC2 (Ubuntu)  

---

## Installation (Local)

```bash
git clone <your-repo-url>
cd transvideo
npm install
npm start
```

Visit `http://localhost:3000` to confirm it's running.

---

## Docker Build & Run

```bash
docker build -t transvideo .
docker run -d -p 3000:3000 --name transvideo transvideo
```

App will be available at `http://<your-server-ip>:3000`.

---

## API Endpoints

### 1. Login  
**POST** `/api/login`  
Body (JSON):  
```json
{
  "username": "admin",
  "password": "admin123"
}
```
Response: JWT token for authentication.

---

### 2. Upload Video  
**POST** `/api/upload`  
Form-data body:  
```
key: video, value: [video file]
```
Response includes generated filename.

---

### 3. Transcode Video  
**POST** `/api/transcode`  
Headers:  
```
Authorization: Bearer <token>
```
Body (JSON):  
```json
{
  "filename": "uploaded-filename.mp4",
  "preset": "h264_720p"
}
```
Response confirms transcoding started.

---

## Deployment on EC2

1. Launch EC2 instance (Ubuntu) + open port **3000** in security group.  
2. SSH into instance using `.pem` file:  
   ```bash
   ssh -i ~/Downloads/your-key.pem ubuntu@<public-ip>
   ```
3. Install Docker and Node.js if not already.  
4. SCP your project to EC2:  
   ```bash
   scp -i ~/Downloads/your-key.pem -r ~/Desktop/transvideo ubuntu@<public-ip>:/home/ubuntu/
   ```
5. SSH in and build/run Docker image:  
   ```bash
   cd transvideo
   docker build -t transvideo .
   docker run -d -p 3000:3000 --name transvideo transvideo
   ```

---

## Restart after shutdown

```bash
ssh -i ~/Downloads/your-key.pem ubuntu@<public-ip>
sudo docker start transvideo
```

---

## Folder Structure

```
transvideo/
├── controllers/
│   ├── authController.js
│   ├── transcodeController.js
│   └── uploadController.js
├── routes/
│   ├── authRoutes.js
│   ├── transcodeRoutes.js
│   └── uploadRoutes.js
├── uploads/               # stores uploaded + transcoded files + transcode-log.json
├── Dockerfile
├── .env
├── index.js
├── package.json
```

---

## Author

Yikai Chiang (Kayden) @ QUT (CAB432 Assessment)

---

## License

MIT
