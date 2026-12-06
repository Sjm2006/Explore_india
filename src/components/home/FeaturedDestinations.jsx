import { destinations } from '../../data/destinations';
import DestinationCard from '../DestinationCard';
import SectionHeading from '../ui/SectionHeading';
import Reveal from '../ui/Reveal';

const picks = ['ladakh', 'udaipur', 'meghalaya', 'andaman-and-nicobar-islands', 'sikkim', 'rishikesh'].map((s) => destinations.find((d) => d.slug === s));

export default function FeaturedDestinations() {
  return (
    <section id="featured" aria-labelledby="featured-title" className="container-page scroll-mt-20 py-24">
      <SectionHeading id="featured-title" eyebrow="Featured destinations" title="Places worth the journey" description="A few places to start with, from high deserts to coral islands." to="/destinations" linkLabel="All destinations" />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {picks.map((d, i) => <Reveal key={d.slug} delay={(i % 3) * 0.08}><DestinationCard destination={d} /></Reveal>)}
      </div>
    </section>
  );
}
