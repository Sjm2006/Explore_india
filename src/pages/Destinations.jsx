import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { SearchX } from 'lucide-react';
import usePageMeta from '../hooks/usePageMeta';
import { destinations } from '../data/destinations';
import { REGIONS } from '../data/categories';
import { searchDestinations } from '../utils/search';
import SearchBox from '../components/SearchBox';
import CategoryChips from '../components/ui/CategoryChips';
import DestinationCard from '../components/DestinationCard';
import { EmptyState } from '../components/ui/States';

const SORTS = [
  { id: 'recommended', label: 'Recommended' },
  { id: 'name-asc', label: 'Name (A–Z)' },
  { id: 'name-desc', label: 'Name (Z–A)' },
  { id: 'region', label: 'Region' },
];

export default function Destinations() {
  usePageMeta('Destinations', 'Browse destinations across India and filter by region, category and more.');
  const [params, setParams] = useSearchParams();
  const q = params.get('q') || '';
  const region = params.get('region') || '';
  const category = params.get('category') || '';
  const sort = params.get('sort') || 'recommended';

  const update = (key, value) => {
    const next = new URLSearchParams(params);
    if (value && !(key === 'sort' && value === 'recommended')) next.set(key, value); else next.delete(key);
    setParams(next, { replace: true });
  };

  const list = useMemo(() => {
    let out = q ? searchDestinations(destinations, q) : [...destinations];
    if (region) out = out.filter((d) => d.region === region);
    if (category) out = out.filter((d) => d.categories.includes(category));
    if (sort === 'name-asc') out.sort((a, b) => a.name.localeCompare(b.name));
    else if (sort === 'name-desc') out.sort((a, b) => b.name.localeCompare(a.name));
    else if (sort === 'region') out.sort((a, b) => a.region.localeCompare(b.region) || a.name.localeCompare(b.name));
    return out;
  }, [q, region, category, sort]);

  const filtered = q || region || category;

  return (
    <div className="container-page pb-8 pt-32">
      <p className="eyebrow mb-3">Destinations</p>
      <h1 className="font-display text-5xl sm:text-6xl">Where to next?</h1>
      <p className="mt-4 max-w-2xl text-white/60">Search by place, state or attraction, then narrow by region and the kind of trip you want.</p>

      <div className="mt-8 max-w-2xl"><SearchBox variant="inline" initialValue={q} onQuery={(v) => update('q', v)} placeholder="Search by name, state or attraction" /></div>

      <div className="mt-8 space-y-5">
        <div role="group" aria-label="Filter by region" className="flex flex-wrap gap-2">
          <button type="button" className="chip" aria-pressed={!region} onClick={() => update('region', '')}>All regions</button>
          {REGIONS.map((r) => <button key={r} type="button" className="chip" aria-pressed={region === r} onClick={() => update('region', region === r ? '' : r)}>{r}</button>)}
        </div>
        <CategoryChips value={category} onChange={(v) => update('category', v)} allLabel="All categories" />
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-white/60" role="status" aria-live="polite">{list.length} {list.length === 1 ? 'destination' : 'destinations'}{filtered ? ' found' : ''}</p>
          <div className="flex items-center gap-3">
            <label htmlFor="sort" className="text-sm text-white/60">Sort by</label>
            <select id="sort" value={sort} onChange={(e) => update('sort', e.target.value)} className="rounded-full border border-white/10 bg-ink-800 px-4 py-2 text-sm text-white">
              {SORTS.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
            </select>
            {filtered && <button type="button" onClick={() => setParams({}, { replace: true })} className="text-sm text-saffron-400 hover:underline">Clear filters</button>}
          </div>
        </div>
      </div>

      {list.length === 0 ? (
        <EmptyState icon={SearchX} title="No destinations found" message="Nothing matches those filters. Try a different search, region or category."
          action={<button type="button" className="btn-primary" onClick={() => setParams({}, { replace: true })}>Reset filters</button>} />
      ) : (
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((d) => <li key={d.slug}><DestinationCard destination={d} /></li>)}
        </ul>
      )}
      <p className="mt-12 text-center text-sm text-white/40">Looking for something visual? <Link to="/map" className="text-saffron-400 hover:underline">Try the map</Link>.</p>
    </div>
  );
}
