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
  const dateLabel = new Date().toLocaleDateString('en-IN', { dateStyle: 'long' });

  return `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8" />
<style>
  body { font-family: 'Inter', -apple-system, sans-serif; background: #020408; color: #e2e8f0; margin: 0; padding: 24px; }
  .wrapper { max-width: 600px; margin: 0 auto; background: #0b1220; border-radius: 16px; overflow: hidden; border: 1px solid rgba(255,255,255,0.08); }
  .header { background: linear-gradient(135deg, #4f46e5, #7c3aed); padding: 28px 32px; text-align: center; }
  .header h1 { color: #ffffff; margin: 0; font-size: 1.35rem; letter-spacing: -0.02em; }
  .header p { color: rgba(255,255,255,0.85); margin: 6px 0 0; font-size: 0.85rem; }
  .body { padding: 28px 32px; }
  .field { margin-bottom: 20px; }
  .field-label { font-size: 0.7rem; text-transform: uppercase; letter-spacing: 0.1em; color: #94a3b8; margin-bottom: 6px; font-weight: 700; }
  .field-value { font-size: 0.95rem; color: #f8fafc; background: #131e33; padding: 12px 16px; border-radius: 10px; border-left: 3px solid #6366f1; }
  .message-value { line-height: 1.7; }
  .footer { padding: 18px 32px; border-top: 1px solid rgba(255,255,255,0.06); text-align: center; }
  .footer p { font-size: 0.8rem; color: #64748b; margin: 0; }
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
      <div class="field-value">${safeName}</div>
    </div>
    <div class="field">
      <div class="field-label">Email</div>
      <div class="field-value"><a href="mailto:${safeEmail}" style="color:#818cf8;text-decoration:none;">${safeEmail}</a></div>
    </div>
    <div class="field">
      <div class="field-label">Message</div>
      <div class="field-value message-value">${safeMessage}</div>
    </div>
  </div>
  <div class="footer">
    <p>Sent from Sidharth T&apos;s Portfolio &middot; ${escapeHtml(dateLabel)}</p>
  </div>
</div>
</body>
</html>`;
}

function buildConfirmationEmailHtml({ name }) {
  const safeName = escapeHtml(name);
  return `<div style="font-family: Inter, -apple-system, sans-serif; max-width: 520px; margin: 0 auto; background: #0b1220; color: #e2e8f0; border-radius: 16px; overflow: hidden; border: 1px solid rgba(255,255,255,0.08);">
  <div style="background: linear-gradient(135deg, #4f46e5, #7c3aed); padding: 24px; text-align: center;">
    <h2 style="color: #ffffff; margin: 0; font-size: 1.25rem;">&lt;ST/&gt; Sidharth T</h2>
    <p style="color: rgba(255,255,255,0.85); margin: 4px 0 0; font-size: 0.8rem;">Full-Stack Developer &middot; sidhartht.online</p>
  </div>
  <div style="padding: 28px;">
    <p style="margin-top: 0;">Hi <strong>${safeName}</strong>,</p>
    <p>Thank you for reaching out through my portfolio! I&apos;ve received your message and will get back to you within <strong>24 hours</strong>.</p>
    <p style="color: #94a3b8; font-size: 0.875rem; margin-bottom: 0;">Best regards,<br><strong style="color:#f8fafc;">Sidharth T</strong><br>Full-Stack Developer</p>
  </div>
</div>`;
}

export function createTransporter() {
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  const smtpHost = process.env.SMTP_HOST || 'smtp.gmail.com';
  const smtpPort = Number.parseInt(process.env.SMTP_PORT || '587', 10);
  const smtpSecure = process.env.SMTP_SECURE === 'true' || smtpPort === 465;

  if (!smtpUser || !smtpPass) {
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

  const fromEmail = process.env.SMTP_USER;
  const toEmail = process.env.CONTACT_TO_EMAIL || fromEmail;

  try {
    await transporter.sendMail({
      from: `"Portfolio Contact" <${fromEmail}>`,
      to: toEmail,
      replyTo: sanitized.email,
      subject: `[Portfolio] New message from ${sanitized.name}`,
      text: `From: ${sanitized.name} <${sanitized.email}>\n\n${sanitized.message}`,
      html: buildOwnerEmailHtml(sanitized),
    });

    // Confirmation auto-reply should not fail the primary inquiry if the sender's address rejects mail
    try {
      await transporter.sendMail({
        from: `"Sidharth T" <${fromEmail}>`,
        to: sanitized.email,
        subject: 'Thanks for reaching out — I received your message!',
        text: `Hi ${sanitized.name},\n\nThank you for reaching out through my portfolio! I've received your message and will get back to you within 24 hours.\n\nBest regards,\nSidharth T\nFull-Stack Developer\nhttps://sidhartht.online`,
        html: buildConfirmationEmailHtml(sanitized),
      });
    } catch (replyErr) {
      console.warn('[Contact] Sender auto-reply skipped:', replyErr?.message || replyErr);
    }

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
