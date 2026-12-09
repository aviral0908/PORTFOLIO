import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import path from 'node:path';
import fs from 'node:fs';
import { createStorage } from './storage/index.js';
import {
  checkAdminPassword,
  checkLoginRateLimit,
  clearFailedLogins,
  createSessionToken,
  extractTokenFromRequest,
  hashPassword,
  recordFailedLogin,
  requireAdmin,
  verifySessionToken,
} from './auth.js';
import {
  sanitizePortfolioPayload,
  validateContactSubmission,
  validateReviewSubmission,
  validateUploadPayload,
} from './validation.js';

const PORT = Number(process.env.PORT) || 3000;
const ROOT_DIR = process.cwd();
const SITEMAP_PATH = path.join(ROOT_DIR, 'public', 'sitemap.xml');
console.log('[SEO] Root:', ROOT_DIR);
console.log('[SEO] Sitemap exists:', fs.existsSync(SITEMAP_PATH));
const UPLOADS_DIR = path.resolve(ROOT_DIR, 'server', 'uploads');

async function startServer() {
  const store = await createStorage();
  const app = express();

// Serve robots.txt
app.get('/robots.txt', (req, res) => {
  res.setHeader('Content-Type', 'text/plain');
  res.status(200).send(
    'User-agent: *\nAllow: /\n\nSitemap: https://portfolio-5929.onrender.com/sitemap.xml'
  );
});

// Serve sitemap.xml
app.get('/sitemap.xml', (req, res) => {
  res.type('application/xml');
  res.sendFile(path.join(ROOT_DIR, 'public', 'sitemap.xml'));
});

  app.use(cors({ origin: true, credentials: true }));
  app.use(express.json({ limit: '12mb' }));

 


  // Serve local uploads if used
  app.use('/uploads', express.static(UPLOADS_DIR, { maxAge: '7d' }));

  // Serve root static website files (index.html, style.css, app.js) cleanly
  app.get(['/', '/index.html', '/style.css', '/app.js'], (req, res) => {
    const file = req.path === '/' ? 'index.html' : req.path.replace(/^\/+/, '');
    res.sendFile(path.join(ROOT_DIR, file));
  });

  // Serve sitemap for Google Search Console
  app.get('/sitemap.xml', (_req, res) => {
    res.sendFile(path.join(ROOT_DIR, 'public', 'sitemap.xml'));
  });

  // Serve robots.txt if available
  app.get('/robots.txt', (_req, res) => {
    res.sendFile(path.join(ROOT_DIR, 'public', 'robots.txt'));
  });
  
  // Health check
  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, storage: store.getInfo() });
  });

  // Public portfolio read
  app.get('/api/portfolio', async (_req, res) => {
    try {
      const portfolio = await store.getPortfolio();
      res.json({ portfolio, storage: store.getInfo() });
    } catch (err) {
      console.error('GET /api/portfolio error:', err);
      res.status(500).json({ error: 'Failed to load portfolio data.' });
    }
  });

  // Protected: Save full portfolio
  app.put('/api/portfolio', requireAdmin, async (req, res) => {
    try {
      const sanitized = sanitizePortfolioPayload(req.body);
      const saved = await store.savePortfolio(sanitized);
      res.json({ portfolio: saved, storage: store.getInfo() });
    } catch (err) {
      res.status(400).json({ error: err.message || 'Invalid portfolio payload.' });
    }
  });

  // Protected: Import JSON backup
  app.post('/api/portfolio/import', requireAdmin, async (req, res) => {
    try {
      const sanitized = sanitizePortfolioPayload(req.body);
      const saved = await store.savePortfolio(sanitized);
      res.json({ portfolio: saved, storage: store.getInfo() });
    } catch (err) {
      res.status(400).json({ error: err.message || 'Invalid backup JSON file.' });
    }
  });

  // Protected: Reset starter template
  app.post('/api/portfolio/reset', requireAdmin, async (_req, res) => {
    try {
      const reset = await store.resetPortfolio();
      res.json({ portfolio: reset, storage: store.getInfo() });
    } catch (err) {
      console.error('POST /api/portfolio/reset error:', err);
      res.status(500).json({ error: 'Failed to reset portfolio.' });
    }
  });

  // Auth status
  app.get('/api/auth/status', async (req, res) => {
    const token = extractTokenFromRequest(req);
    const session = await verifySessionToken(token);
    if (!session) {
      return res.json({ authenticated: false, isDefaultPassword: false });
    }
    const authConfig = await store.getAuthConfig();
    return res.json({
      authenticated: true,
      isDefaultPassword: !authConfig && !process.env.ADMIN_PASSWORD,
    });
  });

  // Auth login
  app.post('/api/auth/login', async (req, res) => {
    const ip = req.ip || req.socket?.remoteAddress || 'local';
    const limit = checkLoginRateLimit(ip);
    if (!limit.allowed) {
      return res.status(429).json({
        error: `Too many failed attempts. Wait ${limit.secondsLeft}s.`,
      });
    }

    const password = req.body?.password;
    if (!password || typeof password !== 'string') {
      return res.status(400).json({ error: 'Please enter your Admin PIN or password.' });
    }

    const { valid, isDefaultPassword } = await checkAdminPassword(password, store);
    if (!valid) {
      recordFailedLogin(ip);
      return res.status(401).json({ error: 'Incorrect Admin PIN or password.' });
    }

    clearFailedLogins(ip);
    const token = await createSessionToken(isDefaultPassword);
    res.cookie('portfolio_admin_token', token, {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production' && req.secure,
      maxAge: 1000 * 60 * 60 * 24 * 7,
    });

    return res.json({ authenticated: true, token, isDefaultPassword });
  });

  app.post('/api/auth/logout', (_req, res) => {
    res.clearCookie('portfolio_admin_token');
    res.json({ authenticated: false });
  });

  app.post('/api/auth/change-password', requireAdmin, async (req, res) => {
    const currentPassword = req.body?.currentPassword;
    const newPassword = req.body?.newPassword;

    if (!currentPassword || !newPassword || typeof newPassword !== 'string') {
      return res.status(400).json({ error: 'Current and new passwords are required.' });
    }
    if (newPassword.trim().length < 4) {
      return res.status(400).json({ error: 'New PIN / password must be at least 4 characters.' });
    }

    const { valid } = await checkAdminPassword(currentPassword, store);
    if (!valid) {
      return res.status(401).json({ error: 'Current PIN / password is incorrect.' });
    }

    const { salt, hash } = hashPassword(newPassword.trim());
    await store.saveAuthConfig({ salt, hash, updatedAt: new Date().toISOString() });

    const token = await createSessionToken(false);
    res.cookie('portfolio_admin_token', token, {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production' && req.secure,
      maxAge: 1000 * 60 * 60 * 24 * 7,
    });

    return res.json({ ok: true, token, isDefaultPassword: false });
  });

  app.post('/api/upload', requireAdmin, async (req, res) => {
    try {
      const parsed = validateUploadPayload(req.body);
      if (parsed.error) return res.status(400).json({ error: parsed.error });
      const url = await store.saveUpload(parsed);
      return res.json({ url });
    } catch (err) {
      console.error('POST /api/upload error:', err);
      return res.status(500).json({ error: 'Failed to upload file.' });
    }
  });

  app.post('/api/contact', async (req, res) => {
    try {
      const validated = validateContactSubmission(req.body);
      if (validated.error) return res.status(400).json({ error: validated.error });
      const saved = await store.addMessage(validated.data);
      return res.status(201).json({ ok: true, id: saved.id });
    } catch (err) {
      console.error('POST /api/contact error:', err);
      return res.status(500).json({ error: 'Could not save message.' });
    }
  });

  // Public: Submit a client/peer review directly on the Testimonials section
  app.post('/api/testimonials', async (req, res) => {
    try {
      const validated = validateReviewSubmission(req.body);
      if (validated.error) return res.status(400).json({ error: validated.error });

      const current = await store.getPortfolio();
      const newReview = {
        id: `test-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
        ...validated.data,
      };
      const nextPortfolio = sanitizePortfolioPayload({
        ...current,
        testimonials: [newReview, ...(Array.isArray(current.testimonials) ? current.testimonials : [])],
      });
      const saved = await store.savePortfolio(nextPortfolio);
      return res.status(201).json({ ok: true, testimonial: newReview, portfolio: saved });
    } catch (err) {
      console.error('POST /api/testimonials error:', err);
      return res.status(500).json({ error: 'Could not publish review. Please try again.' });
    }
  });

  app.get('/api/messages', requireAdmin, async (_req, res) => {
    try {
      const messages = await store.getMessages();
      res.json({ messages });
    } catch {
      res.status(500).json({ error: 'Failed to load messages.' });
    }
  });

  app.patch('/api/messages/:id', requireAdmin, async (req, res) => {
    try {
      const updated = await store.updateMessage(req.params.id, {
        read: Boolean(req.body?.read),
      });
      if (!updated) return res.status(404).json({ error: 'Message not found.' });
      return res.json({ message: updated });
    } catch {
      return res.status(500).json({ error: 'Failed to update message.' });
    }
  });

  app.delete('/api/messages/:id', requireAdmin, async (req, res) => {
    try {
      await store.deleteMessage(req.params.id);
      return res.json({ ok: true });
    } catch {
      return res.status(500).json({ error: 'Failed to delete message.' });
    }
  });

  const server = app.listen(PORT, () => {
    console.log(`[Portfolio] Running at http://localhost:${PORT}`);
  });

  server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
      console.warn(`[Portfolio] Port ${PORT} busy, starting on an open port...`);
      const fallback = app.listen(0, () => {
        const addr = fallback.address();
        console.log(`[Portfolio] Running at http://localhost:${addr.port}`);
      });
    } else {
      throw err;
    }
  });
}

startServer().catch((err) => {
  console.error('Fatal server startup error:', err);
  process.exit(1);
});
