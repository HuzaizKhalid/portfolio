'use client';

import { useRef, useEffect, HTMLAttributes } from 'react';
import { siteConfig } from '@/data/site';

interface SpotlightCardProps extends HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  disabled?: boolean;
}

export function SpotlightCard({
  children,
  className = '',
  style,
  disabled,
  ...rest
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!siteConfig.effects.tilt || disabled) return;

    const noMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const noPointer = !window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (noMotion || noPointer) return;

    const el = ref.current!;
    const glow = glowRef.current!;

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      glow.style.opacity = '1';
      glow.style.background = `radial-gradient(300px circle at ${x}px ${y}px, rgba(129,140,248,0.12), transparent 70%)`;

      const tiltX = ((y / rect.height) - 0.5) * 10;
      const tiltY = ((x / rect.width) - 0.5) * -10;
      el.style.transition = 'none';
      el.style.transform = `perspective(900px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateZ(4px)`;
    };

    const onLeave = () => {
      glow.style.opacity = '0';
      el.style.transition = 'transform 0.4s ease, box-shadow 0.3s ease';
      el.style.transform = '';
    };

    el.addEventListener('mousemove', onMove);
    el.addEventListener('mouseleave', onLeave);

    return () => {
      el.removeEventListener('mousemove', onMove);
      el.removeEventListener('mouseleave', onLeave);
    };
  }, [disabled]);

  return (
    <div
      ref={ref}
      className={`relative ${className}`}
      style={{ willChange: 'transform', ...style }}
      {...rest}
    >
      {/* Spotlight glow — behind content */}
      <div
        ref={glowRef}
        className="absolute inset-0 pointer-events-none opacity-0"
        style={{ borderRadius: 'inherit', zIndex: 0, transition: 'opacity 0.3s ease' }}
        aria-hidden="true"
      />
      {/* Content — explicitly above glow */}
      <div className="relative h-full" style={{ zIndex: 2 }}>
        {children}
      </div>
    </div>
  );
}
