import mongoose from 'mongoose';
import { getRequiredEnv } from './env.js';

const connectDB = async () => {
  const conn = await mongoose.connect(getRequiredEnv('DB_URI'));
  console.log(`MongoDB Connected: ${conn.connection.host}`);
};

export default connectDB;
