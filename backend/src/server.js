const express = require('express');
const http = require('http');
const path = require('path');
const cors = require('cors');
const { Server } = require('socket.io');
require('dotenv').config({ path: path.join(__dirname, '../.env') });

const { connectDB } = require('./config/db');
const authRoutes = require('./routes/auth.routes');
const competitionRoutes = require('./routes/competition.routes');
const jobRoutes = require('./routes/job.routes');

const app = express();
const server = http.createServer(app);

// Initialize Socket.io
const io = new Server(server, {
    cors: {
        origin: '*',
        methods: ['GET', 'POST']
    }
});

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve frontend static files
const frontendPath = path.join(__dirname, '../../frontend');
app.use(express.static(frontendPath));

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/competitions', competitionRoutes);
app.use('/api/jobs', jobRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.status(200).json({
        status: 'ok',
        uptime: process.uptime(),
        timestamp: new Date().toISOString()
    });
});

// Fallback route for frontend HTML
app.get('*', (req, res) => {
    const requestedFile = path.join(frontendPath, req.path);
    if (req.path !== '/' && require('fs').existsSync(requestedFile)) {
        res.sendFile(requestedFile);
    } else {
        res.sendFile(path.join(frontendPath, 'index.html'));
    }
});

// Real-time notifications via Socket.IO
io.on('connection', (socket) => {
    console.log(`⚡ Client connected: ${socket.id}`);

    // Send a welcome notification
    socket.emit('notification', {
        title: 'Welcome to Codathor',
        message: 'New competitions are now live!',
        count: 1
    });

    socket.on('disconnect', () => {
        console.log(`🔌 Client disconnected: ${socket.id}`);
    });
});

// Initialize database and start server
const PORT = process.env.PORT || 5000;
connectDB().then(() => {
    server.listen(PORT, () => {
        console.log(`===============================================`);
        console.log(`🚀 Codathor Backend Server running on port ${PORT}`);
        console.log(`🌐 API Health Check: http://localhost:${PORT}/api/health`);
        console.log(`💻 Serving Frontend at: http://localhost:${PORT}`);
        console.log(`===============================================`);
    });
});
