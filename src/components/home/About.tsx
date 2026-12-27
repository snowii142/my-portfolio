import Image from 'next/image';
import { profile } from '@/content/profile';
import { t } from '@/i18n/ui';
import { RevealGroup, RevealItem } from '@/components/motion';
import { Container } from '@/components/ui';

/** A statement sentence, then the longer story. */
export function About() {
  return (
    <section
      aria-labelledby="about"
      className="relative isolate py-24 sm:py-36"
    >
      <div aria-hidden="true" className="space-sky">
        <div className="space-glow glow-indigo top-[5%] left-[-12%] h-[80%] w-[55%]" />
      </div>
      <Container>
        <h2 id="about" className="sr-only">
          {t.about.title}
        </h2>
        <RevealGroup>
          <RevealItem>
            <p className="text-[clamp(2rem,4.6vw,4.5rem)] leading-[1.08] tracking-[-0.045em] text-pretty">
              I’m {profile.shortName}{' '}
              <span className="relative inline-block size-[0.95em] translate-y-[0.12em] overflow-hidden rounded-full bg-accent align-baseline">
                <Image
                  src={profile.portraitPath}
                  alt={t.hero.portraitAlt}
                  fill
                  sizes="96px"
                  className="object-cover object-[50%_20%]"
                />
              </span>{' '}
              — a {profile.role.toLowerCase()} in{' '}
              {profile.location.split(',').pop()?.trim()}. {profile.headline}
            </p>
          </RevealItem>
        </RevealGroup>
        <RevealGroup
          stagger={0.1}
          className="mt-16 grid gap-6 sm:mt-24 md:ml-[50%] md:grid-cols-2 md:gap-8"
        >
          {profile.about.map((paragraph) => (
            <RevealItem key={paragraph}>
              <p className="leading-relaxed text-muted text-pretty">
                {paragraph}
              </p>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </section>
  );
}
