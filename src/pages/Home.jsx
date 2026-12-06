import usePageMeta from '../hooks/usePageMeta';
import HomeHero from '../components/home/HomeHero';
import FeaturedDestinations from '../components/home/FeaturedDestinations';
import ExperiencesGrid from '../components/home/ExperiencesGrid';
import StoriesSection from '../components/home/StoriesSection';
import MapPreview from '../components/home/MapPreview';
import GalleryPreview from '../components/home/GalleryPreview';
import ExploreCta from '../components/home/ExploreCta';

export default function Home() {
  usePageMeta('', 'Explore India: discover 12 destinations across India, from Kashmir to the Andaman Islands.');
  return (
    <>
      <HomeHero />
      <FeaturedDestinations />
      <ExperiencesGrid />
      <StoriesSection />
      <MapPreview />
      <GalleryPreview />
      <ExploreCta />
    </>
  );
}
