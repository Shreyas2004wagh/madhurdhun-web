import dotenv from 'dotenv';
import app from './app.js';
import connectDB from './config/db.js';
import { validateRequiredEnv } from './config/env.js';

// Load environment variables
dotenv.config();

const startServer = async () => {
  try {
    validateRequiredEnv();

    // Connect to Database
    await connectDB();

    const PORT = process.env.PORT || 5000;

    const server = app.listen(PORT, () => {
      console.log(`Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
    });

    // Handle unhandled promise rejections
    process.on('unhandledRejection', (err) => {
      console.error(`Error: ${err.message}`);
      // Close server & exit process
      server.close(() => process.exit(1));
    });
  } catch (error) {
    console.error(`Startup error: ${error.message}`);
    process.exit(1);
  }
};

startServer();
