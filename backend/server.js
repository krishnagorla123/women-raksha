const express = require('express');
const http = require('http');
const cors = require('cors');
const path = require('path');
const dotenv = require('dotenv');
const { Server } = require('socket.io');

dotenv.config();

const connectDB = require('./config/db');

const app = express();
const server = http.createServer(app);

const PORT = process.env.PORT || 5000;

// Initialize Socket.IO with CORS
const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE']
  }
});

// Store global io reference for controllers
global.io = io;

io.on('connection', (socket) => {
  console.log(`[Raksha Socket.IO] Client connected: ${socket.id}`);

  socket.on('joinUserRoom', (userId) => {
    socket.join(`user_${userId}`);
  });

  socket.on('joinAdminRoom', () => {
    socket.join('admin_room');
  });

  socket.on('disconnect', () => {
    console.log(`[Raksha Socket.IO] Client disconnected: ${socket.id}`);
  });
});

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve Evidence Uploads Securely
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Serve Frontend Static SPA Files
app.use(express.static(path.join(__dirname, '..')));

// API Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/emergency', require('./routes/emergencyRoutes'));
app.use('/api/complaints', require('./routes/complaintRoutes'));
app.use('/api/evidence', require('./routes/evidenceRoutes'));
app.use('/api/legal', require('./routes/legalRoutes'));
app.use('/api/ai', require('./routes/aiRoutes'));
app.use('/api/admin', require('./routes/adminRoutes'));
app.use('/api/calls', require('./routes/callRoutes'));
app.use('/api/notifications', require('./routes/notificationRoutes'));

// Fallback Route to Serve index.html for Single Page App
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'index.html'));
});

// Error Handling Middleware
app.use((err, req, res, next) => {
  console.error('[Raksha Server Error]:', err.stack);
  res.status(500).json({
    success: false,
    error: err.message || 'Internal Server Error encountered in Raksha system backend.'
  });
});

server.listen(PORT, () => {
  console.log(`=======================================================`);
  console.log(` 🛡️  RAKSHA WOMEN SAFETY PLATFORM BACKEND SERVER READY `);
  console.log(` 🌐 Server URL: http://localhost:${PORT}`);
  console.log(` 📞 Police Emergency Helpline: ${process.env.EMERGENCY_HELPLINE_NUMBER || '112'}`);
  console.log(` 🔑 Admin Login: admin@raksha.com | Admin@123`);
  console.log(`=======================================================`);
});
