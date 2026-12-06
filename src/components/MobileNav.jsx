import { useEffect, useRef } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Heart, X } from 'lucide-react';
import { NAV_LINKS } from '../utils/constants';

export default function MobileNav({ open, onClose }) {
  const closeRef = useRef(null);
  const panelRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'Tab') {
        const f = panelRef.current.querySelectorAll('a,button');
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = ''; document.removeEventListener('keydown', onKey); prev?.focus?.(); };
  }, [open, onClose]);

  return (
    <div id="mobile-nav" role="dialog" aria-modal="true" aria-label="Menu" aria-hidden={!open} ref={panelRef}
      className={`fixed inset-0 z-[60] bg-ink-950/95 backdrop-blur-xl transition-opacity duration-300 lg:hidden ${open ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
      {...(!open ? { inert: '' } : {})}>
      <div className="flex items-center justify-between px-5 py-4">
        <span className="text-[17px] font-semibold">Explore India</span>
        <button ref={closeRef} type="button" onClick={onClose} aria-label="Close menu" className="liquid-glass grid h-11 w-11 place-items-center rounded-full"><X size={18} aria-hidden="true" /></button>
      </div>
      <nav aria-label="Mobile" className="flex flex-col px-6 pt-8">
        {[{ to: '/', label: 'Home' }, ...NAV_LINKS].map((l) => (
          <NavLink key={l.to} to={l.to} end={l.to === '/'} onClick={onClose}
            className={({ isActive }) => `border-b border-white/10 py-4 font-display text-4xl ${isActive ? 'text-saffron-400' : 'text-white'}`}>{l.label}</NavLink>
        ))}
        <Link to="/wishlist" onClick={onClose} className="mt-8 inline-flex items-center gap-2 text-white/70"><Heart size={16} aria-hidden="true" /> My wishlist</Link>
      </nav>
    </div>
  );
}
