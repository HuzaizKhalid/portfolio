'use client';

import { useState } from 'react';
import { Mail, MapPin, Copy, Check, MessageSquare } from 'lucide-react';
import { siteConfig } from '@/data/site';
import { FadeUp } from '@/components/motion/FadeUp';
import { GitHubIcon, LinkedInIcon } from '@/components/BrandIcons';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [toast, setToast] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      setToast(true);
      setTimeout(() => setCopied(false), 2500);
      setTimeout(() => setToast(false), 2800);
    } catch {}
  };

  return (
    <section id="contact" className="py-24 px-4 sm:px-6 relative overflow-hidden">
      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 70% 60% at 50% 100%, color-mix(in srgb, var(--accent) 10%, transparent), transparent)',
        }}
        aria-hidden="true"
      />

      {/* Toast notification */}
      <div
        className="fixed bottom-6 right-6 z-50 transition-all duration-300"
        style={{
          opacity: toast ? 1 : 0,
          transform: toast ? 'translateY(0)' : 'translateY(12px)',
          pointerEvents: 'none',
        }}
        role="status"
        aria-live="polite"
      >
        <div
          className="flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-white shadow-lg"
          style={{ background: 'var(--accent)' }}
        >
          <Check size={14} />
          Email copied to clipboard!
        </div>
      </div>

      <div className="relative mx-auto max-w-6xl">
        {/* Large CTA heading */}
        <FadeUp>
          <div className="text-center mb-14">
            <p
              className="text-xs font-bold uppercase tracking-[0.18em] mb-4"
              style={{ color: 'var(--accent)' }}
            >
              Contact
            </p>
            <h2 className="text-4xl sm:text-5xl font-black tracking-tight text-fg">
              Open to{' '}
              <span className="gradient-text">Research Collaboration</span>
            </h2>
            <p className="mt-4 text-lg text-muted max-w-xl mx-auto">
              Whether you&apos;re a research lab, PhD supervisor, or company working on data
              systems — I&apos;d love to connect.
            </p>
          </div>
        </FadeUp>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Contact info */}
          <FadeUp delay={0.1}>
            <div
              className="rounded-2xl border p-6 sm:p-7 space-y-5"
              style={{
                background: 'var(--bg-card)',
                borderColor: 'var(--border)',
                boxShadow: 'var(--shadow-md)',
              }}
            >
              <h3 className="text-base font-bold text-fg">Get in Touch</h3>

              {/* Email */}
              <div className="flex items-start gap-3">
                <span
                  className="shrink-0 flex items-center justify-center w-9 h-9 rounded-xl"
                  style={{ background: 'color-mix(in srgb, var(--accent) 10%, transparent)' }}
                  aria-hidden="true"
                >
                  <Mail size={15} style={{ color: 'var(--accent)' }} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-bold uppercase tracking-widest mb-1.5" style={{ color: 'var(--fg-subtle)' }}>
                    Email
                  </p>
                  <div className="flex flex-wrap items-center gap-2">
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="text-[15px] font-medium hover:underline break-all"
                      style={{ color: 'var(--accent)' }}
                    >
                      {siteConfig.email}
                    </a>
                    <button
                      onClick={copyEmail}
                      aria-label="Copy email address"
                      className="inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-semibold text-muted hover:text-fg transition-colors cursor-pointer"
                      style={{ borderColor: 'var(--border)' }}
                    >
                      {copied ? <><Check size={11} /> Copied</> : <><Copy size={11} /> Copy</>}
                    </button>
                  </div>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-start gap-3">
                <span
                  className="shrink-0 flex items-center justify-center w-9 h-9 rounded-xl"
                  style={{ background: 'color-mix(in srgb, var(--accent) 10%, transparent)' }}
                  aria-hidden="true"
                >
                  <MapPin size={15} style={{ color: 'var(--accent)' }} />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest mb-1.5" style={{ color: 'var(--fg-subtle)' }}>Location</p>
                  <p className="text-[15px] text-fg">{siteConfig.location}</p>
                </div>
              </div>

              {/* WeChat */}
              <div className="flex items-start gap-3">
                <span
                  className="shrink-0 flex items-center justify-center w-9 h-9 rounded-xl"
                  style={{ background: 'color-mix(in srgb, var(--accent-2) 10%, transparent)' }}
                  aria-hidden="true"
                >
                  <MessageSquare size={15} style={{ color: 'var(--accent-2)' }} />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest mb-1.5" style={{ color: 'var(--fg-subtle)' }}>WeChat</p>
                  <p className="text-[15px] font-mono text-fg">{siteConfig.wechat}</p>
                </div>
              </div>

              {/* Social links */}
              <div className="pt-4 flex gap-3" style={{ borderTop: '1px solid var(--border)' }}>
                <a
                  href={siteConfig.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-sm font-semibold text-muted hover:text-fg transition-colors"
                  style={{ borderColor: 'var(--border)' }}
                >
                  <GitHubIcon size={14} />
                  GitHub
                </a>
                <a
                  href={siteConfig.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-sm font-semibold text-muted hover:text-fg transition-colors"
                  style={{ borderColor: 'var(--border)' }}
                >
                  <LinkedInIcon size={14} />
                  LinkedIn
                </a>
              </div>
            </div>
          </FadeUp>

          {/* Academic References */}
          <FadeUp delay={0.18}>
            <div
              className="rounded-2xl border p-6 sm:p-7"
              style={{
                background: 'var(--bg-card)',
                borderColor: 'var(--border)',
                boxShadow: 'var(--shadow-md)',
              }}
            >
              <h3 className="text-base font-bold text-fg mb-5">Academic References</h3>
              <div className="space-y-4">
                {siteConfig.references.map((ref) => (
                  <div
                    key={ref.name}
                    className="rounded-xl p-4 border"
                    style={{ background: 'var(--bg-surface)', borderColor: 'var(--border)' }}
                  >
                    <p className="font-semibold text-[15px] text-fg">{ref.name}</p>
                    <p className="text-sm text-muted mt-0.5 leading-snug">{ref.title}</p>
                    <span
                      className="mt-2 inline-block text-xs font-bold px-2 py-0.5 rounded-full"
                      style={{
                        background: 'color-mix(in srgb, var(--accent) 10%, transparent)',
                        color: 'var(--accent)',
                      }}
                    >
                      {ref.role}
                    </span>
                    <a
                      href={`mailto:${ref.email}`}
                      className="mt-2 flex items-center gap-1.5 text-sm text-muted hover:text-accent transition-colors"
                    >
                      <Mail size={12} />
                      {ref.email}
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
