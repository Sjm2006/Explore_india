import { useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Calendar, Camera, Lightbulb, MapPin, Navigation, Sparkles, Utensils, Compass } from 'lucide-react';
import { getDestination, getRelated } from '../data/destinations';
import { getCategory } from '../data/categories';
import usePageMeta from '../hooks/usePageMeta';
import useScrollParallax from '../hooks/useScrollParallax';
import LazyImage from '../components/ui/LazyImage';
import WishlistButton from '../components/WishlistButton';
import ShareButton from '../components/ShareButton';
import DestinationCard from '../components/DestinationCard';
import Lightbox from '../components/gallery/Lightbox';
import { EmptyState } from '../components/ui/States';
import Reveal from '../components/ui/Reveal';

function Block({ id, icon: Icon, title, children }) {
  return (
    <section id={id} aria-labelledby={`${id}-t`} className="scroll-mt-28 py-10">
      <h2 id={`${id}-t`} className="mb-6 flex items-center gap-3 font-display text-3xl sm:text-4xl"><Icon size={24} className="text-saffron-400" aria-hidden="true" />{title}</h2>
      {children}
    </section>
  );
}

function Detail({ d }) {
  usePageMeta(d.name, d.shortDescription);
  const heroRef = useRef(null);
  const bgRef = useRef(null);
  useScrollParallax(bgRef, heroRef, 14);
  const [lb, setLb] = useState(-1);
  const photos = [d.images.hero, ...d.images.gallery].map((g, i) => ({ id: `${d.slug}-${i}`, src: g.src, alt: g.alt, title: g.caption || d.name, caption: d.name, location: d.state, slug: d.slug }));
  const related = getRelated(d);
  const anchors = [['overview', 'Overview'], ['best-time', 'Best time'], ['attractions', 'Attractions'], ['experiences', 'Experiences'], ['food', 'Food'], ['tips', 'Tips'], ['photos', 'Photos']];

  return (
    <article>
      <header ref={heroRef} className="relative isolate flex min-h-[78svh] items-end overflow-hidden">
        <div ref={bgRef} className="absolute inset-x-0 -top-[8%] -z-10 h-[116%]"><LazyImage src={d.images.hero.src} alt={d.images.hero.alt} priority className="h-full w-full" /></div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink-900 via-ink-900/30 to-black/40" />
        <div className="container-page pb-12 pt-40">
          <nav aria-label="Breadcrumb" className="mb-4 text-sm text-white/60"><Link to="/destinations" className="hover:text-white">Destinations</Link> / <span aria-current="page" className="text-white">{d.name}</span></nav>
          <h1 className="font-display text-5xl leading-none sm:text-7xl">{d.name}</h1>
          <p className="mt-3 flex items-center gap-2 text-white/80"><MapPin size={16} aria-hidden="true" />{d.state}</p>
          <p className="mt-2 max-w-xl text-lg text-white/70">{d.tagline}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <WishlistButton slug={d.slug} name={d.name} variant="full" />
            <ShareButton title={`${d.name} · Explore India`} text={d.shortDescription} path={`/destinations/${d.slug}`} />
            <Link to={`/map?focus=${d.slug}`} className="btn-ghost"><Navigation size={16} aria-hidden="true" />View on map</Link>
          </div>
        </div>
      </header>

      <div className="sticky top-[68px] z-30 border-y border-white/10 bg-ink-900/85 backdrop-blur-md lg:top-[84px]">
        <nav aria-label="On this page" className="container-page flex gap-1 overflow-x-auto py-2 text-sm">
          {anchors.map(([id, label]) => <a key={id} href={`#${id}`} onClick={(e) => { e.preventDefault(); document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); }} className="whitespace-nowrap rounded-full px-4 py-1.5 text-white/70 hover:bg-white/10 hover:text-white">{label}</a>)}
        </nav>
      </div>

      <div className="container-page grid gap-12 py-10 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Block id="overview" icon={Sparkles} title="Overview">
            <div className="space-y-4 text-[17px] leading-relaxed text-white/75">{d.overview.map((p, i) => <p key={i}>{p}</p>)}</div>
            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Categories">
              {d.categories.map((c) => <li key={c}><Link to={`/destinations?category=${c}`} className="chip">{getCategory(c)?.label}</Link></li>)}
            </ul>
          </Block>

          <Block id="best-time" icon={Calendar} title="Best time to visit">
            <p className="mb-6 text-lg text-white/80">{d.bestTime.summary}</p>
            <ul className="grid gap-3 sm:grid-cols-2">
              {d.bestTime.seasons.map((s) => (
                <li key={s.label} className="rounded-2xl border border-white/10 bg-ink-800 p-5">
                  <p className="text-xs uppercase tracking-widest text-saffron-400">{s.months}</p>
                  <h3 className="mt-1 font-display text-2xl">{s.label}</h3>
                  <p className="mt-2 text-sm text-white/60">{s.note}</p>
                </li>
              ))}
            </ul>
          </Block>

          <Block id="attractions" icon={MapPin} title="Major attractions">
            <ol className="space-y-3">
              {d.attractions.map((a, i) => (
                <li key={a.name} className="flex gap-4 rounded-2xl border border-white/10 bg-ink-800 p-5">
                  <span className="font-display text-3xl text-saffron-500/80">{String(i + 1).padStart(2, '0')}</span>
                  <div><h3 className="font-medium">{a.name}</h3><p className="mt-1 text-sm text-white/60">{a.description}</p></div>
                </li>
              ))}
            </ol>
          </Block>

          <Block id="experiences" icon={Compass} title="Experiences">
            <ul className="grid gap-3 sm:grid-cols-2">
              {d.experiences.map((e) => <li key={e.title} className="rounded-2xl border border-white/10 bg-ink-800 p-5"><h3 className="font-medium">{e.title}</h3><p className="mt-1 text-sm text-white/60">{e.description}</p></li>)}
            </ul>
          </Block>

          <Block id="food" icon={Utensils} title="Local food to try">
            <ul className="grid gap-3 sm:grid-cols-2">
              {d.food.map((f) => <li key={f.name} className="rounded-2xl border border-white/10 bg-ink-800 p-5"><h3 className="font-display text-2xl">{f.name}</h3><p className="mt-1 text-sm text-white/60">{f.description}</p></li>)}
            </ul>
          </Block>

          <Block id="tips" icon={Lightbulb} title="Travel tips">
            <ul className="space-y-3">
              {d.tips.map((t) => <li key={t} className="flex gap-3 text-white/75"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-saffron-500" aria-hidden="true" />{t}</li>)}
            </ul>
          </Block>

          <Block id="photos" icon={Camera} title="Photography">
            <ul className="grid grid-cols-2 gap-3">
              {photos.map((p, i) => (
                <li key={p.id} className={i === 0 ? 'col-span-2' : ''}>
                  <button type="button" onClick={() => setLb(i)} aria-label={`Open image: ${p.alt}`} className="group block w-full overflow-hidden rounded-2xl">
                    <LazyImage src={p.src} alt={p.alt} className={`w-full ${i === 0 ? 'aspect-[16/8]' : 'aspect-[4/3]'}`} imgClassName="transition-transform duration-700 group-hover:scale-105" />
                  </button>
                </li>
              ))}
            </ul>
          </Block>
        </div>

        <aside aria-label="Quick facts" className="lg:sticky lg:top-40 lg:self-start">
          <Reveal className="rounded-3xl border border-white/10 bg-ink-800 p-6">
            <h2 className="font-display text-2xl">Quick facts</h2>
            <dl className="mt-4 space-y-4 text-sm">
              <div><dt className="text-white/50">State / UT</dt><dd>{d.state}</dd></div>
              <div><dt className="text-white/50">Region</dt><dd>{d.region}</dd></div>
              <div><dt className="text-white/50">Best time</dt><dd>{d.bestTime.summary}</dd></div>
              <div><dt className="text-white/50">Coordinates</dt><dd>{d.coordinates.lat.toFixed(3)}°N, {d.coordinates.lng.toFixed(3)}°E</dd></div>
            </dl>
            <Link to={`/map?focus=${d.slug}`} className="btn-primary mt-6 w-full"><Navigation size={16} aria-hidden="true" />Show on map</Link>
          </Reveal>
        </aside>
      </div>

      <section aria-labelledby="related-t" className="container-page py-16">
        <h2 id="related-t" className="mb-8 font-display text-4xl">You might also like</h2>
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{related.map((r) => <li key={r.slug}><DestinationCard destination={r} /></li>)}</ul>
      </section>

      {lb >= 0 && <Lightbox items={photos} index={lb} onIndex={setLb} onClose={() => setLb(-1)} />}
    </article>
  );
}

export default function DestinationDetail() {
  const { slug } = useParams();
  const d = getDestination(slug);
  usePageMeta(d ? '' : 'Destination not found');
  if (!d) {
    return (
      <div className="pt-32">
        <EmptyState heading="h1" title="Destination not found" message={`We couldn’t find “${slug}”. It may have been moved or mistyped.`}
          action={<Link to="/destinations" className="btn-primary">Browse all destinations</Link>} />
      </div>
    );
  }
  return <Detail key={d.slug} d={d} />;
}
