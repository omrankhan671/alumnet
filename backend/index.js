require('dotenv').config();
const path = require('path');
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const db = require('./db');

const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/users');

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

// Content Security Policy for local dev: allow scripts/styles from CDNs used in pages and allow
// connect requests to the local API so fetch/XHR from the frontend works during development.
  app.use(
    helmet.contentSecurityPolicy({
      directives: {
        defaultSrc: ["'self'", 'https:'],
        scriptSrc: [
          "'self'",
          "'unsafe-inline'",
          'https://cdn.jsdelivr.net',
          'https://cdnjs.cloudflare.com'
        ],
        styleSrc: ["'self'", "'unsafe-inline'", 'https://cdn.jsdelivr.net'],
        imgSrc: ["'self'", 'data:', 'https:'],
        // Allow same-origin API, local dev ports, and HTTPS (covers CDN sourcemap fetches)
        connectSrc: [
          "'self'",
          `http://localhost:${PORT}`,
          'http://127.0.0.1:5500',
          'https://cdn.jsdelivr.net',
          'https://cdnjs.cloudflare.com',
          'https:'
        ],
        fontSrc: ['https://cdn.jsdelivr.net'],
        frameAncestors: ["'none'"],
      },
    })
  );// Serve existing static frontend files from project root
app.use(express.static(path.join(__dirname, '..')));

// API routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);

// Redirect root to 3D home page for convenience
app.get('/', (req, res) => {
  res.redirect('/3d-home.html');
});

// Provide a small .well-known endpoint to satisfy DevTools probes (prevents noisy 404s)
app.get('/.well-known/appspecific/com.chrome.devtools.json', (req, res) => {
  res.json({ name: 'Alumnet', devtools: true });
});

// Simple health check
app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

// Centralized error handler for API routes
// Must be after routes; captures thrown errors and sends JSON
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

// Initialize DB (create tables if needed)
db.init();

app.listen(PORT, () => {
  console.log(`Alumnet backend listening on http://localhost:${PORT}`);
});
