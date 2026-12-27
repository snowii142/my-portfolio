'use client';

import { useLayoutEffect, useRef, type ReactNode } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Sticky card stack. Every `[data-stack-card]` child sticks at the same top
 * (CSS). The card underneath stays fully readable while the next one rises;
 * only in the last stretch, as the new card covers it, does it recede: its
 * `[data-stack-inner]` shrinks and lifts so a thin edge shows above the new
 * card, and its `[data-stack-shade]` overlay darkens it. Scrubbed to scroll.
 * Without motion the cards still stack, they just do not recede.
 */
export function StackCards({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  const list = useRef<HTMLUListElement>(null);

  useLayoutEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const cards = Array.from(
      list.current?.querySelectorAll<HTMLElement>('[data-stack-card]') ?? [],
    );
    const ctx = gsap.context(() => {
      cards.forEach((card, i) => {
        const next = cards[i + 1];
        const inner = card.querySelector<HTMLElement>('[data-stack-inner]');
        const shade = card.querySelector<HTMLElement>('[data-stack-shade]');
        if (!next || !inner) return;
        const stickTop = parseFloat(getComputedStyle(next).top) || 0;
        const scrollTrigger = {
          trigger: next,
          // From when the new card is halfway up the screen until it lands.
          start: 'top 55%',
          end: `top ${stickTop}px`,
          scrub: 0.4,
        };
        gsap.fromTo(
          inner,
          { scale: 1, y: 0 },
          {
            scale: 0.9,
            y: -18,
            transformOrigin: '50% 0%',
            ease: 'power1.in',
            scrollTrigger,
          },
        );
        if (shade) {
          gsap.fromTo(
            shade,
            { opacity: 0 },
            { opacity: 0.62, ease: 'power1.in', scrollTrigger },
          );
        }
      });
    }, list);
    return () => ctx.revert();
  }, []);

  return (
    <ul ref={list} className={className}>
      {children}
    </ul>
  );
}
