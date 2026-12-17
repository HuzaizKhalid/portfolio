import ScrollProgress from '@/components/ScrollProgress';
import Hero from '@/components/sections/Hero';
import { Marquee } from '@/components/effects/Marquee';
import ResearchInterests from '@/components/sections/ResearchInterests';
import Education from '@/components/sections/Education';
import Publications from '@/components/sections/Publications';
import Projects from '@/components/sections/Projects';
import OpenSource from '@/components/sections/OpenSource';
import Experience from '@/components/sections/Experience';
import Skills from '@/components/sections/Skills';
import Honors from '@/components/sections/Honors';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/Footer';
import { siteConfig } from '@/data/site';

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Hero />
      {siteConfig.effects.marquee && <Marquee />}
      <ResearchInterests />
      <Education />
      <Publications />
      <Projects />
      <OpenSource />
      <Experience />
      <Skills />
      <Honors />
      <Contact />
      <Footer />
    </>
  );
}
