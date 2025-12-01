

const express = require('express');
const cors = require('cors');
require('dotenv').config();

const taskRoutes = require('./routes/taskRoutes');
const errorHandler = require('./middleware/errorHandler');
const pool = require('./config/database'); // Import pool

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Test database connection on startup
pool.query('SELECT NOW()', (err, res) => {
  if (err) {
    console.error('❌ Database connection failed:', err.message);
    console.error('Full error:', err);
  } else {
    console.log('✅ Database connected at:', res.rows[0].now);
  }
});

// Routes
app.get('/', (req, res) => {
  res.json({ message: 'Task Manager API is running!' });
});

app.use('/api/tasks', taskRoutes);

// Error Handler (must be last)
app.use(errorHandler);

// Start Server
const LISTEN_HOST = process.env.HOST || '0.0.0.0';

app.listen(PORT, LISTEN_HOST, () => {
  // Prefer an externally provided base URL (Render sets RENDER_EXTERNAL_URL),
  // fall back to an explicit BASE_URL, otherwise show localhost for dev.
  const external = process.env.RENDER_EXTERNAL_URL || process.env.BASE_URL;
  const displayBase = external || `http://localhost:${PORT}`;
  console.log(`🚀 Server is running on ${displayBase}`);
});