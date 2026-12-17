'use client';

import { useEffect } from 'react';
import { siteConfig } from '@/data/site';

export function CursorGlow() {
  useEffect(() => {
    if (!siteConfig.effects.cursorGlow) return;
    if (typeof window === 'undefined') return;

    const noPointer = !window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (noPointer) return;

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let currentX = targetX;
    let currentY = targetY;
    let rafId: number;
    const root = document.documentElement;

    const onMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      root.style.setProperty('--mx', `${e.clientX}px`);
      root.style.setProperty('--my', `${e.clientY}px`);
    };

    const animate = () => {
      currentX += (targetX - currentX) * 0.07;
      currentY += (targetY - currentY) * 0.07;
      root.style.setProperty('--cx', `${currentX}px`);
      root.style.setProperty('--cy', `${currentY}px`);
      rafId = requestAnimationFrame(animate);
    };

    document.addEventListener('mousemove', onMove, { passive: true });
    rafId = requestAnimationFrame(animate);

    return () => {
      document.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  if (!siteConfig.effects.cursorGlow) return null;

  return (
    <>
      <div
        className="cursor-spotlight fixed inset-0 pointer-events-none"
        style={{ zIndex: 10 }}
        aria-hidden="true"
      />
      <div
        className="dot-grid-base fixed inset-0 pointer-events-none"
        style={{ zIndex: 1 }}
        aria-hidden="true"
      />
      <div
        className="dot-grid-cursor fixed inset-0 pointer-events-none"
        style={{ zIndex: 2 }}
        aria-hidden="true"
      />
    </>
  );
}
