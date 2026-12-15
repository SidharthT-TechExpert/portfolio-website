import { useState, type FormEvent } from 'react';
import { PROFILE, SOCIAL_LINKS } from '../data/portfolio';
import { sendContactMessage } from '../services/contactService';
import { MagneticButton, MagneticLink, ScrollReveal, SpotlightCard } from './ui/Effects';

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

function validateFields(values: { name: string; email: string; message: string }): FormErrors {
  const errors: FormErrors = {};
  if (values.name.trim().length < 2) {
    errors.name = 'Please enter your name (minimum 2 characters).';
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(values.email.trim())) {
    errors.email = 'Please provide a valid email address.';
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
    <section id="contact" className="py-20 sm:py-28 relative scroll-mt-24" aria-label="Contact Section">
      <div
        className="hidden sm:block absolute bottom-0 left-1/2 -translate-x-1/2 w-[36rem] h-64 rounded-full blur-3xl pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(99,102,241,0.08) 0%, transparent 70%)' }}
        aria-hidden="true"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <ScrollReveal className="text-center mb-12 sm:mb-16">
          <span className="badge-tag mb-4">06. GET IN TOUCH</span>
          <h2 className="font-heading text-3xl sm:text-5xl font-black text-white tracking-tight">
            Let&apos;s Build <span className="gradient-heading">Something Exceptional</span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto mt-4 text-sm sm:text-base leading-relaxed">
            Looking for a Full-Stack or Backend Developer? Download my resume or send a message directly to my inbox.
          </p>

          <div className="mt-6 flex flex-wrap justify-center items-center gap-3 max-w-full px-2">
            <MagneticButton
              type="button"
              onClick={handleCopyEmail}
              strength={10}
              aria-label={`Copy email address ${PROFILE.email}`}
              className="inline-flex items-center gap-2 sm:gap-2.5 px-3.5 sm:px-4 py-2 rounded-full text-xs font-mono font-medium transition-all bg-white/[0.04] border border-white/[0.09] hover:border-indigo-400/50 hover:bg-indigo-500/10 text-slate-300 hover:text-white group max-w-full"
            >
              <span className="text-indigo-400 flex-shrink-0" aria-hidden="true">
                ✉
              </span>
              <span className="truncate">{PROFILE.email}</span>
              <span className="px-2 py-0.5 rounded-full text-[9px] sm:text-[10px] font-bold bg-indigo-500/20 text-indigo-300 group-hover:bg-indigo-500/30 flex-shrink-0">
                {copied ? '✓ Copied!' : 'Copy'}
              </span>
            </MagneticButton>

            <MagneticLink
              href={PROFILE.resumeUrl}
              download={PROFILE.resumeFileName}
              strength={10}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-mono font-semibold transition-all bg-indigo-500/15 border border-indigo-400/35 hover:bg-indigo-500/25 text-indigo-200 hover:text-white"
            >
              <svg
                className="w-3.5 h-3.5 text-indigo-300"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                aria-hidden="true"
              >
                <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              <span>Download Resume (PDF)</span>
            </MagneticLink>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
          {/* Social Links & Details */}
          <ScrollReveal delay={80} className="lg:col-span-5 space-y-4">
            <SpotlightCard className="glass-card p-5 sm:p-8 space-y-5 h-full">
              <div>
                <h3 className="font-heading text-lg sm:text-xl font-bold text-white mb-1">Connect &amp; Socials</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Reach out directly across any platform below or send a message straight to my inbox.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 pt-1">
                {SOCIAL_LINKS.map((s) => (
                  <a
                    key={s.name}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3 rounded-xl transition-all group hover:border-indigo-400/40 bg-white/[0.03] border border-white/[0.07]"
                  >
                    <div
                      className="w-8 sm:w-9 h-8 sm:h-9 rounded-xl flex items-center justify-center font-mono text-xs font-black text-white flex-shrink-0 transition-all group-hover:scale-105"
                      style={{
                        background: 'linear-gradient(135deg, rgba(99,102,241,0.25), rgba(168,85,247,0.25))',
                        border: '1px solid rgba(99,102,241,0.2)',
                      }}
                      aria-hidden="true"
                    >
                      {s.name.substring(0, 2).toUpperCase()}
                    </div>
                    <div className="overflow-hidden min-w-0">
                      <div className="text-xs font-bold text-slate-200 group-hover:text-indigo-300 transition-colors font-heading truncate">
                        {s.name}
                      </div>
                      <div className="text-[10px] sm:text-[11px] text-slate-500 font-mono truncate">{s.username}</div>
                    </div>
                    <svg
                      className="w-3.5 h-3.5 text-slate-600 group-hover:text-indigo-400 ml-auto flex-shrink-0 transition-all"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth="2"
                      aria-hidden="true"
                    >
                      <path d="M7 17L17 7M7 7h10v10" />
                    </svg>
                  </a>
                ))}
              </div>

              <div className="pt-4 border-t border-white/[0.06] space-y-3">
                <div className="flex items-center gap-3 text-xs text-slate-400">
                  <div className="icon-box icon-box-indigo" aria-hidden="true">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                      <path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <span>
                    Typical Response Time: <strong className="text-slate-200 font-semibold">&lt; 24 hours</strong>
                  </span>
                </div>
                <div className="flex items-center gap-3 text-xs text-slate-400">
                  <div className="icon-box icon-box-emerald" aria-hidden="true">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                      <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <span>
                    Location: <strong className="text-slate-200 font-semibold">{PROFILE.location}</strong> &mdash; {PROFILE.availability}
                  </span>
                </div>
              </div>
            </SpotlightCard>
          </ScrollReveal>

          {/* Direct Contact Form */}
          <ScrollReveal delay={120} className="lg:col-span-7">
            <SpotlightCard className="glass-card p-5 sm:p-8">
              <form onSubmit={handleSubmit} noValidate className="space-y-4 sm:space-y-5 relative z-10">
                <div>
                  <h3 className="font-heading text-lg sm:text-xl font-bold text-white">Send Direct Message</h3>
                  <p className="text-xs text-slate-400 mt-0.5 font-mono">
                    Delivered directly to {PROFILE.email} with automatic confirmation reply.
                  </p>
                </div>

                {/* Name */}
                <div className={`input-group ${touched.name && errors.name ? 'input-error' : ''}`}>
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
                    placeholder="Your Name"
                    autoComplete="name"
                    aria-invalid={Boolean(touched.name && errors.name)}
                    aria-describedby={touched.name && errors.name ? 'name-error' : undefined}
                  />
                  <label htmlFor="name">
                    Your Name <span className="text-indigo-400">*</span>
                  </label>
                  {touched.name && errors.name && (
                    <span id="name-error" role="alert" className="text-xs text-red-400 mt-1.5 block font-mono pl-1">
                      {errors.name}
                    </span>
                  )}
                </div>

                {/* Email */}
                <div className={`input-group ${touched.email && errors.email ? 'input-error' : ''}`}>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    maxLength={254}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onBlur={() => setTouched((prev) => ({ ...prev, email: true }))}
                    placeholder="Email Address"
                    autoComplete="email"
                    aria-invalid={Boolean(touched.email && errors.email)}
                    aria-describedby={touched.email && errors.email ? 'email-error' : undefined}
                  />
                  <label htmlFor="email">
                    Email Address <span className="text-indigo-400">*</span>
                  </label>
                  {touched.email && errors.email && (
                    <span id="email-error" role="alert" className="text-xs text-red-400 mt-1.5 block font-mono pl-1">
                      {errors.email}
                    </span>
                  )}
                </div>

                {/* Message */}
                <div className={`input-group textarea-group ${touched.message && errors.message ? 'input-error' : ''}`}>
                  <textarea
                    id="message"
                    name="message"
                    required
                    minLength={10}
                    maxLength={5000}
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    onBlur={() => setTouched((prev) => ({ ...prev, message: true }))}
                    placeholder="Message"
                    aria-invalid={Boolean(touched.message && errors.message)}
                    aria-describedby={touched.message && errors.message ? 'message-error' : undefined}
                  />
                  <label htmlFor="message">
                    Message <span className="text-indigo-400">*</span>
                  </label>
                  {touched.message && errors.message && (
                    <span id="message-error" role="alert" className="text-xs text-red-400 mt-1.5 block font-mono pl-1">
                      {errors.message}
                    </span>
                  )}
                </div>

                {/* Submit Button */}
                <MagneticButton
                  type="submit"
                  strength={10}
                  disabled={loading}
                  className="btn-primary w-full py-3.5 text-sm font-bold tracking-wide"
                >
                  {!loading ? (
                    <span className="flex items-center justify-center gap-2 relative z-10">
                      Send Message
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="2"
                        aria-hidden="true"
                      >
                        <path d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                      </svg>
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-2 justify-center relative z-10">
                      <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <circle
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="3"
                          strokeDasharray="60"
                          strokeDashoffset="60"
                          strokeLinecap="round"
                        />
                      </svg>
                      Sending Message...
                    </span>
                  )}
                </MagneticButton>

                {/* Live Region for Accessible Submission Feedback */}
                <div aria-live="polite" aria-atomic="true">
                  {success && (
                    <div
                      role="status"
                      className="p-4 rounded-xl flex items-center gap-3 bg-emerald-500/10 border border-emerald-500/25 text-emerald-400"
                    >
                      <svg
                        className="w-5 h-5 flex-shrink-0"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="2"
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                      <span className="text-xs font-medium">
                        Message received! I&apos;ve sent a confirmation to your inbox and will reply within 24 hours.
                      </span>
                    </div>
                  )}

                  {errorMessage && (
                    <div
                      role="alert"
                      className="p-4 rounded-xl flex items-center gap-3 bg-red-500/10 border border-red-500/25 text-red-400"
                    >
                      <svg
                        className="w-5 h-5 flex-shrink-0"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="2"
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                      <span className="text-xs font-medium">{errorMessage}</span>
                    </div>
                  )}
                </div>
              </form>
            </SpotlightCard>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
