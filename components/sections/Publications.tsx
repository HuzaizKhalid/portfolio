import { BookOpen, ExternalLink, Calendar, FileText, Link2 } from 'lucide-react';
import { GitHubIcon } from '@/components/BrandIcons';
import { siteConfig } from '@/data/site';
import SectionHeader from '@/components/SectionHeader';
import { FadeUp } from '@/components/motion/FadeUp';
import { SpotlightCard } from '@/components/effects/SpotlightCard';

export default function Publications() {
  if (siteConfig.publications.length === 0) return null;

  return (
    <section id="publications" className="py-20 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeader label="Publications" title="Peer-Reviewed" titleAccent="Research" />

        <div className="mt-12 grid gap-6">
          {siteConfig.publications.map((pub) => (
            <FadeUp key={pub.title}>
              <SpotlightCard
                className="rounded-2xl border"
                style={{
                  background: 'var(--bg-card)',
                  borderColor: 'var(--border)',
                  boxShadow: 'var(--shadow)',
                }}
              >
                <div className="p-6 sm:p-8">
                  <div className="flex items-start gap-4">
                    <span
                      className="shrink-0 flex items-center justify-center w-11 h-11 rounded-xl"
                      style={{ background: 'color-mix(in srgb, var(--accent) 12%, transparent)' }}
                      aria-hidden="true"
                    >
                      <BookOpen size={19} style={{ color: 'var(--accent)' }} />
                    </span>

                    <div className="min-w-0 flex-1">
                      <h3 className="text-lg font-bold text-fg leading-snug">{pub.title}</h3>
                      <p className="mt-1.5 text-sm font-semibold text-muted">{pub.authors}</p>
                      <p className="mt-0.5 text-sm italic" style={{ color: 'var(--fg-subtle)' }}>
                        {pub.venue}
                      </p>

                      <div className="mt-3 flex items-center gap-1.5 text-sm text-muted">
                        <Calendar size={13} />
                        {pub.date}
                      </div>

                      <ul className="mt-5 space-y-2.5">
                        {pub.bullets.map((line, i) => (
                          <li key={i} className="flex items-start gap-3 text-[15px] text-muted leading-relaxed">
                            <span
                              className="shrink-0 mt-[7px] w-1.5 h-1.5 rounded-full"
                              style={{ background: 'var(--accent)', opacity: 0.7 }}
                            />
                            {line}
                          </li>
                        ))}
                      </ul>

                      {(pub.articleUrl || pub.pdfUrl || pub.doiUrl || pub.githubUrl) && (
                        <div
                          className="mt-6 pt-5 flex flex-wrap gap-3"
                          style={{ borderTop: '1px solid var(--border)' }}
                        >
                          {pub.articleUrl && (
                            <a
                              href={pub.articleUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold text-muted hover:text-fg transition-colors"
                              style={{ borderColor: 'var(--border-strong)' }}
                            >
                              <BookOpen size={14} />
                              View Article
                              <ExternalLink size={11} />
                            </a>
                          )}
                          {pub.pdfUrl && (
                            <a
                              href={pub.pdfUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold text-muted hover:text-fg transition-colors"
                              style={{ borderColor: 'var(--border-strong)' }}
                            >
                              <FileText size={14} />
                              Download PDF
                              <ExternalLink size={11} />
                            </a>
                          )}
                          {pub.doiUrl && (
                            <a
                              href={pub.doiUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold text-muted hover:text-fg transition-colors"
                              style={{ borderColor: 'var(--border-strong)' }}
                            >
                              <Link2 size={14} />
                              DOI
                              <ExternalLink size={11} />
                            </a>
                          )}
                          {pub.githubUrl && (
                            <a
                              href={pub.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold text-muted hover:text-fg transition-colors"
                              style={{ borderColor: 'var(--border-strong)' }}
                            >
                              <GitHubIcon size={14} />
                              Code & Results
                              <ExternalLink size={11} />
                            </a>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
