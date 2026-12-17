'use client';

import { useRef, useEffect } from 'react';
import { siteConfig } from '@/data/site';

interface Props {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}

export function MagneticButton({ children, className = '', strength = 0.3 }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!siteConfig.effects.magnetic) return;

    const noMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const noPointer = !window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (noMotion || noPointer) return;

    const el = ref.current!;
    const RANGE = 80;

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < RANGE) {
        const factor = (1 - dist / RANGE) * strength;
        el.style.transform = `translate(${dx * factor}px, ${dy * factor}px)`;
      } else {
        el.style.transform = '';
      }
    };

    const onLeave = () => {
      el.style.transition = 'transform 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
      el.style.transform = '';
      setTimeout(() => { el.style.transition = ''; }, 400);
    };

    document.addEventListener('mousemove', onMove, { passive: true });
    el.addEventListener('mouseleave', onLeave);

    return () => {
      document.removeEventListener('mousemove', onMove);
      el.removeEventListener('mouseleave', onLeave);
    };
  }, [strength]);

  return (
    <div ref={ref} className={`inline-flex ${className}`} style={{ willChange: 'transform' }}>
      {children}
    </div>
  );
}
