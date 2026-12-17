import { GraduationCap, MapPin, Calendar, Award } from 'lucide-react';
import { siteConfig } from '@/data/site';
import SectionHeader from '@/components/SectionHeader';
import { FadeUp } from '@/components/motion/FadeUp';

export default function Education() {
  const { education } = siteConfig;
  return (
    <section id="education" className="py-24 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeader label="Education" title="Academic" titleAccent="Background" />

        <div className="mt-12 space-y-6">
          {education.map((edu, i) => (
            <FadeUp key={edu.degree} delay={0.1 + i * 0.1}>
              <div
                className="relative rounded-2xl border overflow-hidden"
                style={{ background: 'var(--bg-card)', borderColor: 'var(--border)', boxShadow: 'var(--shadow-md)' }}
              >
                {/* Gradient header strip */}
                <div
                  className="h-1.5 w-full"
                  style={{ background: 'linear-gradient(90deg, var(--accent), var(--accent-2))' }}
                />

                <div className="p-6 sm:p-8 lg:p-10">
                  <div className="grid lg:grid-cols-3 gap-8">
                    {/* Left: main info */}
                    <div className="lg:col-span-2">
                      <div className="flex items-start gap-4">
                        <span
                          className="shrink-0 flex items-center justify-center w-12 h-12 rounded-xl"
                          style={{ background: 'color-mix(in srgb, var(--accent) 12%, transparent)' }}
                          aria-hidden="true"
                        >
                          <GraduationCap size={22} style={{ color: 'var(--accent)' }} />
                        </span>

                        <div className="min-w-0">
                          <h3 className="text-xl font-bold text-fg leading-tight">{edu.degree}</h3>
                          <p className="mt-1 text-base font-semibold text-muted">
                            {edu.institution}
                          </p>

                          <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-sm text-muted">
                            <span className="flex items-center gap-1.5">
                              <MapPin size={13} />
                              {edu.location}
                            </span>
                            <span className="flex items-center gap-1.5">
                              <Calendar size={13} />
                              {edu.period}
                            </span>
                          </div>

                          {/* Rank badges */}
                          <div className="mt-5 flex flex-wrap gap-2">
                            {edu.rankNote.split(' · ').map((badge) => (
                              <span
                                key={badge}
                                className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-semibold"
                                style={{
                                  background: 'color-mix(in srgb, var(--accent) 10%, transparent)',
                                  color: 'var(--accent)',
                                  border: '1px solid color-mix(in srgb, var(--accent) 25%, transparent)',
                                }}
                              >
                                <Award size={12} />
                                {badge}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Right: coursework */}
                    <div>
                      <p
                        className="text-xs font-bold uppercase tracking-widest mb-3"
                        style={{ color: 'var(--fg-subtle)' }}
                      >
                        Relevant Coursework
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {edu.coursework.map((c) => (
                          <span
                            key={c}
                            className="rounded-lg px-2.5 py-1 text-sm font-medium"
                            style={{
                              background: 'var(--bg-surface)',
                              color: 'var(--fg-muted)',
                              border: '1px solid var(--border)',
                            }}
                          >
                            {c}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
