// backend/config/db.js
const mongoose = require('mongoose'); // Import the Mongoose library

// Function to establish connection to MongoDB
const connectDB = async () => {
  try {
    // Attempt to connect to MongoDB using the URI from environment variables
    const conn = await mongoose.connect(process.env.MONGO_URI);

    // If connection is successful, log the host
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    // If connection fails, log the error and exit the process
    console.error(`MongoDB connection error: ${error.message}`);
    process.exit(1); // Exit with a non-zero code to indicate failure
  }
};

module.exports = connectDB; // Export the connectDB function for use in server.js