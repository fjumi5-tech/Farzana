import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

interface ContactInquiry {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  receivedAt: string;
}

const recentInquiries: ContactInquiry[] = [];
const MAX_STORED_INQUIRIES = 100;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

async function startServer() {
  const app = express();
  const port = 3000;

  app.set('trust proxy', true);
  app.use(express.json({ limit: '32kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
  });

  app.post('/api/contact', (req, res) => {
    const body = req.body as Record<string, unknown> | undefined;
    if (!body || typeof body !== 'object') {
      res.status(400).json({ error: 'Invalid request payload.' });
      return;
    }

    const rawName = typeof body.name === 'string' ? body.name.trim() : '';
    const rawEmail = typeof body.email === 'string' ? body.email.trim() : '';
    const rawSubject = typeof body.subject === 'string' ? body.subject.trim() : '';
    const rawMessage = typeof body.message === 'string' ? body.message.trim() : '';

    const fieldErrors: Record<string, string> = {};

    if (rawName.length < 2 || rawName.length > 100) {
      fieldErrors.name = 'Please enter your full name (2 to 100 characters).';
    }
    if (!EMAIL_REGEX.test(rawEmail) || rawEmail.length > 150) {
      fieldErrors.email = 'Please provide a valid email address.';
    }
    if (rawSubject.length < 3 || rawSubject.length > 160) {
      fieldErrors.subject = 'Please enter a brief subject (3 to 160 characters).';
    }
    if (rawMessage.length < 10 || rawMessage.length > 3000) {
      fieldErrors.message = 'Please write a message between 10 and 3000 characters.';
    }

    if (Object.keys(fieldErrors).length > 0) {
      res.status(400).json({
        error: 'Please review the highlighted fields and try again.',
        fieldErrors,
      });
      return;
    }

    const inquiry: ContactInquiry = {
      id: `INQ-${Date.now().toString(36).toUpperCase()}`,
      name: rawName,
      email: rawEmail,
      subject: rawSubject,
      message: rawMessage,
      receivedAt: new Date().toISOString(),
    };

    recentInquiries.unshift(inquiry);
    if (recentInquiries.length > MAX_STORED_INQUIRIES) {
      recentInquiries.length = MAX_STORED_INQUIRIES;
    }

    res.status(201).json({
      ok: true,
      id: inquiry.id,
      receivedAt: inquiry.receivedAt,
      message: 'Thank you for reaching out. Your inquiry has been recorded for Farzana Jumi.',
    });
  });

  const distPath = path.resolve(__dirname, 'dist');
  const isProd = process.env.NODE_ENV === 'production' && fs.existsSync(distPath);

  if (isProd) {
    app.use(express.static(distPath));
    app.get('/{*splat}', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  } else {
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: process.env.DISABLE_HMR !== 'true',
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${port}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
