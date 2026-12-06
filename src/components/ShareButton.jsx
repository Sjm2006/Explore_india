import { Share2 } from 'lucide-react';
import { shareContent } from '../utils/share';
import { useToast } from '../context/ToastContext';

export default function ShareButton({ title, text, path, className = '' }) {
  const notify = useToast();
  const onClick = async () => {
    const result = await shareContent({ title, text, url: new URL(path, window.location.origin).href });
    if (result === 'copied') notify('Link copied to clipboard');
    else if (result === 'failed') notify('Sharing is not available. Copy the address bar link instead.');
  };
  return (
    <button type="button" onClick={onClick} className={`btn-ghost ${className}`}>
      <Share2 size={16} aria-hidden="true" /> Share
    </button>
  );
}
