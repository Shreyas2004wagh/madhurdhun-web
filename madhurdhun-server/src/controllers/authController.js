import User from '../models/userModel.js';
import Otp from '../models/otpModel.js';
import jwt from 'jsonwebtoken';
import { getRequiredEnv } from '../config/env.js';

/**
 * @desc    Generate and send OTP (prints to console)
 * @route   POST /api/auth/send-otp
 * @access  Public
 */
export const sendOtp = async (req, res, next) => {
  try {
    const { mobile } = req.body;

    if (!mobile) {
      res.status(400);
      throw new Error('Please provide a mobile number');
    }

    // Basic mobile validation regex
    const phoneRegex = /^\+?[1-9]\d{1,14}$/;
    if (!phoneRegex.test(mobile)) {
      res.status(400);
      throw new Error('Please provide a valid mobile number');
    }

    // Generate 6-digit OTP code
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    // Delete any old OTPs for this number
    await Otp.deleteMany({ mobile });

    // Store new OTP in database
    await Otp.create({ mobile, otp });

    // Print OTP to terminal in a visual banner
    console.log('\n================================================');
    console.log('                 🔐 OTP SERVICE                 ');
    console.log(`  Mobile:  ${mobile}                            `);
    console.log(`  OTP Code: \x1b[36m\x1b[1m${otp}\x1b[0m (Expires in 5 minutes)`);
    console.log('================================================\n');

    res.status(200).json({
      success: true,
      message: 'OTP sent successfully. Please check the server console/terminal.',
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Verify OTP and log in / sign up user
 * @route   POST /api/auth/verify-otp
 * @access  Public
 */
export const verifyOtp = async (req, res, next) => {
  try {
    const { mobile, otp } = req.body;

    if (!mobile || !otp) {
      res.status(400);
      throw new Error('Please provide both mobile number and OTP');
    }

    // Verify OTP from database
    const otpRecord = await Otp.findOne({ mobile, otp });

    if (!otpRecord) {
      res.status(400);
      throw new Error('Invalid or expired OTP');
    }

    // Delete verified OTP
    await Otp.deleteMany({ mobile });

    // Check if user already exists
    let user = await User.findOne({ mobile });
    let action = 'login';

    if (!user) {
      // Create new user (signup)
      user = await User.create({ mobile });
      action = 'signup';
      console.log(`🆕 New user registered (Signup): ${mobile}`);
    } else {
      console.log(`🔑 Existing user authenticated (Login): ${mobile}`);
    }

    // Generate JWT token
    const token = jwt.sign(
      { id: user._id, mobile: user.mobile },
      getRequiredEnv('JWT_SECRET'),
      { expiresIn: '30d' }
    );

    res.status(200).json({
      success: true,
      action,
      token,
      user: {
        id: user._id,
        mobile: user.mobile,
        role: user.role,
        preferredGenres: user.preferredGenres,
        profile: user.profile,
      },
    });
  } catch (error) {
    next(error);
  }
};
