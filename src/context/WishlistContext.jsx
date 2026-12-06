import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { readJSON, writeJSON } from '../utils/storage';

const KEY = 'explore-india:wishlist:v1';
const WishlistContext = createContext(null);

export function WishlistProvider({ children }) {
  const [slugs, setSlugs] = useState(() => {
    const v = readJSON(KEY, []);
    return Array.isArray(v) ? v : [];
  });

  useEffect(() => { writeJSON(KEY, slugs); }, [slugs]);

  // keep multiple tabs in sync
  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === KEY) {
        const v = readJSON(KEY, []);
        setSlugs(Array.isArray(v) ? v : []);
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const toggle = useCallback((slug) => {
    setSlugs((cur) => (cur.includes(slug) ? cur.filter((s) => s !== slug) : [...cur, slug]));
  }, []);
  const clear = useCallback(() => setSlugs([]), []);
  const has = useCallback((slug) => slugs.includes(slug), [slugs]);

  const value = useMemo(() => ({ slugs, toggle, clear, has, count: slugs.length }), [slugs, toggle, clear, has]);
  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

export const useWishlist = () => {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error('useWishlist must be used inside WishlistProvider');
  return ctx;
};
