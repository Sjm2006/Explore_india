import { lazy, Suspense, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import useInView from '../../hooks/useInView';
import { destinations } from '../../data/destinations';
import MapPreviewCard from '../map/MapPreviewCard';
import SectionHeading from '../ui/SectionHeading';
import { PageLoader } from '../ui/States';

const IndiaMap = lazy(() => import('../map/IndiaMap'));

export default function MapPreview() {
  const [ref, inView] = useInView('300px');
  const [selected, setSelected] = useState(null);
  const dest = destinations.find((d) => d.slug === selected);
  return (
    <section aria-labelledby="map-title" className="bg-ink-950 py-24">
      <div className="container-page">
        <SectionHeading id="map-title" eyebrow="Interactive map" title="See how it all fits together" description="Tap a marker to preview a destination, or open the full map to filter by experience." />
        <div ref={ref} className="relative h-[460px] overflow-hidden rounded-3xl border border-white/10">
          {inView ? (
            <Suspense fallback={<PageLoader label="Loading map" />}>
              <IndiaMap destinations={destinations} selectedSlug={selected} onSelect={setSelected} interactive={false} className="h-full w-full" />
            </Suspense>
          ) : <div className="skeleton h-full w-full" />}
          {dest && <div className="absolute inset-x-4 bottom-4 z-[400] max-w-lg"><MapPreviewCard destination={dest} onClose={() => setSelected(null)} /></div>}
        </div>
        <div className="mt-6 text-center"><Link to="/map" className="btn-primary">Open full map <ArrowRight size={16} aria-hidden="true" /></Link></div>
      </div>
    </section>
  );
}
