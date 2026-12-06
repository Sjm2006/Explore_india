import { Link } from 'react-router-dom';
import { Compass, Heart, Map, Search } from 'lucide-react';
import usePageMeta from '../hooks/usePageMeta';
import { destinations } from '../data/destinations';

const offers = [
  { icon: Search, title: 'Search and filter', text: 'Find places by name, state, attraction, region or type of trip.' },
  { icon: Compass, title: 'Destination guides', text: 'Overview, best time to visit, attractions, food and practical tips for each place.' },
  { icon: Map, title: 'Interactive map', text: 'See where destinations sit across the country and preview them on the map.' },
  { icon: Heart, title: 'Personal wishlist', text: 'Save favourites in your browser. Nothing is sent to a server.' },
];

export default function About() {
  usePageMeta('About', 'About Explore India, a frontend-only travel discovery guide.');
  return (
    <div className="container-page pb-8 pt-32">
      <p className="eyebrow mb-3">About</p>
      <h1 className="max-w-3xl font-display text-5xl sm:text-6xl">Discover India, <span className="italic text-white/60">Beyond the Ordinary.</span></h1>
      <div className="mt-8 max-w-2xl space-y-4 text-lg leading-relaxed text-white/70">
        <p>Explore India is a travel discovery guide to {destinations.length} destinations across the country, from the lakes of Kashmir to the reefs of the Andaman Islands.</p>
        <p>The aim is simple: help you decide where to go, when to go and what to do there. It is a frontend-only project, with no accounts, bookings or payments.</p>
      </div>
      <h2 className="mt-16 font-display text-3xl">What you can do here</h2>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2">
        {offers.map(({ icon: Icon, title, text }) => (
          <li key={title} className="rounded-3xl border border-white/10 bg-ink-800 p-6"><Icon className="mb-4 text-saffron-400" aria-hidden="true" /><h3 className="font-display text-2xl">{title}</h3><p className="mt-2 text-sm text-white/60">{text}</p></li>
        ))}
      </ul>
      <h2 className="mt-16 font-display text-3xl">A note on content and imagery</h2>
      <div className="mt-4 max-w-2xl space-y-3 text-white/65">
        <p>Descriptions are written as general travel guidance. Opening times, permits, road conditions and festival dates change, so always confirm with official sources before you travel.</p>
        <p>The images on this site are original illustrations that evoke each destination’s landscape; they are not photographs. Map tiles come from OpenStreetMap contributors.</p>
      </div>
      <Link to="/destinations" className="btn-primary mt-10">Start exploring</Link>
    </div>
  );
}
