import { getDestination } from './destinations';

export const stories = [
  {
    id: 'ghats-first-light', slug: 'varanasi', title: 'First light on the ghats',
    excerpt: 'Before the city wakes, boats drift past the stone steps as bathers, priests and flower-sellers begin their day. Varanasi at dawn is best taken slowly.',
    image: getDestination('varanasi').images.hero,
  },
  {
    id: 'rain-and-roots', slug: 'meghalaya', title: 'Where the rain settles in',
    excerpt: 'In Meghalaya the clouds sit low over the hills, and villagers have grown bridges from living roots. A walk here rewards patience and good shoes.',
    image: getDestination('meghalaya').images.hero,
  },
  {
    id: 'slow-water', slug: 'kerala', title: 'A slow week on the backwaters',
    excerpt: 'Canals, coconut palms and village life seen from the water. Kerala’s backwaters reward travellers who give them time.',
    image: getDestination('kerala').images.gallery[0],
  },
];
