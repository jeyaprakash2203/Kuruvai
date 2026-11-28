import express from 'express';
import fs from 'node:fs/promises';
import path from 'node:path';

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

app.use(express.json({ limit: '100kb' }));

interface ContactSubmission {
  inquiryId: string;
  submittedAt: string;
  name: string;
  phone: string;
  email: string;
  businessName: string;
  service: string;
  message: string;
}

const INQUIRIES_DIR = path.resolve(process.cwd(), 'data');
const INQUIRIES_FILE = path.join(INQUIRIES_DIR, 'contact-inquiries.json');

async function appendInquiry(record: ContactSubmission): Promise<void> {
  await fs.mkdir(INQUIRIES_DIR, { recursive: true });
  let existing: ContactSubmission[] = [];
  try {
    const raw = await fs.readFile(INQUIRIES_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      existing = parsed;
    }
  } catch {
    existing = [];
  }
  existing.push(record);
  await fs.writeFile(INQUIRIES_FILE, JSON.stringify(existing, null, 2), 'utf-8');
}

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.post('/api/contact', async (req, res) => {
  const body = (req.body ?? {}) as Record<string, unknown>;
  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const businessName = typeof body.businessName === 'string' ? body.businessName.trim() : '';
  const service = typeof body.service === 'string' ? body.service.trim() : '';
  const message = typeof body.message === 'string' ? body.message.trim() : '';

  const errors: Record<string, string> = {};

  if (name.length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }
  const phoneDigits = phone.replace(/\D/g, '');
  if (phoneDigits.length < 10 || phoneDigits.length > 15) {
    errors.phone = 'Please enter a valid 10 to 15 digit phone or WhatsApp number.';
  }
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (businessName.length < 2) {
    errors.businessName = 'Please enter your business or company name.';
  }
  if (message.length < 10) {
    errors.message = 'Please share a brief note about your SEO or marketing goals (at least 10 characters).';
  }

  if (Object.keys(errors).length > 0) {
    res.status(400).json({
      success: false,
      error: 'Please review the highlighted fields and try again.',
      errors,
    });
    return;
  }

  const now = new Date();
  const inquiryId = `KT-${now.getFullYear()}-${Math.floor(100000 + Math.random() * 900000)}`;
  const record: ContactSubmission = {
    inquiryId,
    submittedAt: now.toISOString(),
    name,
    phone,
    email,
    businessName,
    service: service || 'General SEO & Digital Marketing Consultation',
    message,
  };

  try {
    await appendInquiry(record);
    res.status(201).json({
      success: true,
      inquiryId: record.inquiryId,
      submittedAt: record.submittedAt,
      summary: {
        name: record.name,
        businessName: record.businessName,
        phone: record.phone,
        email: record.email,
        service: record.service,
      },
    });
  } catch (err) {
    console.error('Failed to persist contact submission:', err);
    res.status(500).json({
      success: false,
      error: 'Unable to save your request right now. Please call or WhatsApp +91 8428180070 directly.',
    });
  }
});

async function startServer() {
  if (!IS_PROD) {
    const { createServer } = await import('vite');
    const vite = await createServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Kuruvai Technology server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
