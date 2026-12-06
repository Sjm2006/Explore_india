import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { CATEGORIES } from '../../data/categories';
import { experiences } from '../../data/experiences';
import SectionHeading from '../ui/SectionHeading';
import Reveal from '../ui/Reveal';

export default function ExperiencesGrid() {
  return (
    <section aria-labelledby="exp-title" className="bg-ink-950 py-24">
      <div className="container-page">
        <SectionHeading id="exp-title" eyebrow="Travel experiences" title="Travel the way you like" description="Eight ways to explore India, each linked to places where it shines." to="/experiences" linkLabel="All experiences" />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map(({ id, icon: Icon }, i) => {
            const e = experiences.find((x) => x.id === id);
            return (
              <li key={id}>
                <Reveal delay={(i % 4) * 0.06} className="h-full">
                  <Link to={`/experiences#${id}`} className="group flex h-full flex-col rounded-3xl border border-white/10 bg-ink-800 p-6 transition hover:border-saffron-500/60 hover:bg-ink-700">
                    <span className="mb-10 flex items-center justify-between"><Icon className="text-saffron-400" size={26} aria-hidden="true" /><ArrowUpRight size={18} className="text-white/40 transition group-hover:text-white" aria-hidden="true" /></span>
                    <h3 className="font-display text-2xl leading-tight">{e.title}</h3>
                    <p className="mt-2 text-sm text-white/60">{e.summary}</p>
                  </Link>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
