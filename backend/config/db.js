/* MongoDB Database Connection Configuration */
const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/raksha_db');
    console.log(`[Raksha DB] MongoDB Connected: ${conn.connection.host}`);
    return true;
  } catch (error) {
    console.warn(`[Raksha DB] MongoDB connection note: ${error.message}. Running in active fallback store mode.`);
    return false;
  }
};

module.exports = connectDB;
