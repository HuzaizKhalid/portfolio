import { Briefcase, MapPin, Calendar } from 'lucide-react';
import { siteConfig } from '@/data/site';
import SectionHeader from '@/components/SectionHeader';
import { FadeUp } from '@/components/motion/FadeUp';

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-4 sm:px-6" style={{ background: 'var(--bg-surface)' }}>
      <div className="mx-auto max-w-6xl">
        <SectionHeader label="Experience" title="Professional" titleAccent="Work" />

        <div className="mt-12 relative">
          {/* Timeline spine */}
          <div
            className="absolute left-5 top-0 bottom-0 w-px hidden sm:block"
            style={{ background: 'linear-gradient(to bottom, var(--accent), transparent)' }}
            aria-hidden="true"
          />

          <div className="space-y-8">
            {siteConfig.experience.map((job, i) => (
              <FadeUp key={`${job.company}-${i}`} delay={i * 0.1}>
                <div className="relative sm:pl-14">
                  {/* Glowing dot */}
                  <span
                    className="absolute left-0 top-6 w-10 h-10 rounded-full border-2 items-center justify-center hidden sm:flex"
                    style={{
                      background: 'var(--bg)',
                      borderColor: 'var(--accent)',
                      boxShadow: '0 0 0 4px var(--accent-glow), 0 0 16px var(--accent-glow)',
                    }}
                    aria-hidden="true"
                  >
                    <Briefcase size={14} style={{ color: 'var(--accent)' }} />
                  </span>

                  <article
                    className="rounded-2xl border p-6 sm:p-7"
                    style={{
                      background: 'var(--bg-card)',
                      borderColor: 'var(--border)',
                      boxShadow: 'var(--shadow)',
                    }}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h3 className="text-lg font-bold text-fg">{job.title}</h3>
                        <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted">
                          <span className="font-semibold" style={{ color: 'var(--accent)' }}>
                            {job.company}
                          </span>
                          <span className="flex items-center gap-1">
                            <MapPin size={12} />
                            {job.location}
                          </span>
                        </div>
                      </div>
                      <span
                        className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold text-muted whitespace-nowrap border"
                        style={{ borderColor: 'var(--border)', background: 'var(--bg-surface)' }}
                      >
                        <Calendar size={11} />
                        {job.period}
                      </span>
                    </div>

                    <ul className="mt-5 space-y-2.5">
                      {job.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-3 text-[15px] text-muted leading-relaxed"
                        >
                          <span
                            className="shrink-0 mt-[7px] w-1.5 h-1.5 rounded-full"
                            style={{ background: 'var(--accent)', opacity: 0.7 }}
                          />
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  </article>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
