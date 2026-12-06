import { Link } from 'react-router-dom';
import usePageMeta from '../hooks/usePageMeta';

export default function NotFound() {
  usePageMeta('Page not found');
  return (
    <div className="grid min-h-[80vh] place-items-center px-5 pt-24 text-center">
      <div>
        <p className="font-display text-[clamp(96px,22vw,220px)] leading-none text-saffron-500/90">404</p>
        <h1 className="mt-2 font-display text-4xl">This path leads nowhere</h1>
        <p className="mx-auto mt-3 max-w-md text-white/60">The page you’re looking for doesn’t exist or has moved. Let’s get you back on the trail.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3"><Link to="/" className="btn-primary">Back to home</Link><Link to="/destinations" className="btn-ghost">Browse destinations</Link></div>
      </div>
    </div>
  );
}
