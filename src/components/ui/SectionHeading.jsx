import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function SectionHeading({ eyebrow, title, description, to, linkLabel, id }) {
  return (
    <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-2xl">
        {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
        <h2 id={id} className="font-display text-4xl leading-[1.05] sm:text-5xl">{title}</h2>
        {description && <p className="mt-4 text-white/60">{description}</p>}
      </div>
      {to && (
        <Link to={to} className="group inline-flex items-center gap-2 text-sm font-medium text-white/80 hover:text-white">
          {linkLabel} <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}
