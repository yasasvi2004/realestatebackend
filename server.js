// backend/server.js
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
// const authRoutes = require('./routes/authRoutes'); // Removed for now
const propertyRoutes = require('./routes/propertyRoutes');

const app = express();
connectDB();

app.use(cors());
app.use(express.json());

// app.use('/api/auth', authRoutes); // Removed for now
app.use('/api/properties', propertyRoutes);

app.get('/', (req, res) => {
  res.send('PropertyHub Backend API is running successfully!');
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send('Something went wrong on the server!');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});