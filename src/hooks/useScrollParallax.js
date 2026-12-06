import { useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/** Slowly translates `targetRef` as `triggerRef` scrolls out of view. */
export default function useScrollParallax(targetRef, triggerRef, percent = 14) {
  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.to(targetRef.current, {
        yPercent: percent, ease: 'none',
        scrollTrigger: { trigger: triggerRef.current, start: 'top top', end: 'bottom top', scrub: true },
      });
    });
    return () => ctx.revert();
  }, [targetRef, triggerRef, percent]);
}
