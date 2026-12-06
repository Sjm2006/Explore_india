import { destinations } from './destinations';

// Every destination hero + gallery image, flattened for the Gallery page.
export const galleryItems = destinations.flatMap((d) => [
  { id: `${d.slug}-hero`, src: d.images.hero.src, alt: d.images.hero.alt, title: d.name, caption: d.tagline, category: d.categories[0], slug: d.slug, location: d.state },
  ...d.images.gallery.map((g, i) => ({
    id: `${d.slug}-g${i + 1}`, src: g.src, alt: g.alt, title: g.caption, caption: d.name, category: g.category, slug: d.slug, location: d.state,
  })),
]);
