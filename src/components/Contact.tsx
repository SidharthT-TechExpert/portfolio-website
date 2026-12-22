import { useEffect, useRef, useState, type FormEvent } from 'react';
import { PROFILE, SOCIAL_LINKS } from '../data/portfolio';
import { sendContactMessage } from '../services/contactService';

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

function validateFields(values: {
  name: string;
  email: string;
  subject: string;
  message: string;
}): FormErrors {
  const errors: FormErrors = {};
  if (values.name.trim().length < 2) {
    errors.name = 'Please enter your name (minimum 2 characters).';
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (values.subject.trim().length > 120) {
    errors.subject = 'Subject must be 120 characters or fewer.';
  }
  if (values.message.trim().length < 10) {
    errors.message = 'Please enter a message (minimum 10 characters).';
  }
  return errors;
}

export function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState('');
  const formLoadedAtRef = useRef<number>(Date.now());
  const [cooldownSeconds, setCooldownSeconds] = useState(0);
  const [touched, setTouched] = useState<{ name: boolean; email: boolean; message: boolean }>({
    name: false,
    email: false,
    message: false,
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [copied, setCopied] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const errors = validateFields({ name, email, subject, message });

  useEffect(() => {
    if (cooldownSeconds <= 0) return;
    const timer = window.setInterval(() => {
      setCooldownSeconds((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [cooldownSeconds]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (loading || cooldownSeconds > 0) return;

    setTouched({ name: true, email: true, message: true });

    const currentErrors = validateFields({ name, email, subject, message });
    if (Object.keys(currentErrors).length > 0) {
      const firstInvalidField = (['name', 'email', 'subject', 'message'] as const).find(
        (k) => currentErrors[k]
      );
      if (firstInvalidField) {
        document.getElementById(`contact-${firstInvalidField}`)?.focus();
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
        subject: subject.trim() || undefined,
        message: message.trim(),
        website: website.trim() || undefined,
        formLoadedAt: formLoadedAtRef.current,
      });
      setSuccess(true);
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
      setWebsite('');
      setTouched({ name: false, email: false, message: false });
      setCooldownSeconds(15);
      formLoadedAtRef.current = Date.now();
      window.setTimeout(() => setSuccess(false), 6000);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Message could not be sent. Please try again.';
      setErrorMessage(msg);
      window.setTimeout(() => setErrorMessage(null), 6000);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden max-w-[1440px] 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12 py-14 sm:py-20 lg:py-24 xl:py-28 border-t border-outline-variant scroll-mt-16"
      aria-label="Contact Final Destination"
    >
      {/* Subtle Midnight Sunset Atmosphere */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(ellipse 55% 45% at 12% 25%, rgba(182, 109, 82, 0.11), rgba(215, 160, 119, 0.03) 45%, transparent 72%)',
        }}
        aria-hidden="true"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        {/* Left Column: Contact Introduction, Direct Actions & Socials */}
        <div data-reveal className="lg:col-span-5 flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md uppercase tracking-widest text-primary">
              04 / FINAL DESTINATION
            </span>
            <h2 className="font-display text-[clamp(2.4rem,5vw,4.75rem)] leading-[0.98] text-on-surface text-balance">
              Let&rsquo;s build something that matters.
            </h2>
            <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty pt-gutter-xs">
              Have a project, opportunity or interesting idea? I&rsquo;d love to hear about it.
            </p>
          </div>

          <dl className="divide-y divide-outline-variant border-y border-outline-variant">
            <div className="py-gutter-md flex flex-col gap-gutter-sm">
              <div className="flex items-center justify-between gap-gutter-md">
                <dt className="font-label text-label-md uppercase tracking-widest text-on-surface-variant">
                  EMAIL
                </dt>
                <dd>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="font-body text-body-md text-on-surface hover:text-primary transition-colors duration-state-change ease-state-change"
                  >
                    {PROFILE.email}
                  </a>
                </dd>
              </div>
              <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-live="polite"
                  className="inline-flex items-center gap-gutter-xs min-h-[44px] border border-outline-variant bg-surface-container px-gutter-md py-gutter-xs rounded-none font-label text-label-sm uppercase tracking-widest text-on-surface hover:border-primary hover:text-primary transition-colors duration-state-change ease-state-change cursor-pointer"
                >
                  <span>{copied ? 'COPIED ✓' : 'COPY EMAIL'}</span>
                </button>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-gutter-xs min-h-[44px] border-b border-primary/60 pb-gutter-xs font-label text-label-sm uppercase tracking-widest text-primary hover:border-on-surface hover:text-on-surface transition-colors duration-state-change ease-state-change"
                >
                  <span>EMAIL ME &#8599;</span>
                </a>
              </div>
            </div>
          </dl>

          <div className="flex flex-col gap-gutter-md">
            <div>
              <a
                href={PROFILE.resumeUrl}
                download={PROFILE.resumeFileName}
                className="inline-flex items-center gap-gutter-xs border-b border-on-surface/40 pb-gutter-xs font-label text-label-md uppercase tracking-widest text-on-surface hover:border-primary hover:text-primary transition-colors duration-state-change ease-state-change"
              >
                <span>DOWNLOAD RESUME &#8599;</span>
              </a>
            </div>

            <nav aria-label="Social profiles">
              <ul className="flex flex-wrap items-center gap-x-gutter-lg gap-y-gutter-sm">
                {SOCIAL_LINKS.map((s) => (
                  <li key={s.name}>
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${PROFILE.name} on ${s.name} (opens in new tab)`}
                      className="inline-flex items-center gap-1 py-1 font-label text-label-sm uppercase tracking-widest text-on-surface-variant hover:text-primary transition-colors duration-state-change ease-state-change"
                    >
                      <span>{s.name.toUpperCase()} &#8599;</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>

        {/* Right Column: Interactive Contact Form */}
        <div data-reveal data-reveal-delay="1" className="lg:col-span-7">
          <div className="bg-surface-container border border-outline-variant p-gutter-md sm:p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-md sm:gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs border-b border-outline-variant pb-gutter-md">
              <span className="font-label text-label-md uppercase tracking-widest text-primary">
                SEND A MESSAGE
              </span>
              <p className="font-body text-body-md text-on-surface-variant">
                Tell me what you&rsquo;re working on.
              </p>
            </div>

            <form id="contact-form" onSubmit={handleSubmit} noValidate className="flex flex-col gap-gutter-md">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <div className="flex flex-col gap-gutter-xs">
                  <label
                    htmlFor="contact-name"
                    className="font-label text-label-sm uppercase tracking-widest text-on-surface"
                  >
                    NAME <span className="text-primary" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    minLength={2}
                    maxLength={100}
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    onBlur={() => setTouched((prev) => ({ ...prev, name: true }))}
                    placeholder="Your name"
                    aria-invalid={Boolean(touched.name && errors.name)}
                    aria-describedby={touched.name && errors.name ? 'contact-name-error' : undefined}
                    className={`w-full min-h-[44px] bg-surface border px-gutter-md py-gutter-sm text-body-md font-body text-on-surface placeholder:text-outline focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/40 transition-colors duration-state-change ease-state-change rounded-none ${
                      touched.name && errors.name ? 'border-primary' : 'border-outline-variant'
                    }`}
                  />
                  {touched.name && errors.name && (
                    <p id="contact-name-error" className="font-body text-body-sm text-primary" role="alert">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-gutter-xs">
                  <label
                    htmlFor="contact-email"
                    className="font-label text-label-sm uppercase tracking-widest text-on-surface"
                  >
                    EMAIL <span className="text-primary" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    maxLength={254}
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onBlur={() => setTouched((prev) => ({ ...prev, email: true }))}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(touched.email && errors.email)}
                    aria-describedby={touched.email && errors.email ? 'contact-email-error' : undefined}
                    className={`w-full min-h-[44px] bg-surface border px-gutter-md py-gutter-sm text-body-md font-body text-on-surface placeholder:text-outline focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/40 transition-colors duration-state-change ease-state-change rounded-none ${
                      touched.email && errors.email ? 'border-primary' : 'border-outline-variant'
                    }`}
                  />
                  {touched.email && errors.email && (
                    <p id="contact-email-error" className="font-body text-body-sm text-primary" role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="sr-only" aria-hidden="true">
                <label htmlFor="contact-website">Leave this field empty</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <label
                  htmlFor="contact-subject"
                  className="font-label text-label-sm uppercase tracking-widest text-on-surface-variant"
                >
                  SUBJECT <span>(OPTIONAL)</span>
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  maxLength={120}
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="What is this about?"
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                  className="w-full min-h-[44px] bg-surface border border-outline-variant px-gutter-md py-gutter-sm text-body-md font-body text-on-surface placeholder:text-outline focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/40 transition-colors duration-state-change ease-state-change rounded-none"
                />
                {errors.subject && (
                  <p id="contact-subject-error" className="font-body text-body-sm text-primary" role="alert">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <label
                  htmlFor="contact-message"
                  className="font-label text-label-sm uppercase tracking-widest text-on-surface"
                >
                  MESSAGE <span className="text-primary" aria-hidden="true">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  minLength={10}
                  maxLength={5000}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onBlur={() => setTouched((prev) => ({ ...prev, message: true }))}
                  placeholder="Tell me about your project, opportunity or idea."
                  aria-invalid={Boolean(touched.message && errors.message)}
                  aria-describedby={touched.message && errors.message ? 'contact-message-error' : undefined}
                  className={`w-full bg-surface border px-gutter-md py-gutter-sm text-body-md font-body text-on-surface placeholder:text-outline focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/40 transition-colors duration-state-change ease-state-change rounded-none resize-y ${
                    touched.message && errors.message ? 'border-primary' : 'border-outline-variant'
                  }`}
                />
                {touched.message && errors.message && (
                  <p id="contact-message-error" className="font-body text-body-sm text-primary" role="alert">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md pt-gutter-xs">
                <button
                  type="submit"
                  disabled={loading || cooldownSeconds > 0}
                  className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-gutter-sm bg-primary text-on-primary px-gutter-xl py-gutter-md rounded-none font-label text-label-lg uppercase tracking-widest transition-colors duration-state-change ease-state-change hover:bg-on-surface disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
                >
                  <span>
                    {loading
                      ? 'SENDING MESSAGE...'
                      : cooldownSeconds > 0
                        ? `WAIT ${cooldownSeconds}S`
                        : 'SEND MESSAGE →'}
                  </span>
                </button>
              </div>

              {(success || errorMessage) && (
                <div
                  className={`border border-primary bg-surface px-gutter-md py-gutter-sm font-label text-label-sm uppercase tracking-widest ${
                    success ? 'text-on-surface' : 'text-primary'
                  }`}
                  role="status"
                  aria-live="polite"
                >
                  {success
                    ? 'MESSAGE SENT SUCCESSFULLY.'
                    : errorMessage?.toUpperCase()}
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
