import nodemailer from 'nodemailer';

// Multi-window throttling & abuse protection limits
const BURST_WINDOW_MS = 60 * 1000; // 1 minute
const BURST_MAX_REQUESTS = 2; // Max 2 requests per IP per minute
const COOLDOWN_MS = 15 * 1000; // Minimum 15s gap between submissions per IP

const HOURLY_WINDOW_MS = 60 * 60 * 1000; // 1 hour
const HOURLY_MAX_REQUESTS = 5; // Max 5 requests per IP per hour
const EMAIL_HOURLY_MAX = 3; // Max 3 submissions targeting the same visitor email per hour
const GLOBAL_HOURLY_MAX = 40; // Circuit breaker cap per warm instance per hour

const MIN_HUMAN_FILL_MS = 1500; // Reject sub-1.5s automated bot submits
const MAX_BODY_BYTES = 16 * 1024; // Reject oversized JSON payloads
const MAX_URLS_IN_MESSAGE = 2; // Block multi-link spam payloads
const UPSTREAM_TIMEOUT_MS = 8000;

const ipRecords = new Map();
const emailRecords = new Map();
let globalTimestamps = [];

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// Strip CR/LF/control chars to prevent email header injection
function sanitizeSingleLine(value) {
  return String(value || '')
    .replace(/[\r\n\0\u2028\u2029\t]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function getClientIp(req) {
  const vercelForwarded = req.headers?.['x-vercel-forwarded-for'];
  if (typeof vercelForwarded === 'string' && vercelForwarded.trim()) {
    return vercelForwarded.split(',')[0].trim();
  }
  const realIp = req.headers?.['x-real-ip'];
  if (typeof realIp === 'string' && realIp.trim()) {
    return realIp.trim();
  }
  const forwarded = req.headers?.['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.trim()) {
    return forwarded.split(',')[0].trim();
  }
  return req.socket?.remoteAddress || 'unknown';
}

function isAllowedOrigin(req) {
  const origin = req.headers?.origin;
  if (!origin || typeof origin !== 'string') return true;

  let hostname = '';
  try {
    hostname = new URL(origin).hostname.toLowerCase();
  } catch {
    return false;
  }

  if (
    hostname === 'sidhartht.online' ||
    hostname === 'www.sidhartht.online' ||
    hostname === 'localhost' ||
    hostname === '127.0.0.1' ||
    hostname.endsWith('.vercel.app')
  ) {
    return true;
  }

  const configuredOrigin = (process.env.ALLOWED_ORIGIN || '').trim().toLowerCase();
  if (configuredOrigin && hostname === configuredOrigin) {
    return true;
  }

  return false;
}

function pruneMapIfNeeded(map, now, windowMs) {
  if (map.size < 500) return;
  for (const [key, timestamps] of map.entries()) {
    const recent = timestamps.filter((ts) => now - ts < windowMs);
    if (recent.length === 0) map.delete(key);
    else map.set(key, recent);
  }
}

function checkRateLimit(ip, emailKey) {
  const now = Date.now();
  pruneMapIfNeeded(ipRecords, now, HOURLY_WINDOW_MS);
  pruneMapIfNeeded(emailRecords, now, HOURLY_WINDOW_MS);

  // 1. Global circuit breaker
  globalTimestamps = globalTimestamps.filter((ts) => now - ts < HOURLY_WINDOW_MS);
  if (globalTimestamps.length >= GLOBAL_HOURLY_MAX) {
    return { limited: true, retryAfterSec: 300, reason: 'Contact service is busy. Please try again shortly.' };
  }

  // 2. Per-IP burst, cooldown & hourly cap
  const ipHits = (ipRecords.get(ip) || []).filter((ts) => now - ts < HOURLY_WINDOW_MS);
  const lastIpHit = ipHits[ipHits.length - 1];
  if (lastIpHit && now - lastIpHit < COOLDOWN_MS) {
    const retryAfterSec = Math.max(1, Math.ceil((COOLDOWN_MS - (now - lastIpHit)) / 1000));
    return { limited: true, retryAfterSec, reason: `Please wait ${retryAfterSec}s before sending another message.` };
  }

  const recentMinuteHits = ipHits.filter((ts) => now - ts < BURST_WINDOW_MS);
  if (recentMinuteHits.length >= BURST_MAX_REQUESTS) {
    const retryAfterSec = Math.max(1, Math.ceil((BURST_WINDOW_MS - (now - recentMinuteHits[0])) / 1000));
    return { limited: true, retryAfterSec, reason: `Too many requests. Please wait ${retryAfterSec}s and try again.` };
  }

  if (ipHits.length >= HOURLY_MAX_REQUESTS) {
    const retryAfterSec = Math.max(60, Math.ceil((HOURLY_WINDOW_MS - (now - ipHits[0])) / 1000));
    const retryAfterMin = Math.ceil(retryAfterSec / 60);
    return { limited: true, retryAfterSec, reason: `Hourly limit reached (${HOURLY_MAX_REQUESTS}/hour). Try again in ${retryAfterMin}m.` };
  }

  // 3. Per-visitor-email cap (prevents mail-bombing a third party via our verified sender)
  if (emailKey) {
    const emailHits = (emailRecords.get(emailKey) || []).filter((ts) => now - ts < HOURLY_WINDOW_MS);
    if (emailHits.length >= EMAIL_HOURLY_MAX) {
      const retryAfterSec = Math.max(60, Math.ceil((HOURLY_WINDOW_MS - (now - emailHits[0])) / 1000));
      return { limited: true, retryAfterSec, reason: 'Too many submissions from this email address. Please try again later.' };
    }
  }

  return { limited: false };
}

function recordAcceptedSubmission(ip, emailKey) {
  const now = Date.now();
  const ipHits = (ipRecords.get(ip) || []).filter((ts) => now - ts < HOURLY_WINDOW_MS);
  ipHits.push(now);
  ipRecords.set(ip, ipHits);

  if (emailKey) {
    const emailHits = (emailRecords.get(emailKey) || []).filter((ts) => now - ts < HOURLY_WINDOW_MS);
    emailHits.push(now);
    emailRecords.set(emailKey, emailHits);
  }

  globalTimestamps.push(now);
}

function validateContactInput({ name, email, subject, message }) {
  const errors = [];
  const cleanName = sanitizeSingleLine(typeof name === 'string' ? name : '');
  const cleanEmail = sanitizeSingleLine(typeof email === 'string' ? email : '').toLowerCase();
  const cleanSubject = sanitizeSingleLine(typeof subject === 'string' ? subject : '');
  const cleanMessage = typeof message === 'string' ? message.replace(/\0/g, '').trim() : '';

  if (cleanName.length < 2) {
    errors.push('Name must be at least 2 characters.');
  } else if (cleanName.length > 100) {
    errors.push('Name must be under 100 characters.');
  }

  const emailRegex = /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)+$/i;
  if (!cleanEmail || !emailRegex.test(cleanEmail) || cleanEmail.length > 254) {
    errors.push('A valid email address is required.');
  }

  if (cleanSubject.length > 120) {
    errors.push('Subject must be 120 characters or fewer.');
  }

  if (cleanMessage.length < 10) {
    errors.push('Message must be at least 10 characters.');
  } else if (cleanMessage.length > 5000) {
    errors.push('Message must be under 5000 characters.');
  }

  const urlMatches = cleanMessage.match(/https?:\/\/\S+/gi) || [];
  if (urlMatches.length > MAX_URLS_IN_MESSAGE) {
    errors.push('Please include at most 2 links in your message.');
  }

  return {
    errors,
    sanitized: {
      name: cleanName,
      email: cleanEmail,
      subject: cleanSubject,
      message: cleanMessage,
    },
  };
}

function buildOwnerEmailHtml({ name, email, subject, message }) {
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeSubject = subject ? escapeHtml(subject) : '';
  const safeMessage = escapeHtml(message).replace(/\n/g, '<br>');

  return `<!DOCTYPE html>
<html lang="en">
  <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #1f2937; font-size: 14px; line-height: 1.6; margin: 0; padding: 16px;">
    <p style="margin: 0 0 12px;"><strong>Portfolio contact from ${safeName}</strong></p>
    <p style="margin: 0 0 4px;"><strong>Name:</strong> ${safeName}</p>
    <p style="margin: 0 0 4px;"><strong>Email:</strong> ${safeEmail}</p>
    ${safeSubject ? `<p style="margin: 0 0 16px;"><strong>Subject:</strong> ${safeSubject}</p>` : '<div style="height: 12px;"></div>'}
    <p style="margin: 0 0 6px;"><strong>Message:</strong></p>
    <p style="margin: 0; white-space: pre-wrap;">${safeMessage}</p>
  </body>
</html>`;
}

function buildConfirmationEmailHtml({ name, subject, message, contactEmail }) {
  const safeName = escapeHtml(name);
  const safeSubject = subject ? escapeHtml(subject) : '';
  const excerpt = message.length > 400 ? `${message.slice(0, 400)}...` : message;
  const safeExcerpt = escapeHtml(excerpt).replace(/\n/g, '<br>');
  const safeContact = escapeHtml(contactEmail);

  return `<!DOCTYPE html>
<html lang="en">
  <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #1f2937; font-size: 14px; line-height: 1.6; margin: 0; padding: 16px;">
    <p style="margin: 0 0 12px;">Hi ${safeName},</p>
    <p style="margin: 0 0 12px;">Thanks for writing in. I received your message and will get back to you soon.</p>
    ${safeSubject ? `<p style="margin: 0 0 6px; color: #4b5563;"><strong>Subject:</strong> ${safeSubject}</p>` : ''}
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
    connectionTimeout: UPSTREAM_TIMEOUT_MS,
    greetingTimeout: UPSTREAM_TIMEOUT_MS,
    socketTimeout: UPSTREAM_TIMEOUT_MS,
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
    signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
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
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Cache-Control', 'no-store');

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

  if (!isAllowedOrigin(req)) {
    return res.status(403).json({
      success: false,
      message: 'Origin not allowed.',
    });
  }

  const contentLength = Number.parseInt(req.headers?.['content-length'] || '0', 10);
  if (contentLength > MAX_BODY_BYTES) {
    return res.status(413).json({
      success: false,
      message: 'Request payload is too large.',
    });
  }

  let body = {};
  if (typeof req.body === 'string') {
    if (Buffer.byteLength(req.body, 'utf8') > MAX_BODY_BYTES) {
      return res.status(413).json({ success: false, message: 'Request payload is too large.' });
    }
    try {
      body = JSON.parse(req.body || '{}');
    } catch {
      return res.status(400).json({ success: false, message: 'Invalid JSON payload.' });
    }
  } else if (req.body && typeof req.body === 'object' && !Array.isArray(req.body)) {
    body = req.body;
  }

  // Silent honeypot drop for bots (avoid tipping off automated scanners)
  if (typeof body.website === 'string' && body.website.trim().length > 0) {
    return res.status(200).json({
      success: true,
      message: 'Message sent successfully!',
    });
  }

  // Reject inhumanly fast scripted submissions when timestamp is supplied
  if (typeof body.formLoadedAt === 'number' && Number.isFinite(body.formLoadedAt)) {
    const elapsedMs = Date.now() - body.formLoadedAt;
    if (elapsedMs >= 0 && elapsedMs < MIN_HUMAN_FILL_MS) {
      return res.status(400).json({
        success: false,
        message: 'Please take a moment before submitting the form.',
      });
    }
  }

  const { errors, sanitized } = validateContactInput(body);
  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: errors[0],
      errors,
    });
  }

  const clientIp = getClientIp(req);
  const rateCheck = checkRateLimit(clientIp, sanitized.email);
  if (rateCheck.limited) {
    res.setHeader('Retry-After', String(rateCheck.retryAfterSec));
    return res.status(429).json({
      success: false,
      message: rateCheck.reason,
    });
  }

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

  // Record accepted hit before external dispatch to prevent concurrent bursts bypassing limits
  recordAcceptedSubmission(clientIp, sanitized.email);

  const excerpt =
    sanitized.message.length > 400 ? `${sanitized.message.slice(0, 400)}...` : sanitized.message;

  const ownerSubject = sanitized.subject
    ? `${sanitized.subject} — from ${sanitized.name}`
    : `Contact inquiry from ${sanitized.name}`;

  const confirmationSubject = sanitized.subject
    ? `Re: ${sanitized.subject} — Message received`
    : `Message received — Sidharth T`;

  try {
    // 1. Send confirmation to the visitor
    try {
      await dispatchEmail({
        from: senderHeader,
        to: sanitized.email,
        ...(useResend ? { replyTo: toEmail } : {}),
        subject: confirmationSubject,
        text: `Hi ${sanitized.name},\n\nThanks for writing in. I received your message and will get back to you soon.\n${sanitized.subject ? `\nSubject: ${sanitized.subject}` : ''}\n\nCopy of your message:\n${excerpt}\n\nBest,\nSidharth T (${toEmail})`,
        html: buildConfirmationEmailHtml({
          name: sanitized.name,
          subject: sanitized.subject,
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
      subject: ownerSubject,
      text: `Name: ${sanitized.name}\nEmail: ${sanitized.email}${sanitized.subject ? `\nSubject: ${sanitized.subject}` : ''}\n\n${sanitized.message}`,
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
