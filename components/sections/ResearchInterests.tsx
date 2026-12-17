import { Database, Cloud, Search, Zap } from 'lucide-react';
import { siteConfig } from '@/data/site';
import SectionHeader from '@/components/SectionHeader';
import { FadeUp } from '@/components/motion/FadeUp';
import { SpotlightCard } from '@/components/effects/SpotlightCard';

const icons = [Database, Cloud, Search, Zap];

const accentColors = [
  { bg: 'rgba(99,102,241,0.08)', icon: 'var(--accent)', border: 'rgba(99,102,241,0.2)' },
  { bg: 'rgba(34,211,238,0.07)', icon: 'var(--accent-2)', border: 'rgba(34,211,238,0.18)' },
  { bg: 'rgba(99,102,241,0.08)', icon: 'var(--accent)', border: 'rgba(99,102,241,0.2)' },
  { bg: 'rgba(34,211,238,0.07)', icon: 'var(--accent-2)', border: 'rgba(34,211,238,0.18)' },
];

export default function ResearchInterests() {
  return (
    <section id="research" className="py-20 px-4 sm:px-6" style={{ background: 'var(--bg-surface)' }}>
      <div className="mx-auto max-w-6xl">
        <SectionHeader label="Research Interests" title="What I" titleAccent="Study & Build" />

        {/* Bento grid: 3 columns */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 auto-rows-auto">
          {siteConfig.researchInterests.map((item, i) => {
            const Icon = icons[i % icons.length];
            const color = accentColors[i % accentColors.length];
            const isWide = item.size === 'wide';

            return (
              <FadeUp
                key={item.title}
                delay={i * 0.08}
                className={isWide ? 'sm:col-span-2 lg:col-span-2' : ''}
              >
                <SpotlightCard
                  className="h-full rounded-2xl border"
                  style={{
                    background: 'var(--bg-card)',
                    borderColor: 'var(--border)',
                    boxShadow: 'var(--shadow)',
                  }}
                >
                  <article className="p-6">
                    {/* Icon */}
                    <span
                      className="inline-flex items-center justify-center w-10 h-10 rounded-xl mb-4"
                      style={{ background: color.bg }}
                      aria-hidden="true"
                    >
                      <Icon size={19} style={{ color: color.icon }} />
                    </span>

                    {/* Title */}
                    <h3 className="text-base font-bold text-fg mb-4 leading-snug">
                      {item.title}
                    </h3>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-lg px-2.5 py-1 text-xs font-medium"
                          style={{
                            background: 'var(--bg-surface)',
                            color: 'var(--fg-muted)',
                            border: '1px solid var(--border)',
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </article>
                </SpotlightCard>
              </FadeUp>
            );
          })}
        </div>
      </div>
    </section>
  );
}
