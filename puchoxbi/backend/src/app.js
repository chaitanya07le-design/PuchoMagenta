import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import rateLimit from 'express-rate-limit';
import authRoutes from './routes/auth.js';
import salesRoutes from './routes/sales.js';
import accountsRoutes from './routes/accounts.js';
import inventoryRoutes from './routes/inventory.js';
import tasksRoutes from './routes/tasks.js';
import customersRoutes from './routes/customers.js';
import adminRoutes from './routes/admin.js';
import reminderRoutes from './routes/reminders.js';
import dashboardRoutes from './routes/dashboard.js';
import tallyRoutes from './routes/tally.js';
import { triggerTallySync } from './services/syncService.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Enable only when the app is behind a trusted reverse proxy (for example, ngrok).
if (process.env.TRUST_PROXY === 'true') app.set('trust proxy', 1);

app.use(helmet());
app.use(cors({ origin: process.env.CORS_ORIGIN || 'http://localhost:5173', credentials: true }));
app.use(morgan('combined'));
app.use(express.json({ limit: '10mb' }));

const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: process.env.NODE_ENV === 'production' ? 500 : 5000,
  message: { error: 'Too many requests, please try again later.' },
});
app.use('/api/', globalLimiter);

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  message: { error: 'Too many login attempts, please try again later.' },
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'puchoxbi-backend', timestamp: new Date().toISOString() });
});

app.use('/api/auth', authLimiter, authRoutes);
app.use('/api/sales', salesRoutes);
app.use('/api/accounts', accountsRoutes);
app.use('/api/inventory', inventoryRoutes);
app.use('/api/tasks', tasksRoutes);
app.use('/api/customers', customersRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/reminders', reminderRoutes);
app.use('/api/tally', tallyRoutes);
app.use('/api/dashboard', dashboardRoutes);

// Serve the production frontend build (SPA)
if (process.env.NODE_ENV === 'production') {
  const __dirname = path.dirname(fileURLToPath(import.meta.url));
  const frontendDist = path.resolve(__dirname, '../../frontend/dist');

  app.use(express.static(frontendDist, { maxAge: '1y', index: 'index.html' }));

  // SPA fallback: serve index.html for any non-API GET request
  app.use((req, res, next) => {
    if (req.method === 'GET' && !req.path.startsWith('/api')) {
      return res.sendFile(path.join(frontendDist, 'index.html'));
    }
    next();
  });
}

app.use((err, req, res, _next) => {
  console.error('Unhandled error:', err);
  res.status(err.status || 500).json({
    error: process.env.NODE_ENV === 'production' ? 'Internal server error' : err.message,
  });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`PuchoXBI Backend running on http://localhost:${PORT}`);
  console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
});

// Auto-trigger Tally sync on startup
setTimeout(() => {
  triggerTallySync().catch(err => console.warn('[Startup] Tally sync skipped:', err.message));
}, 3000);

export default app;
