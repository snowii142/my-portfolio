import Link from 'next/link';
import { coverPath, otherWork, projects } from '@/content/projects';
import { t } from '@/i18n/ui';
import { MediaFrame } from '@/components/Media';
import { StackCards } from '@/components/home/StackCards';
import { RevealGroup, RevealItem } from '@/components/motion';
import { ArrowUpRight, Container, SectionTitle } from '@/components/ui';

export function Work() {
  return (
    <section aria-labelledby="work" className="relative isolate pt-24 pb-20 sm:pt-36 sm:pb-28">
      <div aria-hidden="true" className="space-sky">
        <div className="space-glow glow-violet top-0 right-[-8%] h-[min(80svh,760px)] w-[60%]" />
      </div>
      <Container>
        <RevealGroup>
          <RevealItem>
            <SectionTitle
              id="work"
              title={t.work.title}
              meta={t.work.count(projects.length)}
            />
          </RevealItem>
        </RevealGroup>

        {/* Stacked cards: each sticks below the last, the next slides over it. */}
        <StackCards className="flex flex-col gap-[14svh]">
          {projects.map((project, index) => (
            <li
              key={project.slug}
              data-stack-card=""
              className="sticky top-24"
            >
              <div
                data-stack-inner=""
                className="relative overflow-hidden rounded-[28px] bg-surface shadow-[0_-20px_40px_-24px_rgb(0_0_0/0.85)] ring-1 ring-line"
              >
                <div
                  data-stack-shade=""
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-10 bg-bg opacity-0"
                />
                <Link
                  href={`/work/${project.slug}/`}
                  className="group grid gap-6 p-5 sm:p-8 md:h-[min(72svh,620px)] md:grid-cols-[minmax(0,1fr)_minmax(0,1.75fr)] md:items-center md:gap-10 lg:p-10"
                >
                  <div className="flex flex-col md:h-full">
                    <p className="font-mono text-xs text-muted tabular-nums sm:text-sm">
                      {String(index + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
                    </p>
                    <h3 className="mt-4 text-[clamp(1.9rem,3.4vw,3.25rem)] leading-[0.98] tracking-[-0.045em] text-balance">
                      {project.title}
                    </h3>
                    <p className="mt-3 text-muted">
                      {project.domain}, {project.years}
                    </p>
                    <p className="mt-5 hidden max-w-sm leading-relaxed text-ink-soft text-pretty md:block">
                      {project.summary}
                    </p>
                    <p className="mt-6 inline-flex items-center gap-1.5 text-sm text-accent-soft md:mt-auto md:pt-8">
                      <span className="underline decoration-accent/40 underline-offset-4 transition-colors group-hover:decoration-accent-soft">
                        {t.work.viewCase}
                      </span>
                      <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </p>
                  </div>
                  <MediaFrame
                    src={coverPath(project.slug)}
                    alt={project.media.cover.alt}
                    pendingLabel={t.image.pending}
                    ratio="aspect-[16/10]"
                    sizes="(min-width: 768px) 820px, 92vw"
                    priority={index < 2}
                    scroll
                    device={project.media.device}
                    className="rounded-2xl"
                  />
                </Link>
              </div>
            </li>
          ))}
        </StackCards>

        <RevealGroup className="mt-28 grid gap-8 sm:mt-36 md:grid-cols-[minmax(0,1fr)_minmax(0,2.4fr)] md:gap-10">
          <RevealItem>
            <h3 className="text-2xl tracking-[-0.02em] md:text-right">
              {t.work.moreTitle}
            </h3>
          </RevealItem>
          <RevealGroup as="ul" perItem stagger={0.08} className="border-t border-line">
            {otherWork.map((item) => (
              <RevealItem
                as="li"
                key={item.title}
                className="grid gap-1 border-b border-line py-5 sm:grid-cols-[5rem_1fr] sm:gap-6 lg:grid-cols-[5rem_1fr_14rem]"
              >
                <p className="font-mono text-sm text-muted tabular-nums">{item.years}</p>
                <div>
                  <p className="text-ink">
                    {item.title}
                    <span className="text-muted">, {item.product}</span>
                  </p>
                  <p className="mt-1 max-w-xl leading-relaxed text-muted">
                    {item.description}
                  </p>
                </div>
                <p className="font-mono text-xs leading-relaxed text-faint sm:col-start-2 lg:col-start-auto lg:text-right">
                  {item.stack.join(', ')}
                </p>
              </RevealItem>
            ))}
          </RevealGroup>
        </RevealGroup>
      </Container>
    </section>
  );
}
