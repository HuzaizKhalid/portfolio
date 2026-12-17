'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { ExternalLink, X, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { GitHubIcon } from '@/components/BrandIcons';
import { SpotlightCard } from '@/components/effects/SpotlightCard';
import { siteConfig, type Project } from '@/data/site';
import SectionHeader from '@/components/SectionHeader';
import { FadeUp } from '@/components/motion/FadeUp';

/** Mini decorative SVG bar chart for PostgreSQL card */
function PostgresChart() {
  const bars = [1, 711, 42, 320, 85, 220];
  const max = Math.max(...bars);
  return (
    <svg viewBox="0 0 120 48" className="w-24 h-10" aria-hidden="true">
      {bars.map((v, i) => {
        const h = Math.max(2, (v / max) * 44);
        return (
          <rect
            key={i}
            x={i * 20 + 2}
            y={48 - h}
            width={14}
            height={h}
            rx={3}
            fill={i === 1 ? '#818cf8' : 'rgba(255,255,255,0.18)'}
          />
        );
      })}
    </svg>
  );
}

/** Mini decorative scatter for Vector Search card */
function VectorChart() {
  const pts = [[10, 36], [25, 20], [45, 14], [70, 10], [90, 8], [20, 30], [55, 18], [80, 12]];
  return (
    <svg viewBox="0 0 100 48" className="w-24 h-10" aria-hidden="true">
      <polyline
        points={pts.map((p) => p.join(',')).join(' ')}
        fill="none"
        stroke="rgba(34,211,238,0.6)"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {pts.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={2.5} fill="#22d3ee" opacity={0.8} />
      ))}
    </svg>
  );
}

/** Mini node-graph for Thesis card */
function ThesisGraph() {
  return (
    <svg viewBox="0 0 110 48" className="w-24 h-10" aria-hidden="true">
      {[[10, 24], [55, 10], [55, 38], [100, 24]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={6} fill="rgba(52,211,153,0.5)" stroke="rgba(52,211,153,0.8)" strokeWidth="1.5" />
      ))}
      {[[[10, 24], [55, 10]], [[10, 24], [55, 38]], [[55, 10], [100, 24]], [[55, 38], [100, 24]]].map(
        ([[x1, y1], [x2, y2]], i) => (
          <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="rgba(52,211,153,0.4)" strokeWidth="1.5" />
        )
      )}
    </svg>
  );
}

const charts = [PostgresChart, VectorChart, ThesisGraph];

/* ── Project details modal ───────────────────────────────────────────────── */
function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prevActive = document.activeElement as HTMLElement;
    const closeBtn = dialogRef.current?.querySelector<HTMLElement>('[data-close]');
    closeBtn?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { onClose(); return; }
      if (e.key !== 'Tab') return;

      const focusable = Array.from(
        dialogRef.current?.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        ) ?? []
      ).filter((el) => el.offsetParent !== null);

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!first || !last) return;

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKey);

    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      prevActive?.focus();
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 flex items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,0.65)', backdropFilter: 'blur(8px)', zIndex: 100, cursor: 'pointer' }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      aria-hidden="true"
    >
      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-project-title"
        className="relative w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-2xl"
        style={{
          background: 'var(--bg-card)',
          border: '1px solid var(--border-strong)',
          boxShadow: 'var(--shadow-lg)',
        }}
        initial={{ scale: 0.95, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.95, y: 20 }}
        transition={{ type: 'spring', damping: 22, stiffness: 320 }}
        onClick={(e) => e.stopPropagation()}
        aria-hidden="false"
      >
        {/* Close button */}
        <button
          data-close
          onClick={onClose}
          className="absolute top-4 right-4 flex items-center justify-center w-8 h-8 rounded-lg transition-colors hover:opacity-70 cursor-pointer"
          style={{ background: 'var(--bg-surface)', color: 'var(--fg-muted)', zIndex: 1 }}
          aria-label="Close project details"
        >
          <X size={16} />
        </button>

        {/* Modal content */}
        <div className="p-6 sm:p-8">
          <p className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: 'var(--accent)' }}>
            Project
          </p>
          <h2
            id="modal-project-title"
            className="text-2xl font-black text-fg leading-tight pr-10"
          >
            {project.title}
          </h2>
          <p className="mt-1.5 text-sm font-mono" style={{ color: 'var(--fg-subtle)' }}>
            {project.stack}
          </p>
          {project.note && (
            <p className="mt-1.5 text-sm italic text-muted">{project.note}</p>
          )}

          {project.keyMetric && (
            <div className="mt-4">
              <span
                className="inline-block rounded-xl px-3 py-1.5 text-sm font-bold"
                style={{
                  background: 'color-mix(in srgb, var(--accent) 12%, transparent)',
                  color: 'var(--accent)',
                }}
              >
                {project.keyMetric}
              </span>
            </div>
          )}

          <ul className="mt-6 space-y-3">
            {project.description.map((line, i) => (
              <li key={i} className="flex items-start gap-3 text-[15px] text-muted leading-relaxed">
                <span
                  className="shrink-0 mt-[7px] w-1.5 h-1.5 rounded-full"
                  style={{ background: 'var(--accent)', opacity: 0.7 }}
                />
                {line}
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-lg px-2.5 py-1 text-xs font-semibold"
                style={{
                  background: 'color-mix(in srgb, var(--accent) 10%, transparent)',
                  color: 'var(--accent)',
                }}
              >
                {tag}
              </span>
            ))}
          </div>

          {project.githubUrl && (
            <div className="mt-6 pt-6" style={{ borderTop: '1px solid var(--border)' }}>
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold text-muted hover:text-fg transition-colors"
                style={{ borderColor: 'var(--border-strong)' }}
              >
                <GitHubIcon size={14} />
                View on GitHub
                <ExternalLink size={11} />
              </a>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ── Projects section ────────────────────────────────────────────────────── */
export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const closeModal = useCallback(() => setSelectedProject(null), []);

  return (
    <section id="projects" className="py-20 px-4 sm:px-6" style={{ background: 'var(--bg-surface)' }}>
      <div className="mx-auto max-w-6xl">
        <SectionHeader label="Featured Projects" title="Selected" titleAccent="Work" />

        <div className="mt-12 grid gap-6">
          {siteConfig.projects.map((project, i) => {
            const Chart = charts[i % charts.length];
            const [from, to] = project.headerGradient ?? ['#1e1b4b', '#312e81'];

            return (
              <FadeUp key={project.title} delay={i * 0.1}>
                <SpotlightCard
                  className="rounded-2xl border overflow-hidden"
                  style={{
                    background: 'var(--bg-card)',
                    borderColor: 'var(--border)',
                    boxShadow: 'var(--shadow)',
                  }}
                >
                  {/* Visual header */}
                  {project.image ? (
                    <div className="relative h-48 overflow-hidden">
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        className="object-cover transition-transform duration-500 hover:scale-105"
                        sizes="(max-width: 768px) 100vw, 800px"
                      />
                      <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.5), transparent)' }} />
                      {project.keyMetric && (
                        <div className="absolute bottom-3 right-4">
                          <span className="inline-block rounded-xl px-3 py-1.5 text-sm font-bold text-white backdrop-blur-sm" style={{ background: 'rgba(255,255,255,0.15)' }}>
                            {project.keyMetric}
                          </span>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div
                      className="relative h-28 sm:h-32 flex items-end justify-between px-6 pb-4 overflow-hidden"
                      style={{ background: `linear-gradient(135deg, ${from} 0%, ${to} 100%)` }}
                    >
                      {/* Noise texture */}
                      <div
                        className="absolute inset-0 opacity-20"
                        style={{
                          backgroundImage:
                            'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23n)\' opacity=\'0.4\'/%3E%3C/svg%3E")',
                        }}
                        aria-hidden="true"
                      />
                      <div className="relative opacity-70"><Chart /></div>
                      {project.keyMetric && (
                        <div className="relative text-right">
                          <span className="inline-block rounded-xl px-3 py-1.5 text-sm font-bold text-white backdrop-blur-sm" style={{ background: 'rgba(255,255,255,0.15)' }}>
                            {project.keyMetric}
                          </span>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Card body */}
                  <div className="p-6 sm:p-7">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <h3 className="text-lg font-bold text-fg">{project.title}</h3>
                        <p className="mt-0.5 text-sm font-mono" style={{ color: 'var(--fg-subtle)' }}>
                          {project.stack}
                        </p>
                        {project.note && (
                          <p className="mt-1 text-sm italic text-muted">{project.note}</p>
                        )}
                      </div>

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="shrink-0 inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-sm font-semibold text-muted hover:text-fg transition-colors"
                          style={{ borderColor: 'var(--border-strong)' }}
                          aria-label={`GitHub — ${project.title}`}
                        >
                          <GitHubIcon size={13} />
                          GitHub
                          <ExternalLink size={11} />
                        </a>
                      )}
                    </div>

                    {/* Description (first 2 bullets in card, full list in modal) */}
                    <ul className="mt-5 space-y-2">
                      {project.description.slice(0, 2).map((line) => (
                        <li key={line} className="flex items-start gap-3 text-[15px] text-muted leading-relaxed">
                          <span className="shrink-0 mt-[7px] w-1.5 h-1.5 rounded-full" style={{ background: 'var(--accent)', opacity: 0.7 }} />
                          {line}
                        </li>
                      ))}
                    </ul>

                    {/* Tags + details button row */}
                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-lg px-2.5 py-1 text-xs font-semibold"
                            style={{
                              background: 'color-mix(in srgb, var(--accent) 10%, transparent)',
                              color: 'var(--accent)',
                            }}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <button
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-1 text-sm font-semibold transition-opacity hover:opacity-70 cursor-pointer"
                        style={{ color: 'var(--accent)' }}
                      >
                        Details
                        <ArrowRight size={13} />
                      </button>
                    </div>
                  </div>
                </SpotlightCard>
              </FadeUp>
            );
          })}
        </div>
      </div>

      {/* Project details modal */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal project={selectedProject} onClose={closeModal} />
        )}
      </AnimatePresence>
    </section>
  );
}
