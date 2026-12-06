import { Link } from 'react-router-dom';
import { AlertTriangle, Loader2, SearchX } from 'lucide-react';

export function PageLoader({ label = 'Loading' }) {
  return (
    <div role="status" className="grid min-h-[60vh] place-items-center text-white/60">
      <div className="flex flex-col items-center gap-3"><Loader2 className="animate-spin" size={28} aria-hidden="true" /><span className="text-sm">{label}…</span></div>
    </div>
  );
}

export function EmptyState({ icon: Icon = SearchX, title, message, action, heading: H = 'h2' }) {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center px-4 py-16 text-center">
      <span className="mb-5 grid h-14 w-14 place-items-center rounded-full bg-white/5 text-saffron-400"><Icon size={26} aria-hidden="true" /></span>
      <H className="font-display text-3xl">{title}</H>
      {message && <p className="mt-3 text-white/60">{message}</p>}
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}

export function ErrorState({ title = 'Something went wrong', message = 'This section failed to load. You can try again or head back home.', onRetry }) {
  return (
    <div role="alert" className="mx-auto flex min-h-[60vh] max-w-md flex-col items-center justify-center px-4 py-24 text-center">
      <span className="mb-5 grid h-14 w-14 place-items-center rounded-full bg-red-500/10 text-red-400"><AlertTriangle size={26} aria-hidden="true" /></span>
      <h2 className="font-display text-3xl">{title}</h2>
      <p className="mt-3 text-white/60">{message}</p>
      <div className="mt-6 flex gap-3">
        {onRetry && <button onClick={onRetry} className="btn-primary">Try again</button>}
        <Link to="/" className="btn-ghost">Go home</Link>
      </div>
    </div>
  );
}
