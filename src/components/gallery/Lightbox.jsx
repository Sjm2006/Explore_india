import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Maximize2, Minimize2, X } from 'lucide-react';

export default function Lightbox({ items, index, onClose, onIndex }) {
  const ref = useRef(null);
  const closeRef = useRef(null);
  const touchX = useRef(null);
  const [full, setFull] = useState(false);
  const item = items[index];
  const count = items.length;

  const prev = useCallback(() => onIndex((index - 1 + count) % count), [index, count, onIndex]);
  const next = useCallback(() => onIndex((index + 1) % count), [index, count, onIndex]);

  useEffect(() => {
    const opener = document.activeElement;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => { document.body.style.overflow = ''; opener?.focus?.(); if (document.fullscreenElement) document.exitFullscreen?.(); };
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape' && !document.fullscreenElement) onClose();
      else if (e.key === 'ArrowLeft') prev();
      else if (e.key === 'ArrowRight') next();
      else if (e.key === 'Tab') {
        const f = ref.current.querySelectorAll('a,button');
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose, prev, next]);

  useEffect(() => {
    const onFs = () => setFull(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', onFs);
    return () => document.removeEventListener('fullscreenchange', onFs);
  }, []);

  // preload neighbours
  useEffect(() => {
    [items[(index + 1) % count], items[(index - 1 + count) % count]].forEach((n) => { const i = new Image(); i.src = n.src; });
  }, [index, items, count]);

  const toggleFull = () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else ref.current?.requestFullscreen?.().catch(() => {});
  };
  const btn = 'liquid-glass grid h-11 w-11 place-items-center rounded-full bg-black/40 text-white hover:scale-105 transition';

  return (
    <div ref={ref} role="dialog" aria-modal="true" aria-label={`Image viewer: ${item.title}`} className="fixed inset-0 z-[80] flex flex-col bg-black/95"
      onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => { if (touchX.current == null) return; const dx = e.changedTouches[0].clientX - touchX.current; if (Math.abs(dx) > 50) (dx > 0 ? prev() : next()); touchX.current = null; }}>
      <div className="flex items-center justify-between p-4">
        <p className="text-sm text-white/60" aria-live="polite">{index + 1} / {count}</p>
        <div className="flex gap-2">
          {document.fullscreenEnabled && <button type="button" className={btn} onClick={toggleFull} aria-label={full ? 'Exit full screen' : 'View full screen'}>{full ? <Minimize2 size={18} aria-hidden="true" /> : <Maximize2 size={18} aria-hidden="true" />}</button>}
          <button ref={closeRef} type="button" className={btn} onClick={onClose} aria-label="Close image viewer"><X size={20} aria-hidden="true" /></button>
        </div>
      </div>
      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20">
        <button type="button" className={`${btn} absolute left-3 z-10 sm:left-6`} onClick={prev} aria-label="Previous image"><ChevronLeft aria-hidden="true" /></button>
        <img key={item.id} src={item.src} alt={item.alt} className="max-h-full max-w-full rounded-xl object-contain" />
        <button type="button" className={`${btn} absolute right-3 z-10 sm:right-6`} onClick={next} aria-label="Next image"><ChevronRight aria-hidden="true" /></button>
      </div>
      <div className="flex flex-col items-center gap-1 p-5 text-center">
        <p className="font-display text-2xl">{item.title}</p>
        <p className="text-sm text-white/60">{item.caption} · {item.location}</p>
        <Link to={`/destinations/${item.slug}`} onClick={onClose} className="mt-2 text-sm text-saffron-400 hover:underline">View destination</Link>
      </div>
    </div>
  );
}
