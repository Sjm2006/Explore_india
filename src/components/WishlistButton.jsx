import { Heart } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';

export default function WishlistButton({ slug, name, variant = 'icon', className = '' }) {
  const { has, toggle } = useWishlist();
  const notify = useToast();
  const saved = has(slug);
  const onClick = (e) => {
    e.preventDefault(); e.stopPropagation();
    toggle(slug);
    notify(saved ? `${name} removed from your wishlist` : `${name} saved to your wishlist`);
  };
  if (variant === 'full') {
    return (
      <button type="button" onClick={onClick} aria-pressed={saved} className={`btn-ghost ${className}`}>
        <Heart size={16} aria-hidden="true" className={saved ? 'fill-saffron-500 text-saffron-500' : ''} />
        {saved ? 'Saved' : 'Save to wishlist'}
      </button>
    );
  }
  return (
    <button type="button" onClick={onClick} aria-pressed={saved} aria-label={saved ? `Remove ${name} from wishlist` : `Save ${name} to wishlist`}
      className={`liquid-glass grid h-10 w-10 place-items-center rounded-full bg-black/30 text-white transition hover:scale-110 ${className}`}>
      <Heart size={18} aria-hidden="true" key={String(saved)} className={saved ? 'animate-pop fill-saffron-500 text-saffron-500' : ''} />
    </button>
  );
}
