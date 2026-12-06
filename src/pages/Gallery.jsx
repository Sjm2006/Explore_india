import { useMemo, useState } from 'react';
import { ImageOff } from 'lucide-react';
import usePageMeta from '../hooks/usePageMeta';
import { galleryItems } from '../data/gallery';
import CategoryChips from '../components/ui/CategoryChips';
import LazyImage from '../components/ui/LazyImage';
import Lightbox from '../components/gallery/Lightbox';
import { EmptyState } from '../components/ui/States';

export default function Gallery() {
  usePageMeta('Gallery', 'A visual gallery of landscapes and places across India, filterable by theme.');
  const [category, setCategory] = useState('');
  const [open, setOpen] = useState(-1);
  const items = useMemo(() => (category ? galleryItems.filter((g) => g.category === category) : galleryItems), [category]);

  return (
    <div className="container-page pb-8 pt-32">
      <p className="eyebrow mb-3">Gallery</p>
      <h1 className="font-display text-5xl sm:text-6xl">India in pictures</h1>
      <p className="mt-4 max-w-2xl text-white/60">Original illustrations inspired by each destination’s landscape. Select an image to view it larger.</p>
      <div className="mt-8"><CategoryChips value={category} onChange={(v) => { setCategory(v); setOpen(-1); }} /></div>
      <p className="mt-6 text-sm text-white/50" role="status" aria-live="polite">{items.length} images</p>

      {items.length === 0 ? (
        <EmptyState icon={ImageOff} title="No images in this category" message="Try another category." action={<button className="btn-primary" onClick={() => setCategory('')}>Show all</button>} />
      ) : (
        <ul className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((g, i) => (
            <li key={g.id}>
              <button type="button" onClick={() => setOpen(i)} aria-label={`Open image: ${g.title}, ${g.caption}`} className="group relative block w-full overflow-hidden rounded-2xl text-left">
                <LazyImage src={g.src} alt={g.alt} className="aspect-[4/3] w-full" imgClassName="transition-transform duration-700 group-hover:scale-105" />
                <span className="absolute inset-x-0 bottom-0 translate-y-2 bg-gradient-to-t from-black/80 to-transparent p-4 opacity-0 transition group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                  <span className="block text-sm font-medium">{g.title}</span><span className="block text-xs text-white/70">{g.caption}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
      {open >= 0 && items[open] && <Lightbox items={items} index={open} onIndex={setOpen} onClose={() => setOpen(-1)} />}
    </div>
  );
}
