import type { IncomingMessage, ServerResponse } from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';

interface VercelLikeRequest extends IncomingMessage {
  body?: unknown;
}

interface VercelLikeResponse extends ServerResponse {
  status?: (code: number) => VercelLikeResponse;
  json?: (data: unknown) => void;
}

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

function sendJson(res: VercelLikeResponse, statusCode: number, payload: unknown): void {
  const statusFn = res.status;
  const jsonFn = res.json;
  if (typeof statusFn === 'function' && typeof jsonFn === 'function') {
    statusFn.call(res, statusCode).json?.(payload);
    return;
  }
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(payload));
}

async function readJsonBody(req: VercelLikeRequest): Promise<Record<string, unknown>> {
  if (req.body && typeof req.body === 'object') {
    return req.body as Record<string, unknown>;
  }
  if (typeof req.body === 'string' && req.body.trim()) {
    try {
      const parsed = JSON.parse(req.body);
      return parsed && typeof parsed === 'object' ? (parsed as Record<string, unknown>) : {};
    } catch {
      return {};
    }
  }
  const chunks: Buffer[] = [];
  for await (const chunk of req) {
    chunks.push(typeof chunk === 'string' ? Buffer.from(chunk) : chunk);
  }
  const raw = Buffer.concat(chunks).toString('utf-8').trim();
  if (!raw) return {};
  try {
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? (parsed as Record<string, unknown>) : {};
  } catch {
    return {};
  }
}

export default async function handler(
  req: VercelLikeRequest,
  res: VercelLikeResponse
): Promise<void> {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    sendJson(res, 405, { success: false, error: 'Method not allowed' });
    return;
  }

  const body = await readJsonBody(req);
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
    errors.message =
      'Please share a brief note about your SEO or marketing goals (at least 10 characters).';
  }

  if (Object.keys(errors).length > 0) {
    sendJson(res, 400, {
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
    const tmpFile = path.join('/tmp', 'kuruvai-contact-inquiries.json');
    let existing: ContactSubmission[] = [];
    try {
      const raw = await fs.readFile(tmpFile, 'utf-8');
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) existing = parsed;
    } catch {
      existing = [];
    }
    existing.push(record);
    await fs.writeFile(tmpFile, JSON.stringify(existing, null, 2), 'utf-8');
  } catch (err) {
    console.warn('Non-fatal persistence notice in serverless environment:', err);
  }

  console.info('Kuruvai Technology consultation inquiry:', JSON.stringify(record));

  sendJson(res, 201, {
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
}
