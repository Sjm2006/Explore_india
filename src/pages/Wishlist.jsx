import { Link } from 'react-router-dom';
import { Heart, Trash2 } from 'lucide-react';
import usePageMeta from '../hooks/usePageMeta';
import { useWishlist } from '../context/WishlistContext';
import { destinations } from '../data/destinations';
import DestinationCard from '../components/DestinationCard';
import { EmptyState } from '../components/ui/States';

export default function Wishlist() {
  usePageMeta('Wishlist', 'Your saved destinations.');
  const { slugs, clear } = useWishlist();
  const saved = slugs.map((s) => destinations.find((d) => d.slug === s)).filter(Boolean);
  return (
    <div className="container-page pb-8 pt-32">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div><p className="eyebrow mb-3">Wishlist</p><h1 className="font-display text-5xl sm:text-6xl">Saved destinations</h1></div>
        {saved.length > 0 && <button type="button" onClick={clear} className="btn-ghost"><Trash2 size={16} aria-hidden="true" />Clear all</button>}
      </div>
      {saved.length === 0 ? (
        <EmptyState icon={Heart} title="Nothing saved yet" message="Tap the heart on any destination to keep it here. Your list is stored in this browser only."
          action={<Link to="/destinations" className="btn-primary">Browse destinations</Link>} />
      ) : (
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{saved.map((d) => <li key={d.slug}><DestinationCard destination={d} /></li>)}</ul>
      )}
    </div>
  );
}
