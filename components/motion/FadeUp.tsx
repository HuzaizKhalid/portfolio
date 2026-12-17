'use client';

import { motion, useInView, useReducedMotion } from 'framer-motion';
import { useRef } from 'react';

interface Props {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

export function FadeUp({ children, delay = 0, className }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-60px 0px' });
  const reduced = useReducedMotion();

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={reduced ? false : { opacity: 0, y: 28 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.55,
        delay,
        ease: [0.21, 0.47, 0.32, 0.98],
      }}
    >
      {children}
    </motion.div>
  );
}

/** Wraps a list of children with staggered FadeUp — pass className to each child wrapper */
export function StaggerFadeUp({
  children,
  stagger = 0.08,
  className,
}: {
  children: React.ReactNode[];
  stagger?: number;
  className?: string;
}) {
  return (
    <>
      {children.map((child, i) => (
        <FadeUp key={i} delay={i * stagger} className={className}>
          {child}
        </FadeUp>
      ))}
    </>
  );
}
