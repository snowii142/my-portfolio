'use client';

import { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * The hero's sky behind the stars: drifting nebula clouds (CSS keyframes on
 * the inner layers). The wrapper also follows the
 * pointer a little and turns and swells as the hero scrolls away, so the sky
 * visibly moves. Still for reduced-motion visitors.
 */
export function Nebula() {
  const sky = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = sky.current;
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const section = el.closest('section');

    const ctx = gsap.context(() => {
      // Scroll: the sky turns and swells while the hero leaves.
      gsap.to(el, {
        rotate: 7,
        scale: 1.18,
        yPercent: 12,
        ease: 'none',
        scrollTrigger: { trigger: section, start: 'top top', end: 'bottom top', scrub: 0.8 },
      });
    }, el);

    // Pointer: a gentle counter-drift, eased.
    const inner = el.firstElementChild as HTMLElement | null;
    const toX = inner ? gsap.quickTo(inner, 'x', { duration: 1.6, ease: 'power3.out' }) : null;
    const toY = inner ? gsap.quickTo(inner, 'y', { duration: 1.6, ease: 'power3.out' }) : null;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      toX?.((e.clientX / window.innerWidth - 0.5) * -60);
      toY?.((e.clientY / window.innerHeight - 0.5) * -40);
    };
    window.addEventListener('pointermove', onMove);
    return () => {
      window.removeEventListener('pointermove', onMove);
      ctx.revert();
    };
  }, []);

  return (
    <div ref={sky} aria-hidden="true" className="pointer-events-none absolute inset-0 will-change-transform">
      <div className="absolute inset-0">
        <div className="nebula">
          <span />
          <span />
          <span />
        </div>
      </div>
    </div>
  );
}
