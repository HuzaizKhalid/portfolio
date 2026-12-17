'use client';

import { ArrowUp } from 'lucide-react';
import { siteConfig } from '@/data/site';

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer
      className="border-t py-8 px-4 sm:px-6"
      style={{ borderColor: 'var(--border)' }}
    >
      <div className="mx-auto max-w-6xl flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-muted">
          © 2026{' '}
          <span className="font-semibold text-fg">{siteConfig.name}</span>
          <span className="hidden sm:inline"> · {siteConfig.location}</span>
        </p>

        <button
          onClick={scrollToTop}
          aria-label="Back to top"
          className="inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-medium text-muted hover:text-fg transition-colors cursor-pointer"
          style={{ borderColor: 'var(--border)' }}
        >
          <ArrowUp size={12} />
          Back to top
        </button>
      </div>
    </footer>
  );
}
