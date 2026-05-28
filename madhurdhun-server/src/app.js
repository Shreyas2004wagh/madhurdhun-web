import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import songRoutes from './routes/songRoutes.js';
import authRoutes from './routes/authRoutes.js';
import { notFound, errorHandler } from './middleware/errorMiddleware.js';

const app = express();

// Standard Middlewares
app.use(cors());
app.use(express.json());

// Logger Middleware
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
} else {
  app.use(morgan('combined'));
}

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', timestamp: new Date() });
});

// API Routes
app.use('/api/songs', songRoutes);
app.use('/api/auth', authRoutes);

// 404 handler for routes that do not exist
app.use(notFound);

// Global Error Handler Middleware
app.use(errorHandler);

export default app;
