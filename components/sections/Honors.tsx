import { Trophy, Award, BookOpen, Globe, Medal } from 'lucide-react';
import { siteConfig } from '@/data/site';
import SectionHeader from '@/components/SectionHeader';
import { FadeUp } from '@/components/motion/FadeUp';

export default function Honors() {
  return (
    <section id="honors" className="py-24 px-4 sm:px-6" style={{ background: 'var(--bg-surface)' }}>
      <div className="mx-auto max-w-6xl">
        <SectionHeader label="Recognition" title="Honors &" titleAccent="Achievements" />

        <div className="mt-12 grid gap-10 md:grid-cols-2 lg:grid-cols-4">

          {/* Honors & Awards */}
          <FadeUp delay={0.05}>
            <div>
              <h3
                className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest mb-5"
                style={{ color: 'var(--fg-subtle)' }}
              >
                <Trophy size={14} style={{ color: 'var(--accent)' }} />
                Honors & Awards
              </h3>
              <ul className="space-y-3">
                {siteConfig.honors.map((h) => (
                  <li key={h.title}>
                    <div className="text-sm font-semibold text-fg leading-snug">{h.title}</div>
                    <div className="mt-0.5 text-sm text-muted">{h.org}</div>
                    <div className="mt-1.5 flex items-center gap-2 flex-wrap">
                      <span
                        className="text-xs font-bold px-2 py-0.5 rounded-full"
                        style={{
                          background: 'color-mix(in srgb, var(--accent) 10%, transparent)',
                          color: 'var(--accent)',
                        }}
                      >
                        {h.year}
                      </span>
                      {h.note && (
                        <span className="text-xs text-muted">{h.note}</span>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </FadeUp>

          {/* Certifications */}
          <FadeUp delay={0.12}>
            <div>
              <h3
                className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest mb-5"
                style={{ color: 'var(--fg-subtle)' }}
              >
                <Award size={14} style={{ color: 'var(--accent-2)' }} />
                Certifications
              </h3>
              <ul className="space-y-3">
                {siteConfig.certifications.map((cert) => (
                  <li key={cert.title}>
                    <div className="text-sm font-semibold text-fg leading-snug">{cert.title}</div>
                    <div className="mt-0.5 text-sm text-muted">{cert.org}</div>
                    <span
                      className="mt-1.5 inline-block text-xs font-bold px-2 py-0.5 rounded-full"
                      style={{
                        background: 'color-mix(in srgb, var(--accent-2) 10%, transparent)',
                        color: 'var(--accent-2)',
                      }}
                    >
                      {cert.year}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </FadeUp>

          {/* Conferences + Languages */}
          <FadeUp delay={0.18}>
            <div className="space-y-8">
              <div>
                <h3
                  className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest mb-5"
                  style={{ color: 'var(--fg-subtle)' }}
                >
                  <BookOpen size={14} style={{ color: 'var(--accent)' }} />
                  Conferences
                </h3>
                <ul className="space-y-3">
                  {siteConfig.conferences.map((conf) => (
                    <li key={conf.name}>
                      <div className="text-sm font-semibold text-fg leading-snug">{conf.name}</div>
                      <div className="mt-0.5 text-sm text-muted">{conf.venue}</div>
                      <span
                        className="mt-1.5 inline-block text-xs font-bold px-2 py-0.5 rounded-full"
                        style={{
                          background: 'color-mix(in srgb, var(--accent) 10%, transparent)',
                          color: 'var(--accent)',
                        }}
                      >
                        {conf.role} · {conf.year}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3
                  className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest mb-4"
                  style={{ color: 'var(--fg-subtle)' }}
                >
                  <Globe size={14} style={{ color: 'var(--accent-2)' }} />
                  Languages
                </h3>
                {siteConfig.languages.map((lang) => (
                  <p key={lang} className="text-sm text-muted leading-relaxed">{lang}</p>
                ))}
              </div>
            </div>
          </FadeUp>

          {/* Extracurricular Activities */}
          <FadeUp delay={0.24}>
            <div>
              <h3
                className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest mb-5"
                style={{ color: 'var(--fg-subtle)' }}
              >
                <Medal size={14} style={{ color: 'var(--accent-2)' }} />
                Extracurricular
              </h3>
              <ul className="space-y-3">
                {siteConfig.extracurricular.map((activity) => (
                  <li key={activity.title}>
                    <div className="text-sm font-semibold text-fg leading-snug">{activity.title}</div>
                    <div className="mt-0.5 text-sm text-muted">{activity.org}</div>
                    <div className="mt-1.5 flex items-center gap-2 flex-wrap">
                      <span
                        className="text-xs font-bold px-2 py-0.5 rounded-full"
                        style={{
                          background: 'color-mix(in srgb, var(--accent-2) 10%, transparent)',
                          color: 'var(--accent-2)',
                        }}
                      >
                        {activity.year}
                      </span>
                      {activity.note && (
                        <span className="text-xs text-muted">{activity.note}</span>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
