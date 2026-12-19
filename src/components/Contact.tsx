import { useState, type FormEvent } from 'react';
import { PROFILE, SOCIAL_LINKS } from '../data/portfolio';
import { sendContactMessage } from '../services/contactService';
import { DownloadIcon, ExternalArrowIcon } from './ui/Effects';

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

function validateFields(values: { name: string; email: string; message: string }): FormErrors {
  const errors: FormErrors = {};
  if (values.name.trim().length < 2) {
    errors.name = 'Enter your name (minimum 2 characters).';
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(values.email.trim())) {
    errors.email = 'Enter a valid email address.';
  }
  if (values.message.trim().length < 10) {
    errors.message = 'Message must be at least 10 characters.';
  }
  return errors;
}

export function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [touched, setTouched] = useState<{ name: boolean; email: boolean; message: boolean }>({
    name: false,
    email: false,
    message: false,
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [copied, setCopied] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const errors = validateFields({ name, email, message });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (loading) return;

    setTouched({ name: true, email: true, message: true });

    const currentErrors = validateFields({ name, email, message });
    if (Object.keys(currentErrors).length > 0) {
      const firstInvalidField = (['name', 'email', 'message'] as const).find((k) => currentErrors[k]);
      if (firstInvalidField) {
        document.getElementById(firstInvalidField)?.focus();
      }
      return;
    }

    setLoading(true);
    setSuccess(false);
    setErrorMessage(null);

    try {
      await sendContactMessage({
        name: name.trim(),
        email: email.trim(),
        message: message.trim(),
      });
      setSuccess(true);
      setName('');
      setEmail('');
      setMessage('');
      setTouched({ name: false, email: false, message: false });
      setTimeout(() => setSuccess(false), 6000);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Something went wrong. Please try again.';
      setErrorMessage(msg);
      setTimeout(() => setErrorMessage(null), 6000);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-14 sm:py-20 bg-[#080B11] scroll-mt-16" aria-label="Contact Section">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Direct Contact & Social Links */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2">
              <p className="font-mono text-xs tracking-[0.12em] uppercase text-[#707B8B]">
                Contact
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#F2F4F7] tracking-tight">
                Let&apos;s Connect
              </h2>
              <p className="text-sm sm:text-base text-[#A1AAB7] leading-relaxed">
                Looking for a full-stack or backend developer? Send a message or reach out directly. Replies within 24 hours.
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label={`Copy email address ${PROFILE.email}`}
                className="btn-secondary text-sm px-3.5"
              >
                <span className="font-mono text-xs sm:text-sm text-[#F2F4F7]">{PROFILE.email}</span>
                <span
                  className={`px-2 py-0.5 rounded border text-xs font-mono font-medium transition-colors ${
                    copied
                      ? 'bg-emerald-500/15 border-emerald-500/35 text-emerald-300'
                      : 'bg-[#101318] border-white/[0.1] text-[#3478F6]'
                  }`}
                >
                  {copied ? 'Copied!' : 'Copy'}
                </span>
              </button>

              <a
                href={PROFILE.resumeUrl}
                download={PROFILE.resumeFileName}
                className="btn-secondary text-sm px-3.5"
              >
                <DownloadIcon className="w-4 h-4 text-[#A1AAB7]" />
                <span>Download Resume</span>
              </a>
            </div>

            <div className="editorial-panel divide-y divide-white/[0.09]">
              {SOCIAL_LINKS.map((s) => (
                <a
                  key={s.name}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-3 flex items-center justify-between gap-3 text-sm hover:bg-[#151A21] transition-colors"
                >
                  <span className="font-medium text-[#F2F4F7]">{s.name}</span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#A1AAB7]">
                    <span>{s.username}</span>
                    <ExternalArrowIcon className="w-3.5 h-3.5 text-[#3478F6]" />
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7 editorial-panel p-5 sm:p-8">
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold text-[#F2F4F7]">Send a Message</h3>
                <p className="text-xs text-[#707B8B] mt-0.5 font-mono">
                  Delivered to {PROFILE.email}
                </p>
              </div>

              <div>
                <label htmlFor="name" className="block text-sm font-medium text-[#F2F4F7] mb-1.5">
                  Name <span className="text-[#3478F6]">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  minLength={2}
                  maxLength={100}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  onBlur={() => setTouched((prev) => ({ ...prev, name: true }))}
                  placeholder="Your name"
                  autoComplete="name"
                  aria-invalid={Boolean(touched.name && errors.name)}
                  aria-describedby={touched.name && errors.name ? 'name-error' : undefined}
                  className={`editorial-field ${touched.name && errors.name ? 'editorial-field-error' : ''}`}
                />
                {touched.name && errors.name && (
                  <span id="name-error" role="alert" className="text-xs text-red-400 mt-1 block font-medium">
                    {errors.name}
                  </span>
                )}
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-[#F2F4F7] mb-1.5">
                  Email <span className="text-[#3478F6]">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  maxLength={254}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onBlur={() => setTouched((prev) => ({ ...prev, email: true }))}
                  placeholder="you@company.com"
                  autoComplete="email"
                  aria-invalid={Boolean(touched.email && errors.email)}
                  aria-describedby={touched.email && errors.email ? 'email-error' : undefined}
                  className={`editorial-field ${touched.email && errors.email ? 'editorial-field-error' : ''}`}
                />
                {touched.email && errors.email && (
                  <span id="email-error" role="alert" className="text-xs text-red-400 mt-1 block font-medium">
                    {errors.email}
                  </span>
                )}
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-[#F2F4F7] mb-1.5">
                  Message <span className="text-[#3478F6]">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  minLength={10}
                  maxLength={5000}
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onBlur={() => setTouched((prev) => ({ ...prev, message: true }))}
                  placeholder="Tell me about your role or project"
                  aria-invalid={Boolean(touched.message && errors.message)}
                  aria-describedby={touched.message && errors.message ? 'message-error' : undefined}
                  className={`editorial-field resize-y min-h-[112px] ${touched.message && errors.message ? 'editorial-field-error' : ''}`}
                />
                {touched.message && errors.message && (
                  <span id="message-error" role="alert" className="text-xs text-red-400 mt-1 block font-medium">
                    {errors.message}
                  </span>
                )}
              </div>

              <button type="submit" disabled={loading} className="btn-primary w-full justify-center">
                {!loading ? 'Send Message' : 'Sending Message...'}
              </button>

              <div aria-live="polite" aria-atomic="true">
                {success && (
                  <div
                    role="status"
                    className="p-3.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-medium"
                  >
                    Message sent. A confirmation email has been delivered to your inbox.
                  </div>
                )}

                {errorMessage && (
                  <div
                    role="alert"
                    className="p-3.5 rounded-lg bg-red-500/10 border border-red-500/30 text-red-300 text-xs font-medium"
                  >
                    {errorMessage}
                  </div>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
