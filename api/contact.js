import nodemailer from 'nodemailer';

const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;
const ipRequests = new Map();

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getClientIp(req) {
  const forwarded = req.headers?.['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.length > 0) {
    return forwarded.split(',')[0].trim();
  }
  return req.socket?.remoteAddress || 'unknown';
}

function isRateLimited(ip) {
  const now = Date.now();
  const timestamps = (ipRequests.get(ip) || []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (timestamps.length >= RATE_MAX_REQUESTS) {
    ipRequests.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  ipRequests.set(ip, timestamps);
  return false;
}

function validateContactInput({ name, email, message }) {
  const errors = [];
  const trimmedName = typeof name === 'string' ? name.trim() : '';
  const trimmedEmail = typeof email === 'string' ? email.trim() : '';
  const trimmedMessage = typeof message === 'string' ? message.trim() : '';

  if (trimmedName.length < 2) {
    errors.push('Name must be at least 2 characters.');
  } else if (trimmedName.length > 100) {
    errors.push('Name must be under 100 characters.');
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!trimmedEmail || !emailRegex.test(trimmedEmail)) {
    errors.push('A valid email address is required.');
  } else if (trimmedEmail.length > 254) {
    errors.push('Email address is too long.');
  }

  if (trimmedMessage.length < 10) {
    errors.push('Message must be at least 10 characters.');
  } else if (trimmedMessage.length > 5000) {
    errors.push('Message must be under 5000 characters.');
  }

  return errors;
}

function buildOwnerEmailHtml({ name, email, message }) {
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeMessage = escapeHtml(message).replace(/\n/g, '<br>');

  return `<div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #1f2937; font-size: 14px; line-height: 1.6;">
  <p style="margin: 0 0 12px;"><strong>New portfolio contact message</strong></p>
  <p style="margin: 0 0 4px;"><strong>Name:</strong> ${safeName}</p>
  <p style="margin: 0 0 16px;"><strong>Email:</strong> <a href="mailto:${safeEmail}" style="color: #2563eb; text-decoration: none;">${safeEmail}</a></p>
  <p style="margin: 0 0 6px;"><strong>Message:</strong></p>
  <p style="margin: 0; white-space: pre-wrap;">${safeMessage}</p>
</div>`;
}

function buildConfirmationEmailHtml({ name }) {
  const safeName = escapeHtml(name);
  return `<div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #1f2937; font-size: 14px; line-height: 1.6;">
  <p style="margin: 0 0 12px;">Hi ${safeName},</p>
  <p style="margin: 0 0 12px;">Thank you for reaching out through my portfolio. I&apos;ve received your message and will get back to you within 24 hours.</p>
  <p style="margin: 0;">Best regards,<br>Sidharth T<br><a href="https://sidhartht.online" style="color: #2563eb; text-decoration: none;">sidhartht.online</a></p>
</div>`;
}

export function createTransporter() {
  const smtpUser = (process.env.SMTP_USER || '').trim();
  const smtpPass = (process.env.SMTP_PASS || '').replace(/\s+/g, '');
  const smtpHost = process.env.SMTP_HOST || 'smtp.gmail.com';
  const smtpPort = Number.parseInt(process.env.SMTP_PORT || '587', 10);
  const smtpSecure = process.env.SMTP_SECURE === 'true' || smtpPort === 465;

  if (
    !smtpUser ||
    !smtpPass ||
    smtpPass === 'your-16-char-app-password' ||
    smtpPass.startsWith('REPLACE_WITH_')
  ) {
    return null;
  }

  return nodemailer.createTransport({
    host: smtpHost,
    port: smtpPort,
    secure: smtpSecure,
    auth: {
      user: smtpUser,
      pass: smtpPass,
    },
  });
}

export default async function handler(req, res) {
  if (req.method === 'OPTIONS') {
    res.setHeader('Allow', 'POST, OPTIONS');
    return res.status(200).json({ ok: true });
  }

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST, OPTIONS');
    return res.status(405).json({
      success: false,
      message: 'Method not allowed. Use POST.',
    });
  }

  const clientIp = getClientIp(req);
  if (isRateLimited(clientIp)) {
    return res.status(429).json({
      success: false,
      message: 'Too many messages sent. Please try again in 15 minutes.',
    });
  }

  const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
  const errors = validateContactInput(body);
  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: errors[0],
      errors,
    });
  }

  const sanitized = {
    name: body.name.trim(),
    email: body.email.trim().toLowerCase(),
    message: body.message.trim(),
  };

  const transporter = createTransporter();
  if (!transporter) {
    return res.status(500).json({
      success: false,
      message: 'Email service is not configured yet. Please set SMTP_USER and SMTP_PASS.',
    });
  }

  const fromEmail = (process.env.SMTP_USER || '').trim();
  const toEmail = (process.env.CONTACT_TO_EMAIL || fromEmail).trim();

  if (!fromEmail || !toEmail) {
    return res.status(500).json({
      success: false,
      message: 'Email service is not configured yet. Please set SMTP_USER and CONTACT_TO_EMAIL.',
    });
  }

  try {
    // 1. Send confirmation email to the visitor from SMTP_USER (replies route to CONTACT_TO_EMAIL)
    try {
      await transporter.sendMail({
        from: `"Sidharth T" <${fromEmail}>`,
        to: sanitized.email,
        replyTo: toEmail,
        subject: 'Thanks for reaching out — I received your message!',
        text: `Hi ${sanitized.name},\n\nThank you for reaching out through my portfolio! I've received your message and will get back to you within 24 hours.\n\nBest regards,\nSidharth T\nFull-Stack Developer\nhttps://sidhartht.online`,
        html: buildConfirmationEmailHtml(sanitized),
      });
    } catch (replyErr) {
      console.warn('[Contact] Sender auto-reply skipped:', replyErr?.message || replyErr);
    }

    // 2. Forward the submitted contact inquiry to CONTACT_TO_EMAIL via SMTP_USER
    await transporter.sendMail({
      from: `"Portfolio Contact" <${fromEmail}>`,
      to: toEmail,
      replyTo: sanitized.email,
      subject: `[Portfolio] New message from ${sanitized.name}`,
      text: `From: ${sanitized.name} <${sanitized.email}>\n\n${sanitized.message}`,
      html: buildOwnerEmailHtml(sanitized),
    });

    return res.status(200).json({
      success: true,
      message: 'Message sent successfully!',
    });
  } catch (err) {
    console.error('[Contact] Email send failed:', err?.message || err);
    return res.status(500).json({
      success: false,
      message: 'Failed to send message. Please try again later.',
    });
  }
}
