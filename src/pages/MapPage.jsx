import { lazy, Suspense, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import usePageMeta from '../hooks/usePageMeta';
import { destinations } from '../data/destinations';
import CategoryChips from '../components/ui/CategoryChips';
import MapPreviewCard from '../components/map/MapPreviewCard';
import ErrorBoundary from '../components/ErrorBoundary';
import { PageLoader, EmptyState } from '../components/ui/States';

const IndiaMap = lazy(() => import('../components/map/IndiaMap'));

export default function MapPage() {
  usePageMeta('Interactive map', 'Explore destinations across India on an interactive map.');
  const [params, setParams] = useSearchParams();
  const [category, setCategory] = useState('');
  const selected = params.get('focus') || '';

  const list = useMemo(() => (category ? destinations.filter((d) => d.categories.includes(category)) : destinations), [category]);
  const dest = destinations.find((d) => d.slug === selected);
  const select = (slug) => setParams(slug ? { focus: slug } : {}, { replace: true });

  return (
    <div className="px-0 pb-0 pt-24 lg:pt-28">
      <div className="container-page">
        <h1 className="font-display text-4xl sm:text-5xl">Interactive map</h1>
        <p className="mt-2 text-white/60">Select a marker or a place in the list to preview it.</p>
        <div className="mt-5"><CategoryChips value={category} onChange={setCategory} label="Filter markers by category" /></div>
      </div>
      <div className="container-page mt-6 grid gap-6 pb-10 lg:grid-cols-[320px_1fr]">
        <div className="order-2 max-h-[560px] overflow-y-auto rounded-3xl border border-white/10 bg-ink-800 p-2 lg:order-1">
          {list.length === 0 && <EmptyState title="No places" message="No destinations match this category." />}
          <ul aria-label="Destinations">
            {list.map((d) => (
              <li key={d.slug}>
                <button type="button" onClick={() => select(d.slug)} aria-pressed={d.slug === selected}
                  className={`w-full rounded-2xl px-4 py-3 text-left transition ${d.slug === selected ? 'bg-saffron-500 text-black' : 'hover:bg-white/5'}`}>
                  <span className="block font-medium">{d.name}</span><span className={`block text-xs ${d.slug === selected ? 'text-black/70' : 'text-white/50'}`}>{d.state}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
        <div className="relative order-1 h-[60vh] min-h-[420px] overflow-hidden rounded-3xl border border-white/10 lg:order-2 lg:h-[620px]">
          <ErrorBoundary>
            <Suspense fallback={<PageLoader label="Loading map" />}>
              <IndiaMap destinations={list} selectedSlug={selected} onSelect={select} className="h-full w-full" />
            </Suspense>
          </ErrorBoundary>
          {dest && list.some((d) => d.slug === dest.slug) && <div className="absolute inset-x-3 bottom-3 z-[400] max-w-xl"><MapPreviewCard destination={dest} onClose={() => select('')} /></div>}
        </div>
      </div>
    </div>
  );
}
