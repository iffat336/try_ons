const express = require('express');
const cors = require('cors');
require('dotenv').config();

const sizingRoutes = require('./routes/sizing');
const clothingRoutes = require('./routes/clothing');
const avatarRoutes = require('./routes/avatar');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/sizing', sizingRoutes);
app.use('/api/clothing', clothingRoutes);
app.use('/api/avatar', avatarRoutes);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'Backend is running', timestamp: new Date() });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal server error', message: err.message });
});

app.listen(PORT, () => {
  console.log(`Try-On Backend running on http://localhost:${PORT}`);
});
