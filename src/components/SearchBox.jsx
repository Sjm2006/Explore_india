import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Search, X } from 'lucide-react';
import { destinations } from '../data/destinations';
import { searchDestinations } from '../utils/search';

/**
 * Accessible combobox. With `onQuery`, Enter / the button applies the query in place (used on the
 * Destinations page); otherwise it navigates to /destinations?q=…
 */
export default function SearchBox({ initialValue = '', onQuery, placeholder = 'Search Kashmir, Goa, Hampi…', variant = 'hero', autoFocus = false }) {
  const [value, setValue] = useState(initialValue);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const navigate = useNavigate();
  const listId = useId();
  const wrapRef = useRef(null);

  useEffect(() => setValue(initialValue), [initialValue]);
  const results = useMemo(() => (value.trim() ? searchDestinations(destinations, value, 6) : []), [value]);

  useEffect(() => {
    const onDoc = (e) => { if (!wrapRef.current?.contains(e.target)) setOpen(false); };
    document.addEventListener('pointerdown', onDoc);
    return () => document.removeEventListener('pointerdown', onDoc);
  }, []);

  const submit = (e) => {
    e?.preventDefault();
    if (active >= 0 && results[active]) { navigate(`/destinations/${results[active].slug}`); return; }
    setOpen(false);
    if (onQuery) onQuery(value.trim());
    else navigate(value.trim() ? `/destinations?q=${encodeURIComponent(value.trim())}` : '/destinations');
  };
  const onKeyDown = (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setOpen(true); setActive((a) => (a + 1) % Math.max(results.length, 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActive((a) => (a <= 0 ? results.length - 1 : a - 1)); }
    else if (e.key === 'Escape') { setOpen(false); setActive(-1); }
  };
  const showList = open && value.trim().length > 0;

  return (
    <div ref={wrapRef} className="relative w-full">
      <form role="search" onSubmit={submit} className={`flex items-center gap-2 rounded-full ${variant === 'hero' ? 'liquid-glass bg-black/20 p-2 pl-5' : 'border border-white/10 bg-white/5 p-1.5 pl-4'}`}>
        <Search size={18} className="shrink-0 text-white/60" aria-hidden="true" />
        <input type="text" role="combobox" aria-expanded={showList} aria-controls={listId} aria-autocomplete="list"
          aria-activedescendant={active >= 0 ? `${listId}-${active}` : undefined} aria-label="Search destinations"
          autoFocus={autoFocus} autoComplete="off" value={value} placeholder={placeholder}
          onChange={(e) => { setValue(e.target.value); setOpen(true); setActive(-1); }} onFocus={() => setOpen(true)} onKeyDown={onKeyDown}
          className="min-w-0 flex-1 bg-transparent py-2 text-[15px] text-white placeholder:text-white/40 focus:outline-none" />
        {value && (
          <button type="button" aria-label="Clear search" onClick={() => { setValue(''); setActive(-1); onQuery?.(''); }} className="grid h-8 w-8 place-items-center rounded-full text-white/60 hover:text-white"><X size={16} aria-hidden="true" /></button>
        )}
        <button type="submit" className="rounded-full bg-white px-5 py-2.5 text-[13px] font-medium text-black transition hover:bg-saffron-300">Search</button>
      </form>
      {showList && (
        <ul id={listId} role="listbox" aria-label="Destination suggestions" className="absolute inset-x-0 top-full z-30 mt-2 overflow-hidden rounded-2xl border border-white/10 bg-ink-800/95 shadow-2xl backdrop-blur-xl">
          {results.length === 0 && <li className="px-5 py-4 text-sm text-white/60">No destinations match “{value}”. Try a state, region or attraction.</li>}
          {results.map((d, i) => (
            <li key={d.slug} id={`${listId}-${i}`} role="option" aria-selected={i === active}
              onMouseEnter={() => setActive(i)} onMouseDown={(e) => e.preventDefault()} onClick={() => navigate(`/destinations/${d.slug}`)}
              className={`flex cursor-pointer items-center gap-3 px-5 py-3 text-left ${i === active ? 'bg-white/10' : ''}`}>
              <MapPin size={16} className="shrink-0 text-saffron-400" aria-hidden="true" />
              <span><span className="block text-sm font-medium">{d.name}</span><span className="block text-xs text-white/50">{d.state} · {d.region}</span></span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
