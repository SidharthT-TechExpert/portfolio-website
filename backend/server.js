'use strict';

/**
 * Sidharth T Portfolio - Backend Server
 * Node.js + Express + Nodemailer
 * Hosted on Render & Serving Contact Form API for sidhartht.online
 */

require('dotenv').config();
const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

// Trust proxy on Render (needed for rate-limiting behind reverse proxy)
app.set('trust proxy', 1);

// ─── MIDDLEWARE ───────────────────────────────────────
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true, limit: '10kb' }));

// CORS Allowed Origins
const allowedOrigins = [
  'https://sidhartht.online',
  'https://www.sidhartht.online',
  'http://localhost:4200',
  'http://localhost:3000',
  'http://127.0.0.1:4200',
];

if (process.env.FRONTEND_URL) {
  allowedOrigins.push(process.env.FRONTEND_URL.replace(/\/$/, ''));
}

app.use(cors({
  origin: (origin, callback) => {
    if (!origin) return callback(null, true);
    
    // Allow configured origins or any vercel.app preview deploy
    const isAllowed = allowedOrigins.includes(origin) || /\.vercel\.app$/.test(origin);
    
    if (isAllowed) {
      callback(null, true);
    } else {
      console.warn(`[CORS] Blocked request from origin: ${origin}`);
      callback(new Error('Not allowed by CORS'));
    }
  },
  methods: ['GET', 'POST', 'OPTIONS'],
  allowedHeaders: ['Content-Type'],
  credentials: false,
}));

// Determine static build path if served together
const angularDist = path.join(__dirname, '..', 'frontend', 'dist', 'frontend', 'browser');
const staticPath = fs.existsSync(angularDist) ? angularDist : path.join(__dirname, '..');

if (fs.existsSync(staticPath)) {
  app.use(express.static(staticPath));
}

// ─── RATE LIMITING ────────────────────────────────────
const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5,                    // max 5 requests per window
  message: {
    success: false,
    message: 'Too many messages sent. Please try again in 15 minutes.',
  },
  standardHeaders: true,
  legacyHeaders: false,
});

// ─── EMAIL TRANSPORTER ───────────────────────────────
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.gmail.com',
  port: parseInt(process.env.SMTP_PORT || '587', 10),
  secure: process.env.SMTP_SECURE === 'true',
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

// Verify transporter connection on startup
transporter.verify((error) => {
  if (error) {
    console.warn('[Email] Transporter verification note:', error.message);
    console.warn('[Email] Contact submissions will be safely logged to the console.');
  } else {
    console.log('[Email] Transporter ready to send emails.');
  }
});

// ─── INPUT VALIDATION ────────────────────────────────
function validateContactInput({ name, email, message }) {
  const errors = [];

  if (!name || typeof name !== 'string' || name.trim().length < 2) {
    errors.push('Name must be at least 2 characters.');
  }
  if (name && name.trim().length > 100) {
    errors.push('Name must be under 100 characters.');
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || !emailRegex.test(email)) {
    errors.push('A valid email address is required.');
  }
  if (email && email.length > 254) {
    errors.push('Email address is too long.');
  }

  if (!message || typeof message !== 'string' || message.trim().length < 10) {
    errors.push('Message must be at least 10 characters.');
  }
  if (message && message.trim().length > 5000) {
    errors.push('Message must be under 5000 characters.');
  }

  return errors;
}

// ─── HTML EMAIL TEMPLATE ─────────────────────────────
function buildEmailHTML({ name, email, message }) {
  const safeMessage = message.replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/\n/g, '<br>');
  return `
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8" />
<style>
  body { font-family: 'Inter', -apple-system, sans-serif; background: #080c14; color: #e2e8f0; margin: 0; padding: 0; }
  .wrapper { max-width: 600px; margin: 0 auto; background: #0d1117; border-radius: 12px; overflow: hidden; border: 1px solid rgba(255,255,255,0.08); }
  .header { background: linear-gradient(135deg, #3b82f6, #6366f1); padding: 32px; text-align: center; }
  .header h1 { color: #fff; margin: 0; font-size: 1.5rem; letter-spacing: -0.02em; }
  .header p { color: rgba(255,255,255,0.85); margin: 8px 0 0; font-size: 0.875rem; }
  .body { padding: 32px; }
  .field { margin-bottom: 24px; }
  .field-label { font-size: 0.75rem; text-transform: uppercase; letter-spacing: 0.1em; color: #64748b; margin-bottom: 6px; font-weight: 600; }
  .field-value { font-size: 1rem; color: #e2e8f0; background: #161d2b; padding: 12px 16px; border-radius: 8px; border-left: 3px solid #3b82f6; }
  .message-value { white-space: pre-wrap; line-height: 1.7; }
  .footer { padding: 20px 32px; border-top: 1px solid rgba(255,255,255,0.06); text-align: center; }
  .footer p { font-size: 0.8125rem; color: #64748b; margin: 0; }
</style>
</head>
<body>
<div class="wrapper">
  <div class="header">
    <h1>&lt;ST/&gt; Sidharth T Portfolio &mdash; New Inquiry</h1>
    <p>Received via sidhartht.online</p>
  </div>
  <div class="body">
    <div class="field">
      <div class="field-label">From</div>
      <div class="field-value">${name.trim()}</div>
    </div>
    <div class="field">
      <div class="field-label">Email</div>
      <div class="field-value"><a href="mailto:${email}" style="color:#60a5fa;">${email}</a></div>
    </div>
    <div class="field">
      <div class="field-label">Message</div>
      <div class="field-value message-value">${safeMessage}</div>
    </div>
  </div>
  <div class="footer">
    <p>Sent from Sidharth T's Portfolio &middot; ${new Date().toLocaleDateString('en-IN', { dateStyle: 'long' })}</p>
  </div>
</div>
</body>
</html>
  `.trim();
}

// ─── ROUTES ───────────────────────────────────────────

// Health check
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    service: 'Sidharth T Portfolio API',
    domain: 'sidhartht.online',
    timestamp: new Date().toISOString() 
  });
});

// Contact form submission
app.post('/api/contact', contactLimiter, async (req, res) => {
  const { name, email, message } = req.body;

  // Validate
  const errors = validateContactInput({ name, email, message });
  if (errors.length > 0) {
    return res.status(400).json({ success: false, errors });
  }

  const sanitized = {
    name: name.trim(),
    email: email.trim().toLowerCase(),
    message: message.trim(),
  };

  try {
    // Send email to portfolio owner
    await transporter.sendMail({
      from: `"Portfolio Contact" <${process.env.SMTP_USER}>`,
      to: process.env.CONTACT_TO_EMAIL || process.env.SMTP_USER,
      replyTo: sanitized.email,
      subject: `[Portfolio] New message from ${sanitized.name}`,
      text: `From: ${sanitized.name} <${sanitized.email}>\n\n${sanitized.message}`,
      html: buildEmailHTML(sanitized),
    });

    // Send confirmation email to sender
    await transporter.sendMail({
      from: `"Sidharth T" <${process.env.SMTP_USER}>`,
      to: sanitized.email,
      subject: 'Thanks for reaching out, I received your message!',
      text: `Hi ${sanitized.name},\n\nThank you for reaching out! I've received your message and will get back to you within 24 hours.\n\nBest regards,\nSidharth T\nFull-Stack Developer\nhttps://sidhartht.online`,
      html: `
        <div style="font-family: Inter, sans-serif; max-width: 500px; margin: 0 auto; background: #0d1117; color: #e2e8f0; border-radius: 12px; overflow: hidden; border: 1px solid rgba(255,255,255,0.08);">
          <div style="background: linear-gradient(135deg, #3b82f6, #6366f1); padding: 24px; text-align: center;">
            <h2 style="color: white; margin: 0; font-size: 1.25rem;">&lt;ST/&gt; Sidharth T</h2>
            <p style="color: rgba(255,255,255,0.8); margin: 4px 0 0; font-size: 0.8rem;">Full-Stack Developer &middot; sidhartht.online</p>
          </div>
          <div style="padding: 28px;">
            <p style="margin-top: 0;">Hi <strong>${sanitized.name}</strong>,</p>
            <p>Thank you for reaching out through my portfolio! I've received your message and will get back to you within <strong>24 hours</strong>.</p>
            <p style="color: #94a3b8; font-size: 0.875rem; margin-bottom: 0;">Best regards,<br><strong>Sidharth T</strong><br>Full-Stack Developer</p>
          </div>
        </div>
      `,
    });

    console.log(`[Contact] Message from ${sanitized.name} <${sanitized.email}> sent successfully.`);

    return res.status(200).json({
      success: true,
      message: 'Message sent successfully!',
    });

  } catch (err) {
    console.error('[Contact] Email send failed:', err.message);

    // Fallback log in console (e.g. if SMTP is not configured yet)
    console.log('[Contact] Fallback Submission Log:');
    console.log(`  Name: ${sanitized.name}`);
    console.log(`  Email: ${sanitized.email}`);
    console.log(`  Message: ${sanitized.message}`);

    return res.status(500).json({
      success: false,
      message: 'Failed to send message. Please try again later.',
    });
  }
});

// Serve index.html for all other routes if bundled together
app.get('*', (req, res) => {
  const indexPath = path.join(staticPath, 'index.html');
  if (fs.existsSync(indexPath)) {
    res.sendFile(indexPath);
  } else {
    res.json({ status: 'Sidharth T Portfolio API Running', health: '/api/health' });
  }
});

// ─── ERROR HANDLER ────────────────────────────────────
app.use((err, req, res, _next) => {
  console.error('[Error]', err.message);
  res.status(500).json({ success: false, message: 'Internal server error.' });
});

// ─── START ────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`[Server] Portfolio backend running on port ${PORT}`);
  console.log(`[Server] Allowed domain: sidhartht.online`);
});

module.exports = app;