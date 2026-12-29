require('dotenv').config();
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');
const connectDB = require('./config/db');

// Connect Database
connectDB();

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
    cors: {
        origin: '*', // For demo purposes
        methods: ['GET', 'POST', 'PUT']
    }
});

// Middleware
app.use(cors());
app.use(express.json());

// Socket.io injection middleware
app.use((req, res, next) => {
    req.io = io;
    next();
});

// Serve frontend files relative to this project, regardless of the launch directory.
app.use(express.static(require('path').join(__dirname, 'public')));

app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', database: require('mongoose').connection.readyState === 1 ? 'connected' : 'disconnected' });
});

// Routes
// TODO: Define routes here
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/complaints', require('./routes/complaintRoutes'));
app.use('/api/stats', require('./routes/statsRoutes'));
app.use('/api/risk-zones', require('./routes/riskZoneRoutes'));
app.use('/api/users', require('./routes/userRoutes'));

// Socket.io Connection
io.on('connection', (socket) => {
    console.log(`Socket connected: ${socket.id}`);
    socket.on('disconnect', () => {
        console.log(`Socket disconnected: ${socket.id}`);
    });
});

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
