import { Link } from 'react-router-dom';
import { stories } from '../../data/stories';
import LazyImage from '../ui/LazyImage';
import SectionHeading from '../ui/SectionHeading';
import Reveal from '../ui/Reveal';

export default function StoriesSection() {
  const [lead, ...rest] = stories;
  return (
    <section aria-labelledby="stories-title" className="container-page py-24">
      <SectionHeading id="stories-title" eyebrow="Featured stories" title="Notes from the road" description="Short reads that set the scene before you go." />
      <div className="grid gap-6 lg:grid-cols-5">
        <Reveal className="lg:col-span-3">
          <Link to={`/destinations/${lead.slug}`} className="group relative block overflow-hidden rounded-3xl">
            <LazyImage src={lead.image.src} alt={lead.image.alt} className="aspect-[16/11] w-full" imgClassName="transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
              <h3 className="font-display text-3xl sm:text-5xl">{lead.title}</h3>
              <p className="mt-3 max-w-lg text-sm text-white/75">{lead.excerpt}</p>
            </div>
          </Link>
        </Reveal>
        <div className="flex flex-col gap-6 lg:col-span-2">
          {rest.map((s, i) => (
            <Reveal key={s.id} delay={0.1 * (i + 1)} className="flex-1">
              <Link to={`/destinations/${s.slug}`} className="group flex h-full gap-4 rounded-3xl border border-white/10 bg-ink-800 p-4 transition hover:border-white/25">
                <LazyImage src={s.image.src} alt={s.image.alt} className="h-32 w-28 shrink-0 rounded-2xl sm:w-40" imgClassName="transition-transform duration-700 group-hover:scale-105" />
                <div className="self-center"><h3 className="font-display text-2xl leading-tight">{s.title}</h3><p className="mt-2 line-clamp-3 text-sm text-white/60">{s.excerpt}</p></div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
