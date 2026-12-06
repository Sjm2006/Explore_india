import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import usePageMeta from '../hooks/usePageMeta';
import { experiences } from '../data/experiences';
import { CATEGORIES } from '../data/categories';
import { destinations, getDestination } from '../data/destinations';
import LazyImage from '../components/ui/LazyImage';
import Reveal from '../components/ui/Reveal';

export default function Experiences() {
  usePageMeta('Experiences', 'Trekking, beaches, heritage, wildlife, spiritual journeys, food, adventure and festivals across India.');
  return (
    <div className="pt-32">
      <header className="container-page">
        <p className="eyebrow mb-3">Experiences</p>
        <h1 className="font-display text-5xl sm:text-6xl">Choose your kind of trip</h1>
        <p className="mt-4 max-w-2xl text-white/60">Eight themes that run through Indian travel, with places to start for each.</p>
        <nav aria-label="Experience categories" className="mt-8 flex flex-wrap gap-2">
          {CATEGORIES.map(({ id, short, icon: Icon }) => (
            <a key={id} href={`#${id}`} onClick={(e) => { e.preventDefault(); document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); history.replaceState(null, '', `#${id}`); }} className="chip"><Icon size={14} aria-hidden="true" />{short}</a>
          ))}
        </nav>
      </header>

      <div className="container-page mt-16 space-y-24">
        {experiences.map((e, idx) => {
          const places = destinations.filter((d) => d.categories.includes(e.id));
          return (
            <section key={e.id} id={e.id} aria-labelledby={`${e.id}-t`} className="scroll-mt-28">
              <div className={`grid items-center gap-8 lg:grid-cols-2 ${idx % 2 ? 'lg:[&>*:first-child]:order-2' : ''}`}>
                <Reveal><LazyImage src={e.cover.src} alt={e.cover.alt} className="aspect-[4/3] w-full rounded-3xl" /></Reveal>
                <Reveal delay={0.1}>
                  <h2 id={`${e.id}-t`} className="font-display text-4xl sm:text-5xl">{e.title}</h2>
                  <p className="mt-4 text-white/65">{e.description}</p>
                  <ul className="mt-6 space-y-3">
                    {e.highlights.map((h) => (
                      <li key={h.title}>
                        <Link to={`/destinations/${h.slug}`} className="group flex items-start justify-between gap-4 rounded-2xl border border-white/10 bg-ink-800 p-4 transition hover:border-saffron-500/60">
                          <span><span className="block font-medium">{h.title} <span className="font-normal text-white/40">· {getDestination(h.slug).name}</span></span><span className="mt-1 block text-sm text-white/60">{h.description}</span></span>
                          <ArrowRight size={16} className="mt-1 shrink-0 text-white/40 transition group-hover:translate-x-1 group-hover:text-saffron-400" aria-hidden="true" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-6 text-sm text-white/50">Destinations for this: {places.map((p, i) => <span key={p.slug}>{i > 0 && ', '}<Link className="text-saffron-400 hover:underline" to={`/destinations/${p.slug}`}>{p.name}</Link></span>)}</p>
                  <Link to={`/destinations?category=${e.id}`} className="btn-ghost mt-5">See all {places.length} destinations</Link>
                </Reveal>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
