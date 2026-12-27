import { Hero } from '@/components/home/Hero';
import { RolesStrip } from '@/components/home/RolesStrip';
import { Evolution } from '@/components/home/Evolution';
import { ReadingProgress } from '@/components/motion';
import { Work } from '@/components/home/Work';
import { About } from '@/components/home/About';
import { Experience } from '@/components/home/Experience';
import { Skills } from '@/components/home/Skills';
import { Contact } from '@/components/home/Contact';

export default function Home() {
  return (
    <>
      <ReadingProgress />
      <Hero />
      <RolesStrip />
      <Work />
      <Evolution />
      <Experience />
      <About />
      <Skills />
      <Contact />
    </>
  );
}
