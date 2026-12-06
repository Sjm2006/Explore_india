import { useState } from 'react';
import { ImageOff } from 'lucide-react';

export default function LazyImage({ src, alt, width = 1600, height = 1000, priority = false, className = '', imgClassName = '' }) {
  const [state, setState] = useState('loading');
  return (
    <div className={`relative overflow-hidden bg-ink-800 ${className}`}>
      {state === 'loading' && <div className="skeleton absolute inset-0" aria-hidden="true" />}
      {state === 'error' ? (
        <div role="img" aria-label={alt} className="absolute inset-0 grid place-items-center text-white/30"><ImageOff aria-hidden="true" /></div>
      ) : (
        <img
          src={src} alt={alt} width={width} height={height}
          loading={priority ? 'eager' : 'lazy'} decoding="async" fetchpriority={priority ? 'high' : undefined}
          onLoad={() => setState('loaded')} onError={() => setState('error')}
          className={`h-full w-full object-cover transition-opacity duration-700 ${state === 'loaded' ? 'opacity-100' : 'opacity-0'} ${imgClassName}`}
        />
      )}
    </div>
  );
}
