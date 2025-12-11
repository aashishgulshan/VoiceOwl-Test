# 🎙️ VoiceOwl – Full Stack Transcription Platform

VoiceOwl is a full-stack transcription system built using **Node.js (TypeScript)**, **MongoDB**, and **React 19**.  
It allows users to submit audio URLs, generate transcriptions, and view previously saved transcriptions.  
This project includes a **mock Azure Speech-to-Text** integration to simulate a real-world workflow.

This assignment showcases:
- Clean backend architecture (Controller → Service → Model)
- Clean frontend UI with React 19 + Tailwind CSS
- Scalable code structure suitable for production
- Strong TypeScript usage across the stack

---

# 🚀 Features

## 🧠 Backend (Node.js + Express + TypeScript + MongoDB)
- Submit audio URLs to generate transcriptions
- Mock download simulation
- Mock Azure STT integration
- MongoDB storage with timestamps
- Filter records from the last 30 days
- Clean request/response handlers for consistency
- Central error handling middleware
- Fully typed models & services

## 🖥 Frontend (React 19 + Vite + TypeScript + TailwindCSS)
- Input audio URL
- Trigger local or Azure mock transcription
- View transcription records
- Modern React 19 hooks (`useTransition`)
- Clean UI components
- Toast notifications
- TailwindCSS for styling

---

# 🏗️ High-Level Architecture

Frontend (React 19)
|
|→ Axios Requests
Backend (Express + TS)
|→ Controllers
|→ Services (clean business logic)
|→ MongoDB Models
Database (MongoDB)

## 📁 Folder Structure

### Backend (`/server`)
src/
app.ts # Express app setup
server.ts # Server listener
routes/
transcription.routes.ts
azure.routes.ts
controllers/
transcription.controller.ts
azure.controller.ts
services/
transcription.service.ts
azure.service.ts
models/
Transcription.model.ts
utils/
requestHandler.ts
responseHandler.ts
downloader.ts
middleware/
error.middleware.ts

### Frontend (`/client`)
src/
api/
axiosClient.ts
transcription.api.ts
azure.api.ts
components/
ui/
Button.tsx
Input.tsx
pages/
TranscriptionPage.tsx
App.tsx
main.tsx
index.css


---

# ⚙️ Backend Setup

### 1️⃣ Install dependencies
```bash
cd server
npm install


---
```

### 2️⃣ Create .env
```bash
PORT=5000
MONGO_URI=mongodb://localhost:27017/voiceowl
AZURE_MODE=mock

```
