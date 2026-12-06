import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Compass, Heart, Menu } from 'lucide-react';
import { NAV_LINKS } from '../utils/constants';
import { useWishlist } from '../context/WishlistContext';
import MobileNav from './MobileNav';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { count } = useWishlist();
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${scrolled ? 'bg-ink-900/70 backdrop-blur-md' : 'bg-transparent'}`}>
        <div className="mx-auto flex max-w-[1500px] items-center justify-between px-5 py-4 sm:px-8 lg:px-10 lg:py-6">
          <Link to="/" className="flex items-center gap-2 text-[17px] font-semibold tracking-tight" aria-label="Explore India home">
            <Compass size={20} className="text-saffron-500" aria-hidden="true" /> Explore India
          </Link>
          <nav aria-label="Primary" className="liquid-glass hidden items-center gap-1 rounded-full p-2 lg:flex">
            {NAV_LINKS.map((l) => (
              <NavLink key={l.to} to={l.to}
                className={({ isActive }) => `rounded-full px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.12em] transition-colors duration-200 ${isActive ? 'bg-white/15 text-white' : 'text-white/80 hover:text-white'}`}>
                {l.label}
              </NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Link to="/wishlist" aria-label={`Wishlist, ${count} saved`} className="liquid-glass relative grid h-11 w-11 place-items-center rounded-full text-white/90 hover:text-white lg:h-auto lg:w-auto lg:gap-2 lg:px-5 lg:py-2.5 lg:grid-flow-col">
              <Heart size={16} aria-hidden="true" className={count ? 'fill-saffron-500 text-saffron-500' : ''} />
              <span className="hidden text-[11px] font-medium uppercase tracking-[0.12em] lg:inline">Wishlist{count ? ` (${count})` : ''}</span>
            </Link>
            <button type="button" className="liquid-glass grid h-11 w-11 place-items-center rounded-full lg:hidden" aria-label="Open menu" aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen(true)}>
              <Menu size={18} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>
      <MobileNav open={open} onClose={() => setOpen(false)} />
    </>
  );
}
