import { Mountain, Waves, Landmark, Trees, Flower2, Utensils, Compass, PartyPopper } from 'lucide-react';

export const CATEGORIES = [
  { id: 'mountains', label: 'Mountains & trekking', short: 'Mountains', icon: Mountain },
  { id: 'beaches', label: 'Beaches & islands', short: 'Beaches', icon: Waves },
  { id: 'heritage', label: 'Heritage & architecture', short: 'Heritage', icon: Landmark },
  { id: 'wildlife', label: 'Wildlife & nature', short: 'Wildlife', icon: Trees },
  { id: 'spiritual', label: 'Spiritual journeys', short: 'Spiritual', icon: Flower2 },
  { id: 'food', label: 'Food & culture', short: 'Food', icon: Utensils },
  { id: 'adventure', label: 'Adventure activities', short: 'Adventure', icon: Compass },
  { id: 'festivals', label: 'Festivals & traditions', short: 'Festivals', icon: PartyPopper },
];

export const REGIONS = ['North', 'West', 'South', 'Northeast', 'Islands'];

export const getCategory = (id) => CATEGORIES.find((c) => c.id === id);
