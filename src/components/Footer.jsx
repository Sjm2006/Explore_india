import { Link } from 'react-router-dom';
import { Compass } from 'lucide-react';
import { NAV_LINKS, SITE } from '../utils/constants';
import { destinations } from '../data/destinations';

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-white/10 bg-ink-950">
      <div className="container-page grid gap-10 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="flex items-center gap-2 text-lg font-semibold"><Compass size={20} className="text-saffron-500" aria-hidden="true" /> {SITE.name}</p>
          <p className="mt-3 font-display text-2xl italic text-white/70">{SITE.tagline}</p>
          <p className="mt-4 max-w-md text-sm text-white/50">A frontend-only travel discovery guide. Always check current conditions, permits and opening times before you travel.</p>
        </div>
        <nav aria-label="Footer">
          <h2 className="eyebrow mb-4">Explore</h2>
          <ul className="space-y-2 text-sm text-white/70">
            {NAV_LINKS.map((l) => <li key={l.to}><Link className="hover:text-white" to={l.to}>{l.label}</Link></li>)}
            <li><Link className="hover:text-white" to="/wishlist">Wishlist</Link></li>
          </ul>
        </nav>
        <nav aria-label="Popular destinations">
          <h2 className="eyebrow mb-4">Popular</h2>
          <ul className="space-y-2 text-sm text-white/70">
            {destinations.filter((d) => d.featured).slice(0, 6).map((d) => <li key={d.slug}><Link className="hover:text-white" to={`/destinations/${d.slug}`}>{d.name}</Link></li>)}
          </ul>
        </nav>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-white/40">
        © {new Date().getFullYear()} Explore India. Map data © OpenStreetMap contributors.
      </div>
    </footer>
  );
}
