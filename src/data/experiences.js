// Long-form content for the Experiences page. `id` matches a category id.
// `cover` points at a gallery image from the featured destination.
import { getDestination } from './destinations';

const cover = (slug, i = 0) => getDestination(slug).images.gallery[i];

export const experiences = [
  {
    id: 'mountains', title: 'Mountains and trekking',
    summary: 'High passes, glacial lakes and Himalayan trails.',
    description: 'India’s northern and northeastern ranges offer everything from gentle valley walks to multi-day treks past alpine lakes. Season matters: many routes are only open in summer or autumn.',
    cover: cover('ladakh', 1),
    highlights: [
      { title: 'Kashmir Great Lakes trek', slug: 'kashmir', description: 'A multi-day summer route linking alpine lakes between Sonamarg and Naranag.' },
      { title: 'Stok Kangri and Markha Valley', slug: 'ladakh', description: 'Popular Ladakh treks for acclimatised and experienced hikers.' },
      { title: 'Goecha La', slug: 'sikkim', description: 'A classic trek with close views of Kanchenjunga.' },
    ],
  },
  {
    id: 'beaches', title: 'Beaches and islands',
    summary: 'Palm-lined shores, reefs and quiet coves.',
    description: 'From the Konkan coast to the Bay of Bengal, India’s beaches range from lively shack-lined bays to nearly empty stretches of sand and coral.',
    cover: cover('andaman-and-nicobar-islands', 0),
    highlights: [
      { title: 'Palolem and Agonda', slug: 'goa', description: 'Quiet crescent beaches in South Goa.' },
      { title: 'Radhanagar Beach', slug: 'andaman-and-nicobar-islands', description: 'A broad white-sand beach on Havelock Island.' },
      { title: 'Varkala cliff', slug: 'kerala', description: 'A cliff-top beach with sea views and cafés.' },
    ],
  },
  {
    id: 'heritage', title: 'Heritage and architecture',
    summary: 'Forts, palaces, temples and ruined capitals.',
    description: 'Centuries of dynasties have left India with forts, stepwells, temples and palaces. Visit early in the day for better light and fewer crowds.',
    cover: cover('jaipur', 0),
    highlights: [
      { title: 'Amer Fort and the Walled City', slug: 'jaipur', description: 'Sandstone ramparts and a UNESCO-listed planned city.' },
      { title: 'The Vijayanagara ruins', slug: 'hampi', description: 'Temples and royal buildings across a boulder-strewn landscape.' },
      { title: 'City Palace', slug: 'udaipur', description: 'A palace complex above Lake Pichola.' },
      { title: 'Churches of Old Goa', slug: 'goa', description: 'UNESCO-listed Portuguese-era churches.' },
    ],
  },
  {
    id: 'wildlife', title: 'Wildlife and nature',
    summary: 'Rainforests, reserves and coral reefs.',
    description: 'India’s protected landscapes include Western Ghats rainforest, northeastern hill forests and marine parks. Use licensed guides and follow reserve rules.',
    cover: cover('kerala', 1),
    highlights: [
      { title: 'Periyar Tiger Reserve', slug: 'kerala', description: 'Boat rides and guided walks around Periyar Lake.' },
      { title: 'Caves and rainforest', slug: 'meghalaya', description: 'Limestone caves, waterfalls and cloud forest.' },
      { title: 'Marine park snorkelling', slug: 'andaman-and-nicobar-islands', description: 'Coral reefs near Port Blair and Havelock.' },
    ],
  },
  {
    id: 'spiritual', title: 'Spiritual journeys',
    summary: 'Ghats, monasteries and meditation retreats.',
    description: 'Pilgrimage and contemplation run through Indian travel. Dress modestly, remove footwear where asked and ask permission before photographing people at rituals.',
    cover: cover('varanasi', 0),
    highlights: [
      { title: 'Ganga aarti', slug: 'varanasi', description: 'An evening ritual of lamps and chants on the river.' },
      { title: 'Yoga ashrams', slug: 'rishikesh', description: 'Courses and retreats beside the Ganges.' },
      { title: 'Rumtek and Pemayangtse', slug: 'sikkim', description: 'Historic Buddhist monasteries in the hills.' },
      { title: 'Thiksey and Hemis', slug: 'ladakh', description: 'Hilltop gompas with murals and prayer halls.' },
    ],
  },
  {
    id: 'food', title: 'Food and culture',
    summary: 'Regional feasts, street food and craft traditions.',
    description: 'Every region eats differently. Seek out local specialities, eat where the locals queue and learn a few dishes in a cooking class.',
    cover: cover('varanasi', 2),
    highlights: [
      { title: 'Wazwan', slug: 'kashmir', description: 'A multi-course Kashmiri feast with slow-cooked meat dishes.' },
      { title: 'Sadya', slug: 'kerala', description: 'A banana-leaf vegetarian feast central to Onam.' },
      { title: 'Kachori and ghevar', slug: 'jaipur', description: 'Rajasthani snacks and sweets from the old bazaars.' },
      { title: 'Goan seafood', slug: 'goa', description: 'Coconut curries, vindaloo and bebinca.' },
    ],
  },
  {
    id: 'adventure', title: 'Adventure activities',
    summary: 'Rafting, skiing, diving and bouldering.',
    description: 'Adventure sports depend on season and safety rules. Use certified operators, check equipment and follow guides’ instructions.',
    cover: cover('rishikesh', 1),
    highlights: [
      { title: 'White-water rafting', slug: 'rishikesh', description: 'Rapids on the Ganges outside the monsoon.' },
      { title: 'Skiing at Gulmarg', slug: 'kashmir', description: 'Winter skiing and cable-car rides.' },
      { title: 'Scuba diving', slug: 'andaman-and-nicobar-islands', description: 'Try-dives and courses around Havelock.' },
      { title: 'Bouldering', slug: 'hampi', description: 'Granite boulder fields that attract climbers.' },
    ],
  },
  {
    id: 'festivals', title: 'Festivals and traditions',
    summary: 'Seasonal celebrations that shape a place.',
    description: 'Festival dates vary by lunar calendar and local announcements, so always confirm before you book travel around them.',
    cover: cover('udaipur', 1),
    highlights: [
      { title: 'Jaipur Literature Festival', slug: 'jaipur', description: 'A large annual literary gathering, held in January.' },
      { title: 'Dev Deepawali', slug: 'varanasi', description: 'Thousands of lamps light the ghats in November.' },
      { title: 'Onam and boat races', slug: 'kerala', description: 'Harvest celebrations and snake-boat races in late summer.' },
      { title: 'Hemis Festival', slug: 'ladakh', description: 'Masked monastery dances held around the summer months.' },
      { title: 'Carnival', slug: 'goa', description: 'Parades before Lent in February.' },
    ],
  },
];
