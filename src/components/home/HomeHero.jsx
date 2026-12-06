import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown } from 'lucide-react';
import SearchBox from '../SearchBox';
import useMouseParallax from '../../hooks/useMouseParallax';
import { destinations } from '../../data/destinations';
import { prefersReducedMotion } from '../../hooks/useReducedMotion';

const slides = destinations.filter((d) => ['kashmir', 'jaipur', 'kerala', 'varanasi', 'hampi', 'goa'].includes(d.slug));

export default function HomeHero() {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const bg = useRef(null);
  useMouseParallax(bg, 20);

  useEffect(() => {
    if (!auto || prefersReducedMotion()) return;
    const t = setInterval(() => setActive((a) => (a + 1) % slides.length), 7000);
    return () => clearInterval(t);
  }, [auto]);

  return (
    <section aria-label="Introduction" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden">
      <div ref={bg} className="absolute inset-0 -z-10 scale-[1.08] origin-center">
        {slides.map((s, i) => (
          <img key={s.slug} src={s.images.hero.src} alt={i === active ? s.images.hero.alt : ''} aria-hidden={i !== active}
            loading={i === 0 ? 'eager' : 'lazy'} fetchpriority={i === 0 ? 'high' : undefined} decoding="async"
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[1400ms] ${i === active ? 'opacity-100' : 'opacity-0'}`} />
        ))}
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/60 via-black/20 to-ink-900" />

      <div className="container-page flex flex-1 flex-col items-center justify-center pt-28 text-center">
        <p className="eyebrow mb-6 animate-[fadeUp_1s_ease-out_both]">Explore India</p>
        <h1 className="animate-[fadeUp_1s_ease-out_both] font-sans text-[clamp(40px,6vw,84px)] font-normal leading-[1.05] tracking-[-0.02em]">
          Discover India,<br /><span className="font-display italic text-white/60">Beyond the Ordinary.</span>
        </h1>
        <p className="mt-6 max-w-xl animate-[fadeUp_1s_ease-out_0.2s_both] text-[15px] leading-relaxed text-white/80">
          Twelve destinations, from Himalayan lakes to island reefs. Find where to go, when to go and what to do.
        </p>
        <div className="mt-9 w-full max-w-xl animate-[fadeUp_1s_ease-out_0.3s_both]"><SearchBox /></div>
        <div className="mt-6 flex animate-[fadeUp_1s_ease-out_0.4s_both] flex-wrap items-center justify-center gap-3">
          <Link to="/destinations" className="btn-primary">Explore destinations</Link>
          <Link to="/map" className="btn-ghost">Open the map</Link>
        </div>
      </div>

      <div className="container-page pb-8">
        <div className="flex items-center justify-between gap-4">
          <div role="group" aria-label="Choose background destination" className="flex flex-wrap gap-2">
            {slides.map((s, i) => (
              <button key={s.slug} type="button" aria-pressed={i === active} onClick={() => { setActive(i); setAuto(false); }}
                className={`rounded-full px-3.5 py-1.5 text-xs transition ${i === active ? 'bg-white text-black' : 'liquid-glass text-white/80 hover:text-white'}`}>{s.name}</button>
            ))}
          </div>
          <a href="#featured" aria-label="Scroll to featured destinations" className="liquid-glass hidden h-11 w-11 place-items-center rounded-full sm:grid"><ArrowDown size={18} aria-hidden="true" /></a>
        </div>
      </div>
    </section>
  );
}
