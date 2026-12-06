import { Link } from 'react-router-dom';
import { ArrowRight, X } from 'lucide-react';
import LazyImage from '../ui/LazyImage';

export default function MapPreviewCard({ destination: d, onClose }) {
  return (
    <div className="flex gap-4 rounded-2xl border border-white/10 bg-ink-800/95 p-3 shadow-2xl backdrop-blur-xl">
      <LazyImage src={d.images.hero.src} alt={d.images.hero.alt} className="h-24 w-28 shrink-0 rounded-xl sm:h-28 sm:w-36" />
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          <div><h3 className="font-display text-2xl leading-tight">{d.name}</h3><p className="text-xs text-white/50">{d.state}</p></div>
          {onClose && <button type="button" onClick={onClose} aria-label="Close preview" className="text-white/50 hover:text-white"><X size={16} aria-hidden="true" /></button>}
        </div>
        <p className="mt-1 line-clamp-2 text-sm text-white/65">{d.shortDescription}</p>
        <Link to={`/destinations/${d.slug}`} className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-saffron-400 hover:underline">View details <ArrowRight size={14} aria-hidden="true" /></Link>
      </div>
    </div>
  );
}
