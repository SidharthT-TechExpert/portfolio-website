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

  return `<!DOCTYPE html>
<html lang="en">
  <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #1f2937; font-size: 14px; line-height: 1.6; margin: 0; padding: 16px;">
    <p style="margin: 0 0 12px;"><strong>Contact inquiry from ${safeName}</strong></p>
    <p style="margin: 0 0 4px;"><strong>Name:</strong> ${safeName}</p>
    <p style="margin: 0 0 16px;"><strong>Email:</strong> ${safeEmail}</p>
    <p style="margin: 0 0 6px;"><strong>Message:</strong></p>
    <p style="margin: 0; white-space: pre-wrap;">${safeMessage}</p>
  </body>
</html>`;
}

function buildConfirmationEmailHtml({ name, message, contactEmail }) {
  const safeName = escapeHtml(name);
  const excerpt = message.length > 400 ? `${message.slice(0, 400)}...` : message;
  const safeExcerpt = escapeHtml(excerpt).replace(/\n/g, '<br>');
  const safeContact = escapeHtml(contactEmail);

  return `<!DOCTYPE html>
<html lang="en">
  <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #1f2937; font-size: 14px; line-height: 1.6; margin: 0; padding: 16px;">
    <p style="margin: 0 0 12px;">Hi ${safeName},</p>
    <p style="margin: 0 0 12px;">Thanks for writing in. I received your message and will reply soon.</p>
    <p style="margin: 0 0 6px; color: #4b5563;"><strong>Copy of your message:</strong></p>
    <blockquote style="margin: 0 0 16px; padding-left: 12px; border-left: 2px solid #d1d5db; color: #374151;">${safeExcerpt}</blockquote>
    <p style="margin: 0;">Best,<br>Sidharth T (${safeContact})</p>
  </body>
</html>`;
}

function isPlaceholder(value) {
  return (
    !value ||
    value === 'your-16-char-app-password' ||
    value === 'your-resend-api-key' ||
    value.startsWith('REPLACE_WITH_')
  );
}

export function createTransporter() {
  const smtpUser = (process.env.SMTP_USER || '').trim();
  const smtpPass = (process.env.SMTP_PASS || '').replace(/\s+/g, '');
  const smtpHost = process.env.SMTP_HOST || 'smtp.gmail.com';
  const smtpPort = Number.parseInt(process.env.SMTP_PORT || '587', 10);
  const smtpSecure = process.env.SMTP_SECURE === 'true' || smtpPort === 465;

  if (!smtpUser || isPlaceholder(smtpPass)) {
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

async function sendViaResend(apiKey, { from, to, replyTo, subject, text, html }) {
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from,
      to: [to],
      ...(replyTo ? { reply_to: replyTo } : {}),
      subject,
      text,
      html,
    }),
  });

  if (!response.ok) {
    const errText = await response.text().catch(() => '');
    throw new Error(`Resend API error (${response.status}): ${errText || response.statusText}`);
  }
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

  const resendKey = (process.env.RESEND_API_KEY || '').trim();
  const useResend = !isPlaceholder(resendKey);
  const transporter = useResend ? null : createTransporter();

  const fromAddress = (
    (useResend ? process.env.CONTACT_FROM_EMAIL : process.env.SMTP_USER) ||
    process.env.SMTP_USER ||
    ''
  ).trim();
  const toEmail = (process.env.CONTACT_TO_EMAIL || fromAddress).trim();

  if ((!useResend && !transporter) || !fromAddress || !toEmail) {
    return res.status(500).json({
      success: false,
      message: 'Email service is not configured yet.',
    });
  }

  const senderHeader = fromAddress.includes('<') ? fromAddress : `"Sidharth T" <${fromAddress}>`;
  const dispatchEmail = async (mail) => {
    if (useResend) {
      await sendViaResend(resendKey, mail);
    } else {
      await transporter.sendMail(mail);
    }
  };

  const excerpt =
    sanitized.message.length > 400 ? `${sanitized.message.slice(0, 400)}...` : sanitized.message;

  try {
    // 1. Send confirmation to the visitor (uses custom-domain reply-to only when Resend custom domain is active)
    try {
      await dispatchEmail({
        from: senderHeader,
        to: sanitized.email,
        ...(useResend ? { replyTo: toEmail } : {}),
        subject: `Copy of your message to Sidharth T`,
        text: `Hi ${sanitized.name},\n\nThanks for writing in. I received your message and will reply soon.\n\nCopy of your message:\n${excerpt}\n\nBest,\nSidharth T (${toEmail})`,
        html: buildConfirmationEmailHtml({
          name: sanitized.name,
          message: sanitized.message,
          contactEmail: toEmail,
        }),
      });
    } catch (replyErr) {
      console.warn('[Contact] Sender auto-reply skipped:', replyErr?.message || replyErr);
    }

    // 2. Deliver the submitted inquiry to CONTACT_TO_EMAIL
    await dispatchEmail({
      from: senderHeader,
      to: toEmail,
      replyTo: sanitized.email,
      subject: `New message from ${sanitized.name}`,
      text: `Name: ${sanitized.name}\nEmail: ${sanitized.email}\n\n${sanitized.message}`,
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
