import express from 'express';

import taskRoutes from './routes/taskRoutes.js';
import authRoutes from './routes/authRoutes.js';

import { errorMiddleware } from './middleware/errorMiddleware.js';
import AppError from './utils/AppError.js';

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
    res.status(200).json({
        message: 'Task Management API is running!'
    });
});

app.use('/api/auth', authRoutes);
app.use('/api/tasks', taskRoutes);

// Handle unknown endpoints
app.use((req, res, next) => {
    next(new AppError(
        `Route ${req.method} ${req.originalUrl} not found`,
        404
    ));
});

// Always keep error middleware last
app.use(errorMiddleware);

export default app;