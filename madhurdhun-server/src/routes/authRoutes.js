import express from 'express';
import { sendOtp, verifyOtp } from '../controllers/authController.js';

const router = express.Router();

// Route: /api/auth/send-otp
router.post('/send-otp', sendOtp);

// Route: /api/auth/verify-otp
router.post('/verify-otp', verifyOtp);

export default router;
