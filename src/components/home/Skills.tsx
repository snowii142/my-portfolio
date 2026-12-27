import { skills } from '@/content/profile';
import { brandIcon } from '@/content/brandIcons';
import { t } from '@/i18n/ui';
import { RevealGroup, RevealItem } from '@/components/motion';
import { Container, SectionTitle } from '@/components/ui';

function Tool({ name }: { name: string }) {
  const icon = brandIcon(name);
  return (
    <li className="inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-sm text-ink-soft ring-1 ring-line-strong">
      {icon && (
        <svg
          viewBox={icon.viewBox}
          aria-hidden="true"
          className="size-3.5 shrink-0"
          fill="currentColor"
          // Static marks from src/content/brandIcons.ts, no user input.
          dangerouslySetInnerHTML={{ __html: icon.body }}
        />
      )}
      {name}
    </li>
  );
}

/** Accordion in the manner of divithchhajed.com: one numbered row per group. */
export function Skills() {
  return (
    <section aria-labelledby="skills" className="relative isolate py-24 sm:py-36">
      <div aria-hidden="true" className="space-sky">
        <div className="space-glow glow-magenta top-[8%] right-[-12%] h-[75%] w-[55%]" />
      </div>
      <Container>
        <RevealGroup>
          <RevealItem>
            <SectionTitle id="skills" title={t.skills.title} meta={`${skills.length} groups`} />
          </RevealItem>
        </RevealGroup>
        <RevealGroup perItem stagger={0.08} className="border-t border-line">
          {skills.map((group, i) => (
            <RevealItem key={group.group}>
              <details
                open={i === 0}
                className="group border-b border-line transition-colors open:bg-[linear-gradient(90deg,rgb(59_43_217/0.16),transparent_60%)]"
              >
                <summary className="flex cursor-pointer list-none items-center gap-5 px-2 py-6 sm:gap-10 sm:px-5 sm:py-8">
                  <span className="w-8 font-mono text-sm text-muted tabular-nums sm:w-12">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="flex-1 text-[clamp(1.75rem,4.6vw,4rem)] leading-none tracking-[-0.045em] transition-colors group-hover:text-white">
                    {group.group}
                  </span>
                  <span aria-hidden="true" className="relative mr-2 size-5 shrink-0 sm:size-6">
                    <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-current" />
                    <span className="acc-bar absolute inset-x-0 top-1/2 h-px -translate-y-1/2 rotate-90 bg-current transition-transform duration-300" />
                  </span>
                </summary>
                <div className="pr-2 pb-9 pl-15 sm:pr-5 sm:pl-27">
                  <p className="max-w-xl text-lg leading-relaxed text-ink-soft text-pretty">
                    {group.blurb}
                  </p>
                  <ul className="mt-6 flex flex-wrap gap-2" aria-label={group.group}>
                    {group.items.map((item) => (
                      <Tool key={item} name={item} />
                    ))}
                  </ul>
                  {group.more.length > 0 && (
                    <p className="mt-5 text-sm text-muted">
                      {t.skills.also}: {group.more.join(', ')}
                    </p>
                  )}
                </div>
              </details>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </section>
  );
}
