import mongoose from 'mongoose';
import { DB_NAME } from '../constants.js';

export const connectDB = async () => {
  try {
    const connectionInstance = await mongoose.connect(
      `${process.env.MONGODB_URI}/${DB_NAME}`
    );
    console.log('\n MongoDB connected successfully!!');
  } catch (err) {
    console.log('MongoDB connection failed');
    console.error(err.message);
    process.exit(1);
  }
};
