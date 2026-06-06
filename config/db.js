const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    if (!process.env.MONGODB_URI) {
      throw new Error('MONGODB_URI is not defined in .env file');
    }

    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log(`✓ MongoDB connected: ${conn.connection.host}`);
    return conn;
  } catch (error) {
    console.error(`✗ MongoDB Connection Error: ${error.message}`);
    
    // Provide troubleshooting hints
    if (error.message.includes('ECONNREFUSED')) {
      console.error('\n⚠ Troubleshooting ECONNREFUSED:');
      console.error('1. Check your MongoDB Atlas cluster is running');
      console.error('2. Verify your IP is whitelisted in MongoDB Atlas Network Access');
      console.error('3. Ensure your connection string is correct in .env');
    } else if (error.message.includes('authentication failed')) {
      console.error('\n⚠ Troubleshooting Authentication Error:');
      console.error('1. Check username and password in MONGODB_URI');
      console.error('2. Verify the user exists in MongoDB Atlas');
      console.error('3. Reset password if needed');
    } else if (error.message.includes('getaddrinfo')) {
      console.error('\n⚠ Troubleshooting DNS Error:');
      console.error('1. Check your internet connection');
      console.error('2. Verify MongoDB cluster hostname is correct');
    }
    
    process.exit(1);
  }
};

module.exports = connectDB;
