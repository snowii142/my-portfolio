'use client';

import { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { eras, roles } from '@/content/evolution';
import { BrandMark } from '@/components/BrandMark';

gsap.registerPlugin(ScrollTrigger);

const tools = [...new Set(eras.flatMap((era) => era.tools))];

/**
 * A sticky screen while its section scrolls past: the titles slide left and
 * the tools slide right, scrubbed to the scroll position.
 */
export function RolesStrip() {
  const section = useRef<HTMLElement>(null);
  const words = useRef<HTMLDivElement>(null);
  const marks = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      const scrub = {
        trigger: section.current,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 0.6,
      };
      gsap.fromTo(words.current, { xPercent: 0 }, { xPercent: -42, ease: 'none', scrollTrigger: scrub });
      gsap.fromTo(marks.current, { xPercent: -40 }, { xPercent: 0, ease: 'none', scrollTrigger: scrub });
    }, section);
    return () => ctx.revert();
  }, []);

  const line = [...roles, ...roles];
  return (
    <section ref={section} aria-label="Roles" className="relative h-[170svh]">
      <div className="sticky top-0 isolate flex h-svh flex-col justify-center gap-10 overflow-hidden sm:gap-14">
        <div aria-hidden="true" className="space-sky">
        <div className="space-glow glow-indigo top-[25%] left-[5%] h-[50%] w-[90%]" />
      </div>
        <div ref={words} className="flex w-max items-center gap-10 whitespace-nowrap will-change-transform sm:gap-16">
          {line.map((role, i) => (
            <span key={i} className="flex items-center gap-10 sm:gap-16">
              <span className="text-[clamp(3rem,9vw,10rem)] leading-none tracking-[-0.055em]">
                {role}
              </span>
              <span aria-hidden="true" className="size-3 rounded-full bg-accent sm:size-4" />
            </span>
          ))}
        </div>
        <div ref={marks} className="flex w-max items-center gap-10 whitespace-nowrap text-muted will-change-transform sm:gap-14">
          {[...tools, ...tools].map((tool, i) => (
            <span key={i} className="inline-flex items-center gap-2.5 text-sm sm:text-base">
              <BrandMark name={tool} className="size-4 sm:size-5" />
              {tool}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
