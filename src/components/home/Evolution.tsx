'use client';

import { useLayoutEffect, useRef, useState, useSyncExternalStore } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { eras } from '@/content/evolution';
import { BrandMark } from '@/components/BrandMark';
import { Container } from '@/components/ui';

gsap.registerPlugin(ScrollTrigger);

const ITEM = 64; // px per tool row on the wheel
const items = eras.flatMap((era, e) => era.tools.map((tool) => ({ tool, era: e })));
// The wheel index each year centres on: the middle of that year's tools.
const centres = eras.map((_, e) => {
  const idx = items.flatMap((item, i) => (item.era === e ? [i] : []));
  return (idx[0] + idx[idx.length - 1]) / 2;
});

const reduceQuery = '(prefers-reduced-motion: reduce)';
function subscribeMotion(onChange: () => void) {
  const query = matchMedia(reduceQuery);
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
}
const motionAllowed = () => !matchMedia(reduceQuery).matches;

function EraText({ era }: { era: (typeof eras)[number] }) {
  return (
    <>
      <p className="font-mono text-[clamp(4.5rem,11vw,10rem)] leading-none font-light tracking-[-0.06em] text-accent-soft tabular-nums">
        {era.year}
      </p>
      <h3 className="mt-4 text-[clamp(1.6rem,2.6vw,2.4rem)] leading-tight tracking-[-0.03em]">
        {era.title}
      </h3>
      <p className="mt-2 font-mono text-xs text-muted sm:text-sm">{era.work.join(' · ')}</p>
      <p className="mt-6 max-w-[46ch] text-lg leading-relaxed text-ink-soft text-pretty">
        {era.story}
      </p>
    </>
  );
}

/** Reduced motion and before hydration: every year, one after another. */
function EraList() {
  return (
    <ol className="mt-4 flex flex-col">
      {eras.map((era) => (
        <li key={era.year} className="border-t border-line py-12">
          <EraText era={era} />
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted">
            {era.tools.map((tool) => (
              <li key={tool} className="inline-flex items-center gap-2">
                <BrandMark name={tool} />
                {tool}
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}

/**
 * Year by year, scrubbed to scroll: the section is one screen per year, its
 * inner screen stays put, the tool wheel turns and the year's story swaps.
 */
export function Evolution() {
  // Pinned scene unless the visitor asked for reduced motion; plain list in
  // the static HTML.
  const pinned = useSyncExternalStore(subscribeMotion, motionAllowed, () => false);
  const [active, setActive] = useState(0);
  const section = useRef<HTMLElement>(null);
  const wheel = useRef<HTMLUListElement>(null);
  const bar = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!pinned) return;
    const rows = Array.from(wheel.current?.children ?? []) as HTMLElement[];
    let last = -1;

    const render = (progress: number) => {
      const f = progress * (eras.length - 1);
      const e = Math.min(eras.length - 2, Math.floor(f));
      const t = centres[e] + (centres[e + 1] - centres[e]) * (f - e);
      if (wheel.current) wheel.current.style.transform = `translateY(${-t * ITEM}px)`;
      rows.forEach((row, i) => {
        const d = i - t;
        const a = Math.abs(d);
        row.style.opacity = String(Math.max(0.06, 1 - a / 4.2));
        row.style.transform = `translateX(${a * a * 3}px) rotateX(${d * -11}deg)`;
      });
      if (bar.current) bar.current.style.transform = `scaleY(${progress})`;
      const now = Math.round(f);
      if (now !== last) {
        last = now;
        setActive(now);
      }
    };

    const state = { p: 0 };
    render(0);
    const ctx = gsap.context(() => {
      gsap.to(state, {
        p: 1,
        ease: 'none',
        onUpdate: () => render(state.p),
        scrollTrigger: {
          trigger: section.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.6,
        },
      });
    }, section);
    return () => ctx.revert();
  }, [pinned]);

  if (!pinned) {
    return (
      <section aria-labelledby="evolution" className="py-24 sm:py-36">
        <Container>
          <h2 id="evolution" className="text-[clamp(2.75rem,7vw,6.5rem)] leading-[0.92] tracking-[-0.05em]">
            Year by year
          </h2>
          <EraList />
        </Container>
      </section>
    );
  }

  return (
    <section
      ref={section}
      aria-labelledby="evolution"
      className="relative"
      style={{ height: `${eras.length * 85 + 15}svh` }}
    >
      <div className="sticky top-0 isolate h-svh overflow-hidden">
        <div aria-hidden="true" className="space-sky">
        <div className="space-glow glow-indigo top-[22%] right-[8%] h-[60%] w-[48%]" />
      </div>
        <Container className="relative grid h-full grid-rows-[auto_1fr] pt-20 pb-10 sm:pt-24">
          <div className="flex items-baseline justify-between gap-6">
            <h2 id="evolution" className="text-[clamp(1.75rem,3vw,2.75rem)] tracking-[-0.04em]">
              Year by year
            </h2>
            <p className="font-mono text-xs text-muted sm:text-sm">
              {eras[0].year} – {eras[eras.length - 1].year}
            </p>
          </div>

          <div className="grid min-h-0 items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] lg:gap-16">
            {/* Tool wheel */}
            <div
              aria-hidden="true"
              className="relative hidden h-full [mask-image:linear-gradient(transparent,#000_30%,#000_70%,transparent)] [perspective:900px] lg:block"
            >
              <ul
                ref={wheel}
                className="absolute inset-x-0 will-change-transform"
                style={{ top: `calc(50% - ${ITEM / 2}px)` }}
              >
                {items.map((item, i) => (
                  <li
                    key={i}
                    className={`flex items-center gap-4 text-[clamp(1.25rem,1.9vw,1.75rem)] tracking-[-0.02em] transition-colors duration-500 ${
                      item.era === active ? 'text-ink' : 'text-faint'
                    }`}
                    style={{ height: ITEM, transformOrigin: 'left center' }}
                  >
                    <BrandMark name={item.tool} className="size-6" />
                    {item.tool}
                  </li>
                ))}
              </ul>
            </div>

            {/* The year's story: all years stay in the DOM, one is shown. */}
            <div className="relative grid">
              {eras.map((era, i) => (
                <div
                  key={era.year}
                  aria-hidden={i !== active}
                  className={`[grid-area:1/1] transition-[opacity,transform,filter] duration-700 ease-out-expo ${
                    i === active
                      ? 'translate-y-0 opacity-100 blur-0'
                      : `${i < active ? '-translate-y-8' : 'translate-y-8'} pointer-events-none opacity-0 blur-[3px]`
                  }`}
                >
                  <EraText era={era} />
                  <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted lg:hidden">
                    {era.tools.map((tool) => (
                      <li key={tool} className="inline-flex items-center gap-2">
                        <BrandMark name={tool} />
                        {tool}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Year rail */}
          <div aria-hidden="true" className="absolute top-1/2 right-5 hidden -translate-y-1/2 sm:right-10 md:flex md:gap-4">
            <div className="relative w-px bg-line">
              <div ref={bar} className="absolute inset-0 origin-top bg-accent-soft" />
            </div>
            <ol className="flex flex-col gap-5 font-mono text-xs">
              {eras.map((era, i) => (
                <li key={era.year} className={i === active ? 'text-ink' : 'text-faint'}>
                  {era.year}
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </div>
    </section>
  );
}
