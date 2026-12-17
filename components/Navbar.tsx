'use client';

import { useState, useEffect } from 'react';
import { Moon, Sun, Menu, X } from 'lucide-react';
import { useTheme } from '@/components/ThemeProvider';
import { siteConfig } from '@/data/site';

export default function Navbar() {
  const { theme, toggle } = useTheme();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('about');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: '-45% 0px -45% 0px' },
    );
    document.querySelectorAll('section[id]').forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'glass border-b' : ''
      }`}
      style={{
        background: scrolled ? 'color-mix(in srgb, var(--bg) 75%, transparent)' : 'transparent',
        borderColor: 'var(--border)',
      }}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 h-[60px] sm:px-6">
        {/* Logo */}
        <a
          href="#about"
          className="text-sm font-bold tracking-tight text-fg hover:text-accent transition-colors"
        >
          <span className="gradient-text font-black">{siteConfig.shortName}</span>
          <span className="text-muted"> · Portfolio</span>
        </a>

        {/* Desktop nav */}
        <ul className="hidden lg:flex items-center gap-1 text-sm">
          {siteConfig.nav.map((link) => {
            const id = link.href.replace('#', '');
            const isActive = activeSection === id;
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={`relative px-3 py-1.5 rounded-lg font-medium transition-colors ${
                    isActive ? 'text-fg' : 'text-muted hover:text-fg'
                  }`}
                >
                  {isActive && (
                    <span
                      className="absolute inset-0 rounded-lg"
                      style={{ background: 'var(--border)' }}
                    />
                  )}
                  <span className="relative">{link.label}</span>
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right controls */}
        <div className="flex items-center gap-2">
          <a
            href={siteConfig.cvUrl}
            download
            className="hidden sm:inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-opacity hover:opacity-80"
            style={{ background: 'var(--accent)', color: '#fff' }}
          >
            CV
          </a>

          <button
            onClick={toggle}
            aria-label="Toggle dark mode"
            className="rounded-lg p-2 text-muted hover:text-fg transition-colors cursor-pointer"
            style={{ background: 'transparent' }}
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            className="lg:hidden rounded-lg p-2 text-muted hover:text-fg transition-colors cursor-pointer"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      {open && (
        <div
          className="lg:hidden border-t"
          style={{
            background: 'color-mix(in srgb, var(--bg) 90%, transparent)',
            borderColor: 'var(--border)',
            backdropFilter: 'blur(16px)',
          }}
        >
          <ul className="flex flex-col px-4 py-3 gap-0.5">
            {siteConfig.nav.map((link) => {
              const id = link.href.replace('#', '');
              const isActive = activeSection === id;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className={`flex items-center rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                      isActive ? 'text-accent' : 'text-muted hover:text-fg'
                    }`}
                    style={{ background: isActive ? 'var(--border)' : 'transparent' }}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
            <li className="mt-2 pt-2" style={{ borderTop: '1px solid var(--border)' }}>
              <a
                href={siteConfig.cvUrl}
                download
                onClick={() => setOpen(false)}
                className="flex items-center rounded-lg px-3 py-2.5 text-sm font-semibold text-white"
                style={{ background: 'var(--accent)' }}
              >
                Download CV
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
