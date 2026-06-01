import express from 'express';
import { sendOtp, verifyOtp } from '../controllers/authController.js';
import { createRateLimit } from '../middleware/rateLimitMiddleware.js';

const router = express.Router();

const sendOtpRateLimit = createRateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  message: 'Too many OTP requests. Please try again later.',
  keyGenerator: (req) => `${req.ip}:${req.body?.mobile ?? 'unknown'}:send-otp`,
});

const verifyOtpRateLimit = createRateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: 'Too many OTP verification attempts. Please try again later.',
  keyGenerator: (req) => `${req.ip}:${req.body?.mobile ?? 'unknown'}:verify-otp`,
});

// Route: /api/auth/send-otp
router.post('/send-otp', sendOtpRateLimit, sendOtp);

// Route: /api/auth/verify-otp
router.post('/verify-otp', verifyOtpRateLimit, verifyOtp);

export default router;
