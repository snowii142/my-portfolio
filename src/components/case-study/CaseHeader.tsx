import Link from 'next/link';
import type { Project } from '@/content/projects';
import { t } from '@/i18n/ui';
import { RevealGroup, RevealItem } from '@/components/motion';
import { ArrowLeft, ArrowUpRight, Container } from '@/components/ui';

export function CaseHeader({ project }: { project: Project }) {
  const c = t.caseStudy;
  const facts = [
    { label: c.project, value: project.product },
    ...(project.client ? [{ label: c.client, value: project.client }] : []),
    { label: c.industry, value: project.domain },
    { label: c.years, value: project.years },
  ];
  return (
    <header className="pt-28 pb-12 sm:pt-40 sm:pb-16">
      <Container>
        <RevealGroup onMount stagger={0.08}>
          <RevealItem>
            <Link
              href="/#work"
              className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-ink"
            >
              <ArrowLeft />
              {c.allWork}
            </Link>
          </RevealItem>
          <RevealItem>
            <h1 className="mt-8 max-w-[14ch] text-[clamp(2.9rem,8vw,8.5rem)] leading-[0.92] font-normal tracking-[-0.055em] text-balance">
              {project.title}
            </h1>
          </RevealItem>
          <div className="mt-10 grid gap-10 sm:mt-14 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-16">
            <RevealItem>
              <p className="max-w-[42ch] text-[clamp(1.2rem,1.8vw,1.6rem)] leading-snug tracking-[-0.02em] text-ink-soft text-pretty">
                {project.summary}
              </p>
              {project.url && (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-1.5 text-sm text-accent-soft underline decoration-accent/50 underline-offset-4 hover:decoration-accent-soft"
                >
                  {c.visitSite}
                  <ArrowUpRight />
                </a>
              )}
            </RevealItem>
            <RevealItem as="dl" className="border-t border-line text-sm">
              {facts.map((fact) => (
                <div
                  key={fact.label}
                  className="grid grid-cols-[7rem_1fr] gap-4 border-b border-line py-3"
                >
                  <dt className="text-muted">{fact.label}</dt>
                  <dd className="leading-relaxed text-ink">{fact.value}</dd>
                </div>
              ))}
              <div className="grid grid-cols-[7rem_1fr] gap-4 border-b border-line py-3">
                <dt className="text-muted">{c.role}</dt>
                <dd className="leading-relaxed text-ink">{project.role}</dd>
              </div>
            </RevealItem>
          </div>
        </RevealGroup>
      </Container>
    </header>
  );
}
