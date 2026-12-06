import { Link } from 'react-router-dom';
import { galleryItems } from '../../data/gallery';
import LazyImage from '../ui/LazyImage';
import SectionHeading from '../ui/SectionHeading';
import Reveal from '../ui/Reveal';

const ids = ['ladakh-g2', 'jaipur-g2', 'kerala-g1', 'goa-g2', 'hampi-g1', 'sikkim-g1'];
const picks = ids.map((id) => galleryItems.find((g) => g.id === id));

export default function GalleryPreview() {
  return (
    <section aria-labelledby="gal-title" className="container-page py-24">
      <SectionHeading id="gal-title" eyebrow="Gallery" title="Landscapes at a glance" description="A preview of the artwork collection. Browse all of it by category." to="/gallery" linkLabel="Open gallery" />
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
        {picks.map((g, i) => (
          <li key={g.id} className={i === 0 ? 'col-span-2 row-span-2 md:col-span-1' : ''}>
            <Reveal delay={i * 0.05}>
              <Link to="/gallery" className="group relative block overflow-hidden rounded-2xl">
                <LazyImage src={g.src} alt={g.alt} className={`w-full ${i === 0 ? 'aspect-[4/3] md:aspect-[3/4]' : 'aspect-[4/3]'}`} imgClassName="transition-transform duration-700 group-hover:scale-105" />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-3 text-xs text-white/90">{g.title}</span>
              </Link>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
