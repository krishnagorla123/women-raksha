# 🛡️ RAKSHA – Real-Time Multi-User Women Safety Application

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js Version](https://img.shields.io/badge/Node.js-v18%2B-green.svg)](https://nodejs.org/)
[![Database](https://img.shields.io/badge/Database-MongoDB-brightgreen.svg)](https://www.mongodb.com/)
[![Real-Time](https://img.shields.io/badge/Real--Time-Socket.IO-black.svg)](https://socket.io/)

**Raksha** is a real-time, multi-user women's safety platform built with Node.js, Express, MongoDB, Socket.IO, and React/Vanilla JS. It connects users directly with an Admin Command Center for emergency SOS alerts, complaint filing, real call initiation logging, evidence uploads, and AI legal assistance.

---

## 🌟 Key Architectural Features

### 1. 🚨 Real GPS Emergency SOS & Geolocation
- **Device Geolocation**: Uses `navigator.geolocation.getCurrentPosition()` to capture actual latitude, longitude, accuracy, and timestamp.
- **Permission Policy**: Explains permission requirements to the user before requesting location access.
- **Zero Hardcoded Coordinates**: If location access is denied or unavailable, displays real error states ("Location permission denied", "Location request timed out").
- **Admin Emergency Map**: Centered on exact coordinates fetched from MongoDB using Leaflet + OpenStreetMap.

### 2. 📞 Call Emergency & Telephony Log System
- Clicking **[ CALL EMERGENCY ]** logs a `CALL_INITIATED` record to MongoDB (`callId`, `userId`, `emergencyNumber`, `initiatedAt`, `status`) and redirects to native device dialer (`tel:<EMERGENCY_NUMBER>`).
- Explicit Status Display: `"UNKNOWN – Phone system status unavailable"` as browser security cannot access native mobile call logs without external telephony gateways.

### 3. 🔑 Dual Separate Login Systems
- **User Portal (`/login`)**: Role `user`. Access to Dashboard, SOS, Raise Complaint, My Complaints, AI Assistant, Legal Rights, Call Activity, Profile.
- **Admin Portal (`/admin/login`)**: Role `admin`. Command Center access protected by JWT authentication and role-checking middleware (`authorize('admin')`).

### 4. 📝 Complaint System & Evidence Attachment
- Categorized reporting (Harassment, Threat, Domestic Violence, Sexual Harassment, Stalking, Cyber Crime, Physical Abuse, Workplace Harassment).
- Saves directly to MongoDB, returning unique complaint ID `RAK-XXXXXXXX`.
- Evidence file upload (Photo, Screenshot, PDF, Audio, Video) via Multer associated with complaint ID.
- Admin status updates (`SUBMITTED`, `UNDER_REVIEW`, `NEEDS_INFORMATION`, `ACTION_INITIATED`, `RESOLVED`, `CLOSED`) and admin response synchronization.

### 5. 🤖 AI Legal Assistant Chatbot (`/ai-assistant`)
- Connects to OpenAI API through backend route `/api/ai/chat` using `OPENAI_API_KEY` in `.env`.
- Immediate danger detector: Displays prominent `🚨 SEND SOS` and `📞 CALL EMERGENCY` buttons if physical attack keywords are detected.
- Incorporates verified legal knowledge base (BNSS Zero FIR Sec 173, BNS Stalking Sec 78, IT Act Sec 66E, POSH Act, POCSO Act).

### 6. ⚡ Real-Time Socket.IO Updates
- Instant WebSocket event emissions when users trigger emergency SOS or submit complaints (`newEmergency`, `newComplaint`, `complaintStatusUpdate`).
- Admin Dashboard stats counters and tables update live without page refresh!

---

## 🔒 Security Architecture

- **JWT Authentication**: Signed session tokens verified via Authorization Bearer headers.
- **Role Authorization**: Strict separation between `user` and `admin` roles.
- **OpenAI Key Protection**: `OPENAI_API_KEY` is kept strictly on the backend inside `.env` and never exposed to browser scripts.
- **Database Persistence**: MongoDB is the primary source of truth. Default production state starts completely clean with 0 mock complaints or fake users.

---

## 🛠️ Technology Stack

- **Frontend**: HTML5, CSS3, JavaScript (ES6+), Leaflet Maps, FontAwesome, Socket.IO Client.
- **Backend**: Node.js, Express.js, Socket.IO Server, Multer.
- **Database**: MongoDB (Mongoose ODM).
- **Authentication**: JWT, bcryptjs.
- **AI**: OpenAI API (`gpt-4o-mini`).

---

## 🚀 Installation & Setup Guide

### 1. Install Dependencies
```bash
cd "c:\Users\nagav\OneDrive\women raksha"
npm install
```

### 2. Configure Environment Variables
Create or update `.env`:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/raksha_db
JWT_SECRET=raksha_super_secret_jwt_key_2026_safe
OPENAI_API_KEY=your_openai_api_key_here
OPENAI_MODEL=gpt-4o-mini
EMERGENCY_NUMBER=112
```

### 3. Start Application
```bash
npm start
```
The server will run on `http://localhost:5000`.

---

## 📱 Mobile & HTTPS Testing Guide

1. **Local Desktop Testing**: Access `http://localhost:5000` directly in Chrome, Edge, or Firefox.
2. **Mobile Phone Testing over Local Wi-Fi**:
   - Find host machine local IP (e.g. `ipconfig` -> `192.168.x.x`).
   - Access `http://<YOUR_LOCAL_IP>:5000` on mobile phone.
   - Note: Browsers require HTTPS for Geolocation on external IP domains. For phone testing over network, test via `localhost` port forwarding (e.g. `ngrok http 5000`) or local HTTPS certificate.

---

## 📡 REST API Documentation

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Public | Create new user account |
| `POST` | `/api/auth/login` | Public | User login |
| `POST` | `/api/auth/admin-login` | Public | Admin portal login |
| `POST` | `/api/emergency` | User | Trigger emergency SOS with GPS coordinates |
| `GET` | `/api/emergency/my` | User | Get user's emergency alerts |
| `GET` | `/api/emergency/admin` | Admin | Fetch all emergency alerts |
| `PUT` | `/api/emergency/:id/status` | Admin | Update emergency alert status |
| `POST` | `/api/complaints` | User | Submit complaint & upload evidence file |
| `GET` | `/api/complaints/my` | User | Get user's complaints |
| `GET` | `/api/complaints/:id` | Authenticated | Get detailed complaint with evidence |
| `PUT` | `/api/complaints/:id/status` | Admin | Update status & submit admin response |
| `POST` | `/api/calls/initiate` | User | Log emergency phone call initiation |
| `GET` | `/api/calls/my` | User | Get user call activity logs |
| `GET` | `/api/calls/admin` | Admin | Get all call activity logs |
| `POST` | `/api/ai/chat` | User | AI Legal Assistant chat query |
| `GET` | `/api/legal` | Public | Get verified legal resources |
| `GET` | `/api/admin/analytics` | Admin | Fetch database analytics counters |
| `GET` | `/api/admin/users` | Admin | List all registered users |

---

## 📄 License
MIT License.
