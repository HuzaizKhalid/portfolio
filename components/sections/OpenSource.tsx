import { GitMerge, ExternalLink, GitPullRequest } from 'lucide-react';
import { siteConfig } from '@/data/site';
import SectionHeader from '@/components/SectionHeader';
import { FadeUp } from '@/components/motion/FadeUp';
import { SpotlightCard } from '@/components/effects/SpotlightCard';

export default function OpenSource() {
  return (
    <section id="open-source" className="py-20 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeader label="Open Source" title="Contributions" />

        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {siteConfig.openSource.map((contrib, i) => (
            <FadeUp key={contrib.repo} delay={i * 0.1}>
              <SpotlightCard
                className="h-full rounded-2xl border"
                style={{
                  background: 'var(--bg-card)',
                  borderColor: 'var(--border)',
                  boxShadow: 'var(--shadow)',
                }}
              >
                <article className="p-5 sm:p-6">
                  {/* Header row */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className="shrink-0 flex items-center justify-center w-9 h-9 rounded-xl"
                        style={{ background: 'color-mix(in srgb, var(--accent) 10%, transparent)' }}
                        aria-hidden="true"
                      >
                        <GitPullRequest size={16} style={{ color: 'var(--accent)' }} />
                      </span>
                      <span className="text-sm font-bold font-mono text-fg truncate">
                        {contrib.repo}
                      </span>
                    </div>

                    {/* PR badge + link */}
                    <div className="shrink-0 flex items-center gap-2">
                      <span
                        className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-bold"
                        style={{
                          background: contrib.prStatus === 'merged'
                            ? 'rgba(139,92,246,0.15)'
                            : 'rgba(34,197,94,0.12)',
                          color: contrib.prStatus === 'merged' ? '#a78bfa' : '#4ade80',
                        }}
                      >
                        <GitMerge size={10} />
                        {contrib.prStatus === 'merged' ? 'Merged' : 'Open'}
                      </span>

                      <a
                        href={contrib.prUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold transition-opacity hover:opacity-75"
                        style={{
                          background: 'color-mix(in srgb, var(--accent) 10%, transparent)',
                          color: 'var(--accent)',
                        }}
                        aria-label={`Open ${contrib.prLabel} on GitHub`}
                      >
                        {contrib.prLabel}
                        <ExternalLink size={10} />
                      </a>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="mt-4 text-[15px] text-muted leading-relaxed">
                    {contrib.description}
                  </p>
                </article>
              </SpotlightCard>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
