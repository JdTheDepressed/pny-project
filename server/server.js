require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

// one shared database connection, reused between requests (needed on Vercel)
let connection = null;

async function connectDB() {
  if (mongoose.connection.readyState === 1) return;

  if (!connection) {
    connection = mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 15000,
    });
  }

  try {
    await connection;
  } catch (err) {
    connection = null;
    throw err;
  }
}

// make sure the database is connected before any route runs
app.use(async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (err) {
    console.log('MongoDB error:', err.message);
    res.status(500).json({ message: 'Database connection failed' });
  }
});

app.get('/', (req, res) => {
  res.send('Server is running');
});

app.use('/api/courses', require('./routes/courses'));
app.use('/api/contact', require('./routes/contact'));
app.use('/api/auth', require('./routes/auth'));
app.use('/api/enroll', require('./routes/enroll'));

// listen only when run directly (locally), not when Vercel imports it
if (require.main === module) {
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => {
    console.log('Server running on port ' + PORT);
  });
}

module.exports = app;