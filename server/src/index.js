import 'dotenv/config';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import cors from 'cors';
import express from 'express';
import nodemailer from 'nodemailer';

const app = express();
const port = Number(process.env.PORT) || 5000;
const allowedOrigins = (process.env.CORS_ORIGIN || 'http://localhost:5173')
  .split(',')
  .map(origin => origin.trim())
  .filter(Boolean);

app.use(cors({
  origin(origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
    return callback(new Error('Origin is not allowed by CORS'));
  }
}));
app.use(express.json({ limit: '16kb' }));

app.get('/api/health', (_request, response) => {
  response.json({ status: 'ok' });
});

app.post('/api/contact', async (request, response) => {
  const { name, email, subject, message } = request.body ?? {};
  const errors = {};

  if (typeof name !== 'string' || name.trim().length < 2 || name.trim().length > 100) {
    errors.name = 'Name must be between 2 and 100 characters.';
  }
  if (typeof email !== 'string' || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    errors.email = 'A valid email address is required.';
  }
  if (typeof subject !== 'string' || subject.trim().length < 2 || subject.trim().length > 150) {
    errors.subject = 'Subject must be between 2 and 150 characters.';
  }
  if (typeof message !== 'string' || message.trim().length < 10 || message.trim().length > 5000) {
    errors.message = 'Message must be between 10 and 5000 characters.';
  }

  if (Object.keys(errors).length > 0) {
    return response.status(400).json({ error: 'Please correct the highlighted fields.', details: errors });
  }

  const submission = {
    name: name.trim(),
    email: email.trim(),
    subject: subject.trim(),
    message: message.trim(),
    receivedAt: new Date().toISOString()
  };
  const smtpConfigured = Boolean(
    process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS &&
    process.env.CONTACT_TO && process.env.CONTACT_FROM
  );

  if (!smtpConfigured) {
    console.info(JSON.stringify({ type: 'contact_submission', ...submission }));
    return response.status(200).json({ message: 'Message received. I’ll be in touch soon.' });
  }

  try {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT) || 587,
      secure: process.env.SMTP_SECURE === 'true',
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
    });

    await transporter.sendMail({
      from: process.env.CONTACT_FROM,
      to: process.env.CONTACT_TO,
      replyTo: submission.email,
      subject: `Portfolio contact: ${submission.subject}`,
      text: `From: ${submission.name} <${submission.email}>\nReceived: ${submission.receivedAt}\n\n${submission.message}`
    });

    return response.status(200).json({ message: 'Message sent. I’ll be in touch soon.' });
  } catch (error) {
    console.error('Contact email delivery failed:', error);
    return response.status(502).json({ error: 'Message delivery failed. Please email me directly instead.' });
  }
});

app.use((error, _request, response, _next) => {
  if (error.type === 'entity.parse.failed') {
    return response.status(400).json({ error: 'Request body must be valid JSON.' });
  }
  if (error.type === 'entity.too.large') {
    return response.status(413).json({ error: 'Request body is too large.' });
  }
  if (error.message === 'Origin is not allowed by CORS') {
    return response.status(403).json({ error: error.message });
  }
  console.error('Unhandled request error:', error);
  return response.status(500).json({ error: 'An unexpected server error occurred.' });
});

const currentDir = path.dirname(fileURLToPath(import.meta.url));
const clientDist = path.resolve(currentDir, '../../client/dist');
app.use(express.static(clientDist));
app.get('*', (request, response, next) => {
  if (request.path.startsWith('/api/')) return next();
  return response.sendFile(path.join(clientDist, 'index.html'), error => {
    if (error) next();
  });
});

app.listen(port, () => {
  console.info(`Portfolio API listening on port ${port}`);
});

