'use client';

import { motion } from 'framer-motion';
import { siteConfig } from '@/data/site';
import SectionHeader from '@/components/SectionHeader';
import { FadeUp } from '@/components/motion/FadeUp';

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeader label="Technical Skills" title="Tools &" titleAccent="Technologies" />

        <div className="mt-12 space-y-8">
          {siteConfig.skills.map((group, gi) => (
            <FadeUp key={group.category} delay={gi * 0.07}>
              <div>
                <p
                  className="text-xs font-bold uppercase tracking-[0.16em] mb-3"
                  style={{ color: 'var(--fg-subtle)' }}
                >
                  {group.category}
                </p>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <SkillBadge key={skill} skill={skill} />
                  ))}
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}

function SkillBadge({ skill }: { skill: string }) {
  return (
    <motion.span
      className="rounded-xl border px-3.5 py-2 text-sm font-medium text-fg cursor-default select-none"
      style={{
        background: 'var(--bg-card)',
        borderColor: 'var(--border)',
        boxShadow: 'var(--shadow-sm)',
      }}
      whileHover={{ y: -2, scale: 1.03 }}
      transition={{ duration: 0.15 }}
      whileInView={{ opacity: 1 }}
      initial={{ opacity: 0 }}
      viewport={{ once: true }}
    >
      {skill}
    </motion.span>
  );
}
