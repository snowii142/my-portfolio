import { experience } from '@/content/profile';
import { t } from '@/i18n/ui';
import { RevealGroup, RevealItem } from '@/components/motion';
import { Container } from '@/components/ui';

export function Experience() {
  return (
    <section aria-labelledby="experience" className="py-24 sm:py-36">
      <Container className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:gap-16">
        <RevealGroup>
          <RevealItem>
            <h2
              id="experience"
              className="text-[clamp(2.75rem,7vw,6.5rem)] leading-[0.92] font-normal tracking-[-0.05em]"
            >
              {t.experience.title}
            </h2>
          </RevealItem>
        </RevealGroup>
        <div>
          <RevealGroup as="ol" perItem stagger={0.1} className="border-t border-line">
            {experience.map((job, i) => (
              <RevealItem
                as="li"
                key={job.period}
                className="grid gap-x-8 gap-y-2 border-b border-line py-7 sm:grid-cols-[1fr_auto]"
              >
                <div>
                  <p className="flex items-center gap-3 text-xl tracking-[-0.02em] sm:text-2xl">
                    {i === 0 && (
                      <span
                        aria-hidden="true"
                        className="pulsar relative size-2 shrink-0 rounded-full bg-accent-soft text-accent-soft"
                      />
                    )}
                    {job.company}
                  </p>
                  <p className="mt-1 text-muted">{job.title}</p>
                </div>
                <p className="font-mono text-sm text-muted tabular-nums sm:pt-2 sm:text-right">
                  {job.period}
                </p>
                <p className="max-w-2xl leading-relaxed text-faint text-pretty sm:col-span-2">
                  {job.summary}
                </p>
              </RevealItem>
            ))}
          </RevealGroup>
          <dl className="grid gap-x-8 gap-y-6 border-b border-line py-7 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-ink">{t.experience.education}</dt>
              <dd className="mt-1.5 leading-relaxed text-muted">
                {t.experience.educationText}
              </dd>
            </div>
            <div>
              <dt className="text-ink">{t.experience.languages}</dt>
              <dd className="mt-1.5 leading-relaxed text-muted">
                {t.experience.languagesText}
              </dd>
            </div>
          </dl>
        </div>
      </Container>
    </section>
  );
}
