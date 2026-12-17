'use client';

import { useRef, useEffect } from 'react';
import Image from 'next/image';
import { Download, Mail, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import { GitHubIcon, LinkedInIcon } from '@/components/BrandIcons';
import { MagneticButton } from '@/components/effects/MagneticButton';
import { HeroParticles } from '@/components/effects/HeroParticles';
import { siteConfig } from '@/data/site';

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const photoParallaxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const noMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const noPointer = !window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (noMotion || noPointer) return;

    const hero = heroRef.current;
    const photoWrap = photoParallaxRef.current;
    if (!hero || !photoWrap) return;

    const onMove = (e: MouseEvent) => {
      const rect = hero.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      photoWrap.style.transform = `translate(${x * -14}px, ${y * -9}px)`;
    };

    const onLeave = () => {
      photoWrap.style.transition = 'transform 0.6s ease';
      photoWrap.style.transform = '';
      setTimeout(() => { photoWrap.style.transition = ''; }, 600);
    };

    hero.addEventListener('mousemove', onMove, { passive: true });
    hero.addEventListener('mouseleave', onLeave);
    return () => {
      hero.removeEventListener('mousemove', onMove);
      hero.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return (
    <section
      ref={heroRef}
      id="about"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* ── Background ─────────────────────────────────────────────────── */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        {/* Radial glows */}
        <div
          className="absolute -top-32 -left-32 w-[600px] h-[600px] rounded-full blur-3xl opacity-25"
          style={{ background: 'radial-gradient(circle, var(--accent) 0%, transparent 70%)' }}
        />
        <div
          className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full blur-3xl opacity-15"
          style={{ background: 'radial-gradient(circle, var(--accent-2) 0%, transparent 70%)' }}
        />
        {/* Canvas particles */}
        {siteConfig.effects.particles && <HeroParticles />}
      </div>

      <div className="relative mx-auto w-full max-w-6xl px-4 sm:px-6 pt-24 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-16 items-center">

          {/* ── Left column ──────────────────────────────────────────── */}
          <div className="lg:col-span-3 order-2 lg:order-1">
            {/* Open-to badge */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <span
                className="inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-sm font-medium border mb-6"
                style={{
                  borderColor: 'color-mix(in srgb, var(--accent) 35%, transparent)',
                  background: 'color-mix(in srgb, var(--accent) 8%, transparent)',
                  color: 'var(--accent)',
                }}
              >
                <span
                  className="w-2 h-2 rounded-full animate-pulse"
                  style={{ background: 'var(--accent)' }}
                />
                Open to PhD / MS opportunities · 2026
              </span>
            </motion.div>

            {/* Name — word reveal */}
            <motion.h1
              className="text-5xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[0.95] text-fg"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              {siteConfig.name.split(' ').slice(0, 2).join(' ')}
              <br />
              <span className="shimmer-text">
                {siteConfig.name.split(' ').slice(2).join(' ')}
              </span>
            </motion.h1>

            {/* Tagline */}
            <motion.p
              className="mt-5 text-lg sm:text-xl font-semibold text-muted"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.35 }}
            >
              {siteConfig.tagline}
            </motion.p>

            {/* About */}
            <motion.p
              className="mt-4 text-base sm:text-[17px] text-muted leading-relaxed max-w-xl"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.45 }}
            >
              {siteConfig.about}
            </motion.p>

            {/* CTA buttons */}
            <motion.div
              className="mt-8 flex flex-wrap gap-3"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.55 }}
            >
              <MagneticButton>
                <a
                  href={siteConfig.cvUrl}
                  download
                  className="magnetic-shine inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-85 shadow-lg"
                  style={{ background: 'var(--accent)', boxShadow: '0 4px 14px var(--accent-glow)' }}
                >
                  <Download size={15} />
                  Download CV
                </a>
              </MagneticButton>

              <MagneticButton>
                <a
                  href={siteConfig.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="magnetic-shine inline-flex items-center gap-2 rounded-xl border px-5 py-2.5 text-sm font-semibold text-fg hover:bg-surface transition-colors"
                  style={{ borderColor: 'var(--border-strong)' }}
                >
                  <GitHubIcon size={15} />
                  GitHub
                </a>
              </MagneticButton>

              <a
                href={siteConfig.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border px-5 py-2.5 text-sm font-semibold text-fg hover:bg-surface transition-colors"
                style={{ borderColor: 'var(--border-strong)' }}
              >
                <LinkedInIcon size={15} />
                LinkedIn
              </a>

              <a
                href={`mailto:${siteConfig.email}`}
                className="inline-flex items-center gap-2 rounded-xl border px-5 py-2.5 text-sm font-semibold text-fg hover:bg-surface transition-colors"
                style={{ borderColor: 'var(--border-strong)' }}
              >
                <Mail size={15} />
                Email
              </a>
            </motion.div>
          </div>

          {/* ── Right column — photo ──────────────────────────────────── */}
          <motion.div
            className="lg:col-span-2 order-1 lg:order-2 flex justify-center lg:justify-end"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            {/* Parallax wrapper — transforms updated via JS */}
            <div ref={photoParallaxRef} style={{ willChange: 'transform' }}>
              {/* Float animation wrapper */}
              <div className="photo-float relative">

                {/* Soft ambient glow behind photo */}
                <div
                  className="absolute inset-[-16px] rounded-[2.2rem] blur-2xl opacity-35"
                  style={{ background: 'linear-gradient(135deg, var(--accent), var(--accent-2))' }}
                  aria-hidden="true"
                />

                {/* Rotating gradient ring */}
                <div
                  className="ring-spin absolute inset-[-3px] rounded-[1.9rem]"
                  style={{
                    background: 'conic-gradient(from 0deg, var(--accent), var(--accent-2), #a78bfa, var(--accent-2), var(--accent))',
                    padding: '2px',
                  }}
                  aria-hidden="true"
                />
                {/* Ring inner mask (shows bg color so only the edge is visible) */}
                <div
                  className="absolute inset-[1px] rounded-[1.75rem]"
                  style={{ background: 'var(--bg)', zIndex: 1 }}
                  aria-hidden="true"
                />

                {/* Photo container */}
                <div
                  className="relative w-64 h-72 sm:w-72 sm:h-80 rounded-[1.75rem] overflow-hidden border"
                  style={{ borderColor: 'var(--border-strong)', zIndex: 2 }}
                >
                  <Image
                    src={siteConfig.profileImage}
                    alt={`${siteConfig.name} — profile photo`}
                    fill
                    className="object-cover object-top"
                    priority
                    sizes="(max-width: 640px) 256px, 288px"
                  />
                  {/* Fallback initials overlay — shown if image fails */}
                  <noscript>
                    <div
                      className="absolute inset-0 flex items-center justify-center text-5xl font-black text-white"
                      style={{ background: 'linear-gradient(135deg, var(--accent), var(--accent-2))' }}
                    >
                      {siteConfig.profileInitials}
                    </div>
                  </noscript>
                </div>

                {/* Floating location badge */}
                <div
                  className="absolute -bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold text-fg whitespace-nowrap shadow-md"
                  style={{
                    background: 'var(--bg-card)',
                    borderColor: 'var(--border-strong)',
                    zIndex: 3,
                  }}
                >
                  <MapPin size={11} style={{ color: 'var(--accent)' }} />
                  {siteConfig.location}
                </div>

              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
