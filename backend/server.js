/**
 * Express Server Entry Point for Paginated API
 */
require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Professional Touch 1: Custom Branding Header
app.use((req, res, next) => {
  res.setHeader('X-Powered-By', 'ItemHub API');
  next();
});

// Professional Touch 2: Request Logger Middleware
app.use((req, res, next) => {
  const start = Date.now();
  res.on('finish', () => {
    const duration = Date.now() - start;
    // eslint-disable-next-line no-console
    console.log(`[${req.method}] ${req.originalUrl} - Status: ${res.statusCode} (${duration}ms)`);
  });
  next();
});

/*
 * Rate Limiting Concept:
 * For production workloads, applying standard express-rate-limit is crucial.
 * Example implementations:
 * 
 * const rateLimit = require('express-rate-limit');
 * const apiLimiter = rateLimit({
 *   windowMs: 15 * 60 * 1000, 
 *   max: 100,
 *   message: 'Too many requests from this IP, please try again later.',
 *   standardHeaders: true,
 *   legacyHeaders: false
 * });
 * app.use('/api/', apiLimiter);
 */

// Core Routing
app.use('/api', require('./routes/items'));

// Root Status
app.get('/', (req, res) => {
  res.json({ message: "Paginated API Server", status: "running" });
});

// Boot Action
app.listen(PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`Server is running on port ${PORT}`);
});
