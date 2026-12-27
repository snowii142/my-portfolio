import Link from 'next/link';
import { monthsOfExperience, profile } from '@/content/profile';
import { t } from '@/i18n/ui';
import { YearsOfExperience } from '@/components/YearsOfExperience';
import { LocalTime } from '@/components/LocalTime';
import { Starfield } from '@/components/Starfield';
import { Nebula } from '@/components/home/Nebula';
import { HeroParallax, RevealGroup, RevealItem } from '@/components/motion';
import { ChevronsDown, Container } from '@/components/ui';

export function Hero() {
  const [first, second] = profile.roleLines;
  return (
    <section
      id="top"
      className="hero-field relative isolate flex min-h-svh flex-col"
    >
      {/* The hero's sky, clipped to the section and fading out over its lower
          part so it melts into the page's own stars: no seam at the edge.
          The type is not clipped, so it drifts on and fades instead of being
          cut off. */}
      <div className="hero-sky pointer-events-none absolute inset-0 overflow-hidden">
        <Nebula />
        {/* Denser stars than the page, above the nebula and under the type. */}
        <Starfield contained density={420} meteorMin={4} meteorMax={9} />
      </div>
      <HeroParallax
        className="relative z-10 flex flex-1 flex-col"
        innerClassName="flex flex-1 flex-col"
      >
        <Container className="flex flex-1 flex-col justify-end pt-32 pb-14 sm:pb-16">
          <RevealGroup onMount stagger={0.1} delay={0.05}>
            <RevealItem>
              <h1 className="text-[clamp(3.1rem,8.6vw,9.75rem)] leading-[0.9] font-normal tracking-[-0.055em] text-white">
                <span className="block">{first}</span>
                <span className="block">{second}</span>
              </h1>
            </RevealItem>
            <div className="mt-10 flex flex-col gap-8 sm:mt-14 md:flex-row md:items-end md:justify-between">
              <RevealItem>
                <p className="max-w-[30ch] text-[clamp(1.25rem,2vw,1.75rem)] leading-snug tracking-[-0.02em] text-white text-balance">
                  {profile.headline}
                </p>
                <p className="mt-4 font-mono text-xs text-white/70 sm:text-sm">
                  <YearsOfExperience initial={monthsOfExperience()} />
                  {' · '}
                  {profile.stackLine.join(' · ')}
                </p>
              </RevealItem>
              <RevealItem className="text-sm text-white md:text-right">
                <p className="text-white/70">
                  <LocalTime /> ICT, {profile.location}
                </p>
                <p className="mt-1 inline-flex items-center gap-2 font-medium">
                  <span className="pulsar relative size-1.5 rounded-full bg-live text-live" />
                  {profile.availability}
                </p>
              </RevealItem>
            </div>
          </RevealGroup>
        </Container>
      </HeroParallax>
      <Link
        href="/#work"
        aria-label={t.hero.scroll}
        className="absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full p-2 text-white/70 transition-colors hover:text-white"
      >
        <ChevronsDown className="nudge size-5" />
      </Link>
    </section>
  );
}
