const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const http = require('http');
const socketIo = require('socket.io');

dotenv.config();

const app = express();
const server = http.createServer(app);

// Configure allowed origins for CORS
const allowedOrigins = [
    "http://localhost:5173",
    "http://localhost:5174",
    "http://localhost:5175",
    "http://localhost:3000",
    "http://localhost:3001",
    "http://frontend:80",        // Containerized frontend
    "http://localhost:80",       // Frontend via localhost
    "http://127.0.0.1:3000",     // Alternative localhost
    "http://127.0.0.1:80"        // Alternative localhost
];

const io = socketIo(server, {
    cors: {
        origin: allowedOrigins,
        methods: ["GET", "POST"],
        credentials: true
    }
});

// Middleware - Configure CORS for Express
app.use(cors({
    origin: function (origin, callback) {
        // Allow requests with no origin (like mobile apps or curl requests)
        if (!origin) return callback(null, true);

        if (allowedOrigins.indexOf(origin) !== -1) {
            callback(null, true);
        } else {
            callback(new Error('Not allowed by CORS'));
        }
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());

// MongoDB Connection
const MONGO_URI = process.env.MONGO_URI;

mongoose.connect(MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(() => console.log('MongoDB connected successfully'))
.catch(err => console.error('MongoDB connection error:', err));

// Define Routes
const authRoutes = require('./routes/auth');
const problemRoutes = require('./routes/problem');
const submissionRoutes = require('./routes/submission');
const referenceSolutionRoutes = require('./routes/referenceSolution');

app.get('/', (req, res) => {
    res.send('CodeMaster API is running!');
});

// Health check endpoint for Docker
app.get('/api/health', (req, res) => {
    res.status(200).json({
        status: 'healthy',
        timestamp: new Date().toISOString(),
        mongodb: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected'
    });
});

// Use Routes
app.use('/api/auth', authRoutes);
app.use('/api/problems', problemRoutes);
app.use('/api/submissions', submissionRoutes);
app.use('/api/reference-solutions', referenceSolutionRoutes);

// WebSocket connection handling
io.on('connection', (socket) => {
    console.log('User connected:', socket.id);

    socket.on('join-submission', (submissionId) => {
        socket.join(`submission-${submissionId}`);
        console.log(`User ${socket.id} joined submission room: ${submissionId}`);
    });

    // Handle submission room updates from judge worker
    socket.on('submission-room-update', (data) => {
        console.log(`📡 Received submission-room-update from ${socket.id}:`, {
            room: data.room,
            status: data.status,
            submissionId: data.submissionId
        });
        const { room, ...eventData } = data;
        console.log(`📤 Broadcasting to room ${room}:`, eventData.status);
        io.to(room).emit('submission-update', eventData);
    });

    socket.on('disconnect', () => {
        console.log('User disconnected:', socket.id);
    });
});

// Make io available to other modules
app.set('io', io);

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});