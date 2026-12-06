import { useEffect } from 'react';
import gsap from 'gsap';

/** GSAP-driven mouse parallax with lerp. Disabled for reduced-motion and touch devices. */
export default function useMouseParallax(ref, strength = 20) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || window.matchMedia('(pointer: coarse)').matches) return;
    let tx = 0, ty = 0, cx = 0, cy = 0, raf;
    const onMove = (e) => {
      const hw = window.innerWidth / 2, hh = window.innerHeight / 2;
      tx = ((e.clientX - hw) / hw) * strength;
      ty = ((e.clientY - hh) / hh) * strength;
    };
    const tick = () => {
      cx += (tx - cx) * 0.06;
      cy += (ty - cy) * 0.06;
      gsap.set(el, { x: cx, y: cy });
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener('mousemove', onMove);
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(raf);
      gsap.set(el, { clearProps: 'x,y' });
    };
  }, [ref, strength]);
}
