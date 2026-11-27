
import express from 'express';
import 'dotenv/config';
import cors from 'cors';

import connectDB from './config/db.js';
import authRoutes from './routes/authRoutes.js';

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Welcome route
app.get('/', (req, res) => {
    res.status(200).json({
        message: 'Welcome to SafeGuard API!',
        status: 'Server is running'
    });
});

// Authentication routes
app.use('/api/auth', authRoutes);

// Start server
const startServer = async () => {
    try {
        await connectDB();

        const PORT = process.env.PORT || 5000;

        app.listen(PORT, () => {
            console.log(`SafeGuard server running on port ${PORT}`);
        });

    } catch (error) {
        console.error('Server startup failed:', error.message);
        process.exit(1);
    }
};

startServer();
import deviceRoutes from './routes/deviceRoutes.js';
app.use('/api/devices', deviceRoutes);