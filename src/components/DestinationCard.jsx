import { Link } from 'react-router-dom';
import { MapPin } from 'lucide-react';
import LazyImage from './ui/LazyImage';
import WishlistButton from './WishlistButton';
import { getCategory } from '../data/categories';

export default function DestinationCard({ destination: d, className = '' }) {
  return (
    <article className={`group relative overflow-hidden rounded-3xl border border-white/10 bg-ink-800 transition duration-300 hover:-translate-y-1 hover:border-white/25 ${className}`}>
      <div className="relative aspect-[4/3] overflow-hidden">
        <LazyImage src={d.images.hero.src} alt={d.images.hero.alt} className="h-full w-full" imgClassName="transition-transform duration-700 group-hover:scale-105" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-900/70 via-transparent to-transparent" />
        <WishlistButton slug={d.slug} name={d.name} className="absolute right-4 top-4 z-10" />
        <span className="absolute bottom-4 left-4 inline-flex items-center gap-1 rounded-full bg-black/40 px-3 py-1 text-xs backdrop-blur"><MapPin size={12} aria-hidden="true" />{d.region}</span>
      </div>
      <div className="p-5">
        <h3 className="font-display text-3xl leading-tight">
          <Link to={`/destinations/${d.slug}`} className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none">{d.name}</Link>
        </h3>
        <p className="mt-0.5 text-xs text-white/50">{d.state}</p>
        <p className="mt-3 line-clamp-3 text-sm text-white/65">{d.shortDescription}</p>
        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Categories">
          {d.categories.slice(0, 3).map((c) => <li key={c} className="rounded-full border border-white/10 px-2.5 py-0.5 text-[11px] text-white/60">{getCategory(c)?.short}</li>)}
        </ul>
      </div>
    </article>
  );
}
