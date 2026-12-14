import { ScrollReveal, SpotlightCard } from './ui/Effects';

export function Integrations() {
  return (
    <section className="py-16 sm:py-20 relative" aria-label="Core Integrations">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Razorpay Card */}
          <ScrollReveal delay={0}>
            <SpotlightCard className="glass-card card-accent-blue p-5 sm:p-8 flex flex-col justify-between h-full">
              <div>
                <div className="flex items-center justify-between mb-4 sm:mb-5">
                  <span
                    className="badge-tag"
                    style={{
                      background: 'rgba(99,102,241,0.1)',
                      borderColor: 'rgba(99,102,241,0.25)',
                      color: '#a5b4fc',
                    }}
                  >
                    PAYMENT INTEGRATION 💳
                  </span>
                  <span className="text-[11px] sm:text-xs font-mono text-slate-400">Secure Gateway</span>
                </div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="icon-box icon-box-indigo">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                      <rect x="2" y="5" width="20" height="14" rx="2" />
                      <path d="M2 10h20M6 15h4" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-heading text-lg sm:text-xl font-black text-white">Razorpay</h3>
                    <span className="text-[11px] sm:text-xs font-mono px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
                      Signatures &amp; Refunds
                    </span>
                  </div>
                </div>
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-5 sm:mb-6">
                  Experienced in engineering <strong className="text-slate-100 font-semibold">Razorpay payment pipelines</strong> with cryptographic signature verification, proportional coupon refunds, and Redis-backed concurrent stock reservations.
                </p>
                <div className="space-y-2 sm:space-y-2.5 mb-6">
                  <div className="flex items-center gap-2 sm:gap-2.5 text-xs text-slate-300 font-mono">
                    <span className="text-indigo-400 font-bold">✦</span>
                    <span>HMAC Signature Verification &amp; Order Lifecycle</span>
                  </div>
                  <div className="flex items-center gap-2 sm:gap-2.5 text-xs text-slate-300 font-mono">
                    <span className="text-indigo-400 font-bold">✦</span>
                    <span>Proportional Coupon-Refund &amp; Wallet Credit Math</span>
                  </div>
                  <div className="flex items-center gap-2 sm:gap-2.5 text-xs text-slate-300 font-mono">
                    <span className="text-indigo-400 font-bold">✦</span>
                    <span>15-Minute Redis TTL Stock Reservation Guards</span>
                  </div>
                </div>
              </div>

              <div className="p-3.5 sm:p-4 rounded-xl font-mono text-xs flex flex-wrap sm:flex-nowrap items-center justify-between gap-2 bg-white/[0.03] border border-white/[0.07]">
                <div className="text-center flex-1 min-w-[70px]">
                  <div className="text-indigo-300 font-bold text-[11px] sm:text-xs">Client Checkout</div>
                  <div className="text-slate-500 text-[9px] sm:text-[10px]">Razorpay SDK</div>
                </div>
                <span className="text-slate-500 text-sm sm:text-base">&rarr;</span>
                <div className="text-center flex-1 min-w-[70px]">
                  <div className="text-purple-300 font-bold text-[11px] sm:text-xs">Verify Signature</div>
                  <div className="text-slate-500 text-[9px] sm:text-[10px]">Node / NestJS</div>
                </div>
                <span className="text-slate-500 text-sm sm:text-base">&rarr;</span>
                <div className="text-center flex-1 min-w-[70px]">
                  <div className="text-emerald-300 font-bold text-[11px] sm:text-xs">ACID Settled</div>
                  <div className="text-slate-500 text-[9px] sm:text-[10px]">DB &amp; Wallet</div>
                </div>
              </div>
            </SpotlightCard>
          </ScrollReveal>

          {/* Messaging & Email Card */}
          <ScrollReveal delay={100}>
            <SpotlightCard className="glass-card card-accent-purple p-5 sm:p-8 flex flex-col justify-between h-full">
              <div>
                <div className="flex items-center justify-between mb-4 sm:mb-5">
                  <span
                    className="badge-tag"
                    style={{
                      background: 'rgba(168,85,247,0.1)',
                      borderColor: 'rgba(168,85,247,0.25)',
                      color: '#c084fc',
                    }}
                  >
                    AUTOMATION &amp; EMAIL 📧
                  </span>
                  <span className="text-[11px] sm:text-xs font-mono text-slate-400">SMTP &amp; WhatsApp</span>
                </div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="icon-box icon-box-purple">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                      <polyline points="22,6 12,13 2,6" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-heading text-lg sm:text-xl font-black text-white">
                      Nodemailer &amp; WhatsApp API
                    </h3>
                    <span className="text-[11px] sm:text-xs font-mono px-2 py-0.5 rounded bg-purple-500/10 text-purple-300 border border-purple-500/20">
                      Serverless &amp; Twilio Workflows
                    </span>
                  </div>
                </div>
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-5 sm:mb-6">
                  Built automated communication pipelines using{' '}
                  <strong className="text-slate-100 font-semibold">Nodemailer SMTP</strong> (including this portfolio&apos;s Vercel Serverless contact flow) alongside{' '}
                  <strong className="text-slate-100 font-semibold">Twilio &amp; WhatsApp API</strong> reminders.
                </p>
                <div className="space-y-2 sm:space-y-2.5 mb-6">
                  <div className="flex items-center gap-2 sm:gap-2.5 text-xs text-slate-300 font-mono">
                    <span className="text-purple-400 font-bold">✦</span>
                    <span>Vercel Serverless Contact API with Gmail App-Password SMTP</span>
                  </div>
                  <div className="flex items-center gap-2 sm:gap-2.5 text-xs text-slate-300 font-mono">
                    <span className="text-purple-400 font-bold">✦</span>
                    <span>WhatsApp Daily Prompts &amp; Automated Follow-Ups</span>
                  </div>
                  <div className="flex items-center gap-2 sm:gap-2.5 text-xs text-slate-300 font-mono">
                    <span className="text-purple-400 font-bold">✦</span>
                    <span>Sanitized HTML Templates &amp; Instant Sender Confirmations</span>
                  </div>
                </div>
              </div>

              <div className="p-3.5 sm:p-4 rounded-xl font-mono text-xs flex flex-wrap sm:flex-nowrap items-center justify-between gap-1 sm:gap-2 bg-white/[0.03] border border-white/[0.07]">
                <div className="text-center flex-1 min-w-[60px]">
                  <div className="text-purple-300 font-bold text-[10px] sm:text-xs">React UI</div>
                  <div className="text-slate-500 text-[9px] sm:text-[10px]">Validated Form</div>
                </div>
                <span className="text-slate-500 text-xs sm:text-sm">&rarr;</span>
                <div className="text-center flex-1 min-w-[60px]">
                  <div className="text-indigo-300 font-bold text-[10px] sm:text-xs">/api/contact</div>
                  <div className="text-slate-500 text-[9px] sm:text-[10px]">Serverless</div>
                </div>
                <span className="text-slate-500 text-xs sm:text-sm">&rarr;</span>
                <div className="text-center flex-1 min-w-[60px]">
                  <div className="text-sky-300 font-bold text-[10px] sm:text-xs">Nodemailer</div>
                  <div className="text-slate-500 text-[9px] sm:text-[10px]">Gmail SMTP</div>
                </div>
                <span className="text-slate-500 text-xs sm:text-sm">&rarr;</span>
                <div className="text-center flex-1 min-w-[60px]">
                  <div className="text-emerald-300 font-bold text-[10px] sm:text-xs">Delivered</div>
                  <div className="text-slate-500 text-[9px] sm:text-[10px]">✓ Inbox + Reply</div>
                </div>
              </div>
            </SpotlightCard>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
