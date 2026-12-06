import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { getDestination } from '../../data/destinations';
import LazyImage from '../ui/LazyImage';

export default function ExploreCta() {
  const bg = getDestination('andaman-and-nicobar-islands').images.hero;
  return (
    <section aria-labelledby="cta-title" className="container-page pb-8">
      <div className="relative isolate overflow-hidden rounded-[2rem] px-6 py-20 text-center sm:px-12">
        <LazyImage src={bg.src} alt="" className="absolute inset-0 -z-10 h-full w-full" />
        <div className="absolute inset-0 -z-10 bg-black/55" />
        <h2 id="cta-title" className="font-display text-4xl sm:text-6xl">Ready to choose your <span className="italic text-saffron-300">next trip?</span></h2>
        <p className="mx-auto mt-4 max-w-xl text-white/75">Browse every destination, filter by region or experience and save the ones you love.</p>
        <Link to="/destinations" className="btn-primary mt-8">Explore destinations <ArrowRight size={16} aria-hidden="true" /></Link>
      </div>
    </section>
  );
}
