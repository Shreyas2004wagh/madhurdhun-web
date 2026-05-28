import mongoose from 'mongoose';

const otpSchema = new mongoose.Schema({
  mobile: {
    type: String,
    required: true,
    trim: true,
  },
  otp: {
    type: String,
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
    expires: 300, // Document expires automatically after 5 minutes (300 seconds)
  },
});

const Otp = mongoose.model('Otp', otpSchema);

export default Otp;
