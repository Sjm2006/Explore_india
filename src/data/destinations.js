// Single source of truth for destination content. Image paths point at /public/images.
const img = (slug, file) => `/images/destinations/${slug}/${file}.svg`;

const raw = [
  {
    slug: 'kashmir', name: 'Kashmir', state: 'Jammu & Kashmir (Union Territory)', region: 'North', featured: true,
    keywords: ['srinagar', 'dal lake', 'gulmarg', 'pahalgam', 'sonamarg', 'jammu', 'valley'],
    tagline: 'Lakes, Mughal gardens and snow-fed valleys',
    shortDescription: 'A Himalayan valley of houseboats on Dal Lake, terraced Mughal gardens, alpine meadows and winter snow.',
    overview: [
      'The Kashmir Valley sits between the Pir Panjal and the Great Himalayan ranges. Srinagar, its summer capital, is built around Dal Lake, where shikara boats, floating vegetable gardens and wooden houseboats are part of daily life.',
      'Beyond the city lie the meadows of Pahalgam and Sonamarg, the ski slopes of Gulmarg and a long tradition of Persian-influenced gardens, woodcarving, papier-mâché and saffron farming around Pampore.',
    ],
    categories: ['mountains', 'adventure', 'heritage', 'food'],
    coordinates: { lat: 34.0837, lng: 74.7973 },
    bestTime: {
      summary: 'April to October for gardens and meadows; December to February for snow and skiing.',
      seasons: [
        { label: 'Spring', months: 'Mar – May', note: 'Tulip season in Srinagar usually peaks in April; gardens are in bloom.' },
        { label: 'Summer', months: 'Jun – Aug', note: 'Pleasant days, open high-altitude meadows and trekking routes.' },
        { label: 'Autumn', months: 'Sep – Nov', note: 'Crisp air and golden chinar leaves, especially in October.' },
        { label: 'Winter', months: 'Dec – Feb', note: 'Snow in Gulmarg and Pahalgam; very cold in Srinagar.' },
      ],
    },
    attractions: [
      { name: 'Dal Lake & shikara rides', description: 'Glide past floating gardens and houseboats, ideally at sunrise or sunset.' },
      { name: 'Mughal Gardens', description: 'Shalimar Bagh, Nishat Bagh and Chashme Shahi are terraced gardens laid out in the 17th century.' },
      { name: 'Gulmarg', description: 'A high meadow resort known for skiing in winter and flower-covered slopes in summer.' },
      { name: 'Pahalgam', description: 'A pine-fringed valley on the Lidder River, a base for gentle walks and treks.' },
      { name: 'Sonamarg', description: 'A broad valley on the route towards Zoji La, surrounded by glaciers and meadows.' },
    ],
    experiences: [
      { title: 'Houseboat stay', description: 'Spend a night in a carved-cedar houseboat on Dal or Nigeen Lake.' },
      { title: 'Skiing and snow play', description: 'Winter skiing and cable-car rides at Gulmarg.' },
      { title: 'Kashmir Great Lakes trek', description: 'A multi-day summer trek past alpine lakes, typically July to September.' },
      { title: 'Craft shopping', description: 'Look for pashmina, papier-mâché, walnut woodwork and Kashmiri saffron.' },
    ],
    food: [
      { name: 'Wazwan', description: 'A ceremonial multi-course feast, centred on dishes such as rogan josh and goshtaba.' },
      { name: 'Noon chai & kahwa', description: 'Salted pink tea and saffron-spiced green tea with almonds.' },
      { name: 'Dum aloo', description: 'Baby potatoes slow-cooked in a yoghurt and spice gravy.' },
      { name: 'Lavasa & girda bread', description: 'Traditional bakery breads eaten with tea at breakfast.' },
    ],
    tips: [
      'Pack warm layers even in summer; evenings are cool and weather changes fast in the mountains.',
      'Check current travel advisories and road conditions before you go, especially for mountain passes.',
      'Prepaid mobile connections from other states generally do not work in J&K; confirm with your operator.',
      'Carry government photo ID, as it is often asked for at checkpoints and hotels.',
    ],
    heroAlt: 'Illustrated view of a mountain lake with a shikara boat beneath snow-capped peaks, inspired by Dal Lake',
    gallery: [
      { caption: 'Sunrise over a still Himalayan lake', category: 'mountains' },
      { caption: 'Misty snow peaks above pine forest, inspired by Gulmarg', category: 'adventure' },
      { caption: 'A shikara on the lake at sunset', category: 'heritage' },
    ],
  },
  {
    slug: 'ladakh', name: 'Ladakh', state: 'Ladakh (Union Territory)', region: 'North', featured: true,
    keywords: ['leh', 'pangong', 'nubra', 'khardung la', 'zanskar', 'high altitude', 'monastery'],
    tagline: 'High-altitude desert, monasteries and blue lakes',
    shortDescription: 'A cold desert of Buddhist monasteries, mountain passes, turquoise lakes and vast open skies.',
    overview: [
      'Ladakh lies on the Tibetan plateau side of the Himalaya, with Leh at roughly 3,500 metres. Its culture is shaped by Tibetan Buddhism, visible in whitewashed gompas, prayer flags and annual masked dances.',
      'Landscapes range from the Indus Valley to the dunes of Nubra and the high lakes near Pangong. Roads are open mainly in summer, so most travellers visit between late spring and early autumn.',
    ],
    categories: ['mountains', 'adventure', 'spiritual', 'festivals'],
    coordinates: { lat: 34.1526, lng: 77.5771 },
    bestTime: {
      summary: 'June to September, when mountain roads are generally open; winter suits the Chadar trek.',
      seasons: [
        { label: 'Late spring', months: 'May – Jun', note: 'Roads begin opening; cold nights, fewer visitors.' },
        { label: 'Summer', months: 'Jul – Aug', note: 'Warmest period; Hemis festival is usually held around June or July.' },
        { label: 'Early autumn', months: 'Sep – Oct', note: 'Clear skies and fewer crowds as temperatures drop.' },
        { label: 'Winter', months: 'Jan – Feb', note: 'Extreme cold; the frozen Zanskar river is used for the Chadar trek.' },
      ],
    },
    attractions: [
      { name: 'Leh Palace & old town', description: 'A 17th-century palace above the bazaar, with views over the Indus Valley.' },
      { name: 'Thiksey & Hemis monasteries', description: 'Prominent Buddhist monasteries with murals, prayer halls and mountain views.' },
      { name: 'Pangong Tso', description: 'A long high-altitude lake that changes colour through the day; permits are required.' },
      { name: 'Nubra Valley', description: 'Reached via Khardung La; known for Diskit monastery and the dunes at Hunder.' },
      { name: 'Lamayuru', description: 'A monastery set in a moon-like landscape on the road to Kargil.' },
    ],
    experiences: [
      { title: 'Monastery circuit', description: 'Visit gompas around Leh and the Indus Valley, including morning prayers.' },
      { title: 'Trekking', description: 'Routes such as the Markha Valley or the Stok Kangri climb for experienced trekkers.' },
      { title: 'Road trip', description: 'Cross high passes by road from Manali or Srinagar when open.' },
      { title: 'Stargazing', description: 'Clear, dry air gives exceptional night skies away from town lights.' },
    ],
    food: [
      { name: 'Thukpa', description: 'A warming noodle soup with vegetables or meat.' },
      { name: 'Momos', description: 'Steamed or fried dumplings served with chilli sauce.' },
      { name: 'Skyu', description: 'A traditional pasta-and-root-vegetable stew.' },
      { name: 'Butter tea (gur gur chai)', description: 'Salted tea churned with butter, a staple at altitude.' },
    ],
    tips: [
      'Spend your first two days in Leh resting to acclimatise before heading higher.',
      'Some areas, including Pangong and Nubra, require permits; check with the Leh administration.',
      'Drink plenty of water, use sunscreen and avoid alcohol while acclimatising.',
      'Carry cash; ATMs and mobile data are limited outside Leh.',
    ],
    heroAlt: 'Illustrated Ladakhi monastery on a rocky hillside with prayer flags and snow peaks behind',
    gallery: [
      { caption: 'Monastery and prayer flags at sunset', category: 'spiritual' },
      { caption: 'Golden light on high mountain ridges', category: 'mountains' },
      { caption: 'A high-altitude lake at dusk, inspired by Pangong', category: 'adventure' },
    ],
  },
  {
    slug: 'jaipur', name: 'Jaipur', state: 'Rajasthan', region: 'West', featured: true,
    keywords: ['pink city', 'amer', 'amber', 'hawa mahal', 'rajasthan', 'jantar mantar', 'city palace'],
    tagline: 'The Pink City of forts, palaces and bazaars',
    shortDescription: 'Rajasthan’s capital, known for Amer Fort, the City Palace, Hawa Mahal and lively craft bazaars.',
    overview: [
      'Jaipur was founded in 1727 by Maharaja Sawai Jai Singh II and laid out on a planned grid. The Walled City, with its rose-coloured buildings, was inscribed as a UNESCO World Heritage Site in 2019, and the Jantar Mantar observatory in 2010.',
      'Forts crown the surrounding Aravalli hills, while the old bazaars sell block-printed textiles, jewellery, blue pottery and leather footwear.',
    ],
    categories: ['heritage', 'food', 'festivals'],
    coordinates: { lat: 26.9124, lng: 75.7873 },
    bestTime: {
      summary: 'October to March, when days are warm rather than hot.',
      seasons: [
        { label: 'Winter', months: 'Nov – Feb', note: 'Comfortable days and cool evenings; peak travel season.' },
        { label: 'Spring', months: 'Mar', note: 'Warming up; Gangaur festival is typically held around this time.' },
        { label: 'Summer', months: 'Apr – Jun', note: 'Very hot; sightsee early morning or late afternoon.' },
        { label: 'Monsoon', months: 'Jul – Sep', note: 'Occasional rain turns the Aravalli hills green; Teej is celebrated.' },
      ],
    },
    attractions: [
      { name: 'Amer Fort', description: 'A hilltop fort-palace of sandstone and marble above Maota Lake.' },
      { name: 'City Palace', description: 'A palace complex still partly home to the royal family, with museums and courtyards.' },
      { name: 'Hawa Mahal', description: 'The honeycomb-windowed “Palace of Winds”, best photographed in morning light.' },
      { name: 'Jantar Mantar', description: 'An 18th-century astronomical observatory with large masonry instruments.' },
      { name: 'Nahargarh Fort', description: 'A hilltop fort popular for sunset views over the city.' },
    ],
    experiences: [
      { title: 'Bazaar walk', description: 'Browse Johari Bazaar and Bapu Bazaar for jewellery, textiles and footwear.' },
      { title: 'Block-printing workshop', description: 'Learn hand block-printing near Sanganer or Bagru.' },
      { title: 'Heritage stays', description: 'Stay in a restored haveli or palace hotel.' },
      { title: 'Literature festival', description: 'The Jaipur Literature Festival is held each January.' },
    ],
    food: [
      { name: 'Dal baati churma', description: 'Baked wheat balls with lentils and sweet crushed wheat.' },
      { name: 'Pyaaz kachori', description: 'Crisp fried pastry stuffed with spiced onion filling.' },
      { name: 'Laal maas', description: 'A fiery Rajasthani mutton curry coloured with red chillies.' },
      { name: 'Ghevar', description: 'A honeycomb-textured disc sweet, especially eaten around Teej.' },
    ],
    tips: [
      'Start forts early in the day to avoid midday heat and crowds.',
      'Agree on auto-rickshaw or taxi fares before the ride, or use a metered or app-based service.',
      'Bargain politely in bazaars; compare prices before buying gemstones or antiques.',
      'Dress modestly when visiting temples and carry a scarf or cap for sun.',
    ],
    heroAlt: 'Illustrated rose-coloured palace facade with rows of arched windows, inspired by Hawa Mahal',
    gallery: [
      { caption: 'A hilltop fort glowing at sunset', category: 'heritage' },
      { caption: 'Fort walls and domes in daylight', category: 'heritage' },
      { caption: 'The old city facade at dusk', category: 'festivals' },
    ],
  },
  {
    slug: 'udaipur', name: 'Udaipur', state: 'Rajasthan', region: 'West', featured: true,
    keywords: ['city of lakes', 'lake pichola', 'city palace', 'mewar', 'rajasthan', 'jag mandir'],
    tagline: 'The City of Lakes beneath the Aravallis',
    shortDescription: 'A lakeside city of white palaces, havelis and ghats, set among the Aravalli hills.',
    overview: [
      'Udaipur was established in the 16th century as the capital of the Mewar kingdom. Its centrepiece is the City Palace, rising above Lake Pichola, with island palaces such as Jag Mandir and the Lake Palace nearby.',
      'The old town’s narrow lanes lead to temples, miniature-painting studios and rooftop cafés. Historic forts at Kumbhalgarh and Chittorgarh can be visited as day trips.',
    ],
    categories: ['heritage', 'food', 'festivals'],
    coordinates: { lat: 24.5854, lng: 73.7125 },
    bestTime: {
      summary: 'September to March, when lakes are full and the weather is mild.',
      seasons: [
        { label: 'Post-monsoon', months: 'Sep – Oct', note: 'Lakes are full and the hills are green.' },
        { label: 'Winter', months: 'Nov – Feb', note: 'Pleasant days and cool nights.' },
        { label: 'Spring', months: 'Mar – Apr', note: 'Mewar Festival is held in spring; temperatures climb.' },
        { label: 'Summer', months: 'May – Jun', note: 'Hot and dry; lakes are lower.' },
      ],
    },
    attractions: [
      { name: 'City Palace', description: 'A complex of palaces, courtyards and museums overlooking Lake Pichola.' },
      { name: 'Lake Pichola boat ride', description: 'View the ghats and island palaces from the water, especially at sunset.' },
      { name: 'Jagdish Temple', description: 'An Indo-Aryan temple in the old town, active with daily worship.' },
      { name: 'Saheliyon-ki-Bari', description: 'A garden of fountains and lotus pools built for royal women.' },
      { name: 'Sajjangarh (Monsoon Palace)', description: 'A hilltop palace with wide views across the lakes.' },
    ],
    experiences: [
      { title: 'Sunset boat ride', description: 'Cruise Lake Pichola as the palaces light up.' },
      { title: 'Miniature painting', description: 'Visit artists who work in the Mewar style.' },
      { title: 'Cooking class', description: 'Learn to prepare Rajasthani dishes in a home kitchen.' },
      { title: 'Day trip to Kumbhalgarh', description: 'Explore a large hill fort with long perimeter walls.' },
    ],
    food: [
      { name: 'Dal baati churma', description: 'The classic Rajasthani meal of baked wheat balls and lentils.' },
      { name: 'Gatte ki sabzi', description: 'Gram-flour dumplings in a spiced yoghurt gravy.' },
      { name: 'Mirchi vada', description: 'Large green chillies stuffed and fried in batter.' },
      { name: 'Malpua', description: 'Syrup-soaked sweet pancakes.' },
    ],
    tips: [
      'Book lake-view tables and boat rides at sunset ahead of busy weekends.',
      'Some palace sections have separate tickets; check what is included.',
      'The old town is walkable but hilly; wear comfortable shoes.',
      'Cover shoulders and knees at temples and remove footwear.',
    ],
    heroAlt: 'Illustrated lakeside palace with domes and arched windows reflected in still water',
    gallery: [
      { caption: 'Palace reflections at sunset', category: 'heritage' },
      { caption: 'Lantern-lit palace at dusk', category: 'festivals' },
      { caption: 'A hill fort at first light, inspired by Kumbhalgarh', category: 'heritage' },
    ],
  },
  {
    slug: 'kerala', name: 'Kerala', state: 'Kerala', region: 'South', featured: true,
    keywords: ['alleppey', 'alappuzha', 'backwaters', 'munnar', 'kochi', 'cochin', 'varkala', 'periyar', 'thekkady', 'houseboat'],
    tagline: 'Backwaters, tea hills and a palm-lined coast',
    shortDescription: 'A narrow green state of backwaters, spice and tea hills, wildlife reserves and Arabian Sea beaches.',
    overview: [
      'Kerala stretches along India’s southwest coast. Its backwater network near Alappuzha and Kollam is travelled by houseboats and village canoes, while the Western Ghats shelter tea estates at Munnar and the Periyar Tiger Reserve.',
      'Kochi blends Chinese fishing nets, Dutch and Portuguese heritage and a lively arts scene, and beaches at Varkala and Kovalam suit relaxed stays. Ayurveda and classical arts such as Kathakali are part of the visitor experience.',
    ],
    categories: ['beaches', 'wildlife', 'food', 'festivals'],
    coordinates: { lat: 9.4981, lng: 76.3388 },
    bestTime: {
      summary: 'September to March for most travel; the monsoon months suit Ayurveda stays.',
      seasons: [
        { label: 'Monsoon', months: 'Jun – Aug', note: 'Heavy rain and lush scenery; popular for Ayurvedic treatments.' },
        { label: 'Post-monsoon', months: 'Sep – Oct', note: 'Onam is celebrated around August–September.' },
        { label: 'Winter', months: 'Nov – Feb', note: 'Dry, warm and the busiest period.' },
        { label: 'Summer', months: 'Mar – May', note: 'Hot and humid on the coast; cooler in the hills.' },
      ],
    },
    attractions: [
      { name: 'Alappuzha backwaters', description: 'Cruise or canoe through canals lined with coconut palms and paddy fields.' },
      { name: 'Munnar', description: 'Rolling tea plantations and misty viewpoints in the Western Ghats.' },
      { name: 'Fort Kochi', description: 'Chinese fishing nets, colonial streets, galleries and spice markets.' },
      { name: 'Periyar Tiger Reserve', description: 'Boat and guided walks in forest around Periyar Lake near Thekkady.' },
      { name: 'Varkala', description: 'A cliff-top beach with cafés and a Hindu temple nearby.' },
    ],
    experiences: [
      { title: 'Houseboat cruise', description: 'Overnight on a traditional kettuvallam through the backwaters.' },
      { title: 'Tea estate walk', description: 'Walk through plantations and visit a factory near Munnar.' },
      { title: 'Kathakali performance', description: 'Watch the classical dance-drama with elaborate make-up and costumes.' },
      { title: 'Ayurveda retreat', description: 'Book a treatment programme at a certified centre.' },
    ],
    food: [
      { name: 'Sadya', description: 'A vegetarian feast served on a banana leaf, central to Onam.' },
      { name: 'Appam with stew', description: 'Lacy rice pancakes with coconut milk vegetable or meat stew.' },
      { name: 'Karimeen pollichathu', description: 'Pearl spot fish marinated and steamed in banana leaf.' },
      { name: 'Malabar biryani', description: 'A fragrant rice dish from the northern Malabar coast.' },
    ],
    tips: [
      'Choose a houseboat operator with good reviews and check what meals are included.',
      'Carry light rain gear if travelling from June to September.',
      'Wear light cotton clothing; remove footwear before entering temples.',
      'Respect wildlife rules in forest reserves and book permits in advance.',
    ],
    heroAlt: 'Illustrated Kerala backwaters at midday with palm trees along the banks and a canopied houseboat',
    gallery: [
      { caption: 'Backwaters at sunset with palms and a houseboat', category: 'beaches' },
      { caption: 'Mist over tea-covered hills, inspired by Munnar', category: 'wildlife' },
      { caption: 'A golden-hour beach with palm trees', category: 'beaches' },
    ],
  },
  {
    slug: 'varanasi', name: 'Varanasi', state: 'Uttar Pradesh', region: 'North', featured: true,
    keywords: ['banaras', 'benares', 'kashi', 'ganga', 'ganges', 'ghats', 'sarnath', 'aarti'],
    tagline: 'India’s ancient city on the Ganges',
    shortDescription: 'One of the world’s oldest continuously inhabited cities, known for its ghats, temples and Ganga aarti.',
    overview: [
      'Varanasi, also called Kashi or Banaras, is a sacred city on the western bank of the Ganges. More than eighty ghats line the river, where people bathe at dawn, perform rituals and watch evening ceremonies.',
      'The city is also a centre for music, Banarasi silk weaving and Sanskrit learning. Sarnath, nearby, is where the Buddha gave his first teaching and is home to the Dhamek Stupa.',
    ],
    categories: ['spiritual', 'heritage', 'food', 'festivals'],
    coordinates: { lat: 25.3176, lng: 82.9739 },
    bestTime: {
      summary: 'October to March; avoid peak summer heat.',
      seasons: [
        { label: 'Winter', months: 'Nov – Feb', note: 'Cool, with morning fog; Dev Deepawali lights the ghats in November.' },
        { label: 'Spring', months: 'Mar', note: 'Warming; Holi and Maha Shivaratri bring festive crowds.' },
        { label: 'Summer', months: 'Apr – Jun', note: 'Very hot; mornings and evenings are best.' },
        { label: 'Monsoon', months: 'Jul – Sep', note: 'The river rises and some lower ghats are submerged.' },
      ],
    },
    attractions: [
      { name: 'Dashashwamedh Ghat', description: 'The main ghat for the nightly Ganga aarti ceremony.' },
      { name: 'Sunrise boat ride', description: 'See the ghats and temples in early light from the river.' },
      { name: 'Kashi Vishwanath Temple', description: 'One of the most important Shiva temples in India.' },
      { name: 'Sarnath', description: 'Buddhist site with the Dhamek Stupa and an archaeological museum.' },
      { name: 'Banaras Hindu University', description: 'A large campus with a notable art museum and the Vishwanath Temple.' },
    ],
    experiences: [
      { title: 'Evening Ganga aarti', description: 'Watch priests perform the fire ritual with bells and chants.' },
      { title: 'Heritage walk', description: 'Explore the old city lanes with a local guide.' },
      { title: 'Silk weaving visit', description: 'See Banarasi brocade made on handlooms.' },
      { title: 'Classical music', description: 'Attend a performance in the city’s long musical tradition.' },
    ],
    food: [
      { name: 'Kachori sabzi', description: 'A popular breakfast of fried bread with spiced potato curry.' },
      { name: 'Tamatar chaat', description: 'A spiced tomato street snack unique to the city.' },
      { name: 'Banarasi paan', description: 'Betel leaf with sweet or savoury fillings.' },
      { name: 'Malaiyo', description: 'A frothy winter milk dessert flavoured with saffron.' },
    ],
    tips: [
      'Be respectful near cremation ghats; ask before photographing people.',
      'Lanes are narrow and busy; carry a small bag and wear sturdy sandals.',
      'Agree boat fares before boarding and prefer official operators.',
      'Plan for early mornings; the best light and rituals happen at dawn.',
    ],
    heroAlt: 'Illustrated Varanasi ghats at dawn with temple spires, stone steps and boats on the Ganges',
    gallery: [
      { caption: 'Evening on the ghats as lamps float on the river', category: 'spiritual' },
      { caption: 'Golden light on the temple spires', category: 'heritage' },
      { caption: 'Daytime on the river steps', category: 'food' },
    ],
  },
  {
    slug: 'meghalaya', name: 'Meghalaya', state: 'Meghalaya', region: 'Northeast', featured: true,
    keywords: ['shillong', 'cherrapunji', 'sohra', 'mawsynram', 'living root bridge', 'dawki', 'mawlynnong', 'waterfall'],
    tagline: 'The abode of clouds, living root bridges and waterfalls',
    shortDescription: 'A green hill state of living root bridges, limestone caves, waterfalls and some of the world’s wettest places.',
    overview: [
      'Meghalaya, meaning “abode of clouds”, is home to the Khasi, Jaintia and Garo communities. Cherrapunji (Sohra) and Mawsynram are among the wettest places on Earth, feeding countless waterfalls and rivers.',
      'The region is known for living root bridges that Khasi people have grown from rubber-fig roots, extensive limestone caves, the clear Umngot River at Dawki and the hill capital Shillong with its cafés and music scene.',
    ],
    categories: ['wildlife', 'adventure', 'festivals', 'food'],
    coordinates: { lat: 25.5788, lng: 91.8933 },
    bestTime: {
      summary: 'October to April for clear skies; June to September for dramatic waterfalls in heavy rain.',
      seasons: [
        { label: 'Winter', months: 'Nov – Feb', note: 'Cool, dry and clear; good for trekking and Dawki boat rides.' },
        { label: 'Spring', months: 'Mar – Apr', note: 'Pleasant; the Shad Suk Mynsiem dance festival is held in April.' },
        { label: 'Monsoon', months: 'Jun – Sep', note: 'Waterfalls at full strength, but heavy rain can disrupt travel.' },
        { label: 'Autumn', months: 'Oct – Nov', note: 'Fresh, green landscapes; Wangala (Garo) festival in November.' },
      ],
    },
    attractions: [
      { name: 'Double-decker living root bridge', description: 'Near Nongriat; reached by a long staircase descent from Tyrna.' },
      { name: 'Nohkalikai Falls', description: 'A tall plunge waterfall near Cherrapunji.' },
      { name: 'Dawki & Umngot River', description: 'Boat rides over notably clear water near the Bangladesh border.' },
      { name: 'Mawsmai Cave', description: 'A lit, easy-access limestone cave near Cherrapunji.' },
      { name: 'Shillong', description: 'Umiam Lake, Elephant Falls and the Don Bosco Museum of indigenous cultures.' },
    ],
    experiences: [
      { title: 'Root-bridge trek', description: 'Hike through villages and forest to see living bridges.' },
      { title: 'Caving', description: 'Guided exploration of longer caves such as Krem Mawmluh area systems.' },
      { title: 'Village homestay', description: 'Stay with a family in a Khasi village such as Mawlynnong.' },
      { title: 'Festival season', description: 'Catch Shad Suk Mynsiem or Wangala if timing allows.' },
    ],
    food: [
      { name: 'Jadoh', description: 'A Khasi rice-and-pork dish cooked together with spices.' },
      { name: 'Dohneiiong', description: 'Pork cooked with black sesame paste.' },
      { name: 'Tungrymbai', description: 'Fermented soybean preparation, usually with pork.' },
      { name: 'Pukhlein', description: 'A steamed rice-flour sweet snack.' },
    ],
    tips: [
      'Carry rain gear and quick-dry clothes at any time of year.',
      'Wear shoes with good grip; root-bridge trails have many wet steps.',
      'Start treks early and allow extra time for the return climb.',
      'Respect local customs and ask before photographing people in villages.',
    ],
    heroAlt: 'Illustrated living root bridge over a misty green ravine in Meghalaya',
    gallery: [
      { caption: 'Green hills with a tall waterfall in clear weather', category: 'wildlife' },
      { caption: 'Dawn light over layered cloud-wrapped hills', category: 'adventure' },
      { caption: 'A root bridge in the afternoon', category: 'adventure' },
    ],
  },
  {
    slug: 'sikkim', name: 'Sikkim', state: 'Sikkim', region: 'Northeast', featured: false,
    keywords: ['gangtok', 'pelling', 'kanchenjunga', 'tsomgo', 'yumthang', 'nathula', 'gurudongmar', 'monastery'],
    tagline: 'Kanchenjunga views, monasteries and rhododendrons',
    shortDescription: 'A small Himalayan state with monasteries, rhododendron valleys and views of Kanchenjunga.',
    overview: [
      'Sikkim lies between Nepal, Bhutan and Tibet and is dominated by Kanchenjunga, the world’s third-highest mountain at 8,586 metres. Its Buddhist heritage is visible in monasteries such as Rumtek and Pemayangtse.',
      'Gangtok is the lively capital, while north Sikkim holds Yumthang Valley and high lakes such as Gurudongmar. Many trips need permits, so plan with a registered operator.',
    ],
    categories: ['mountains', 'spiritual', 'adventure', 'food'],
    coordinates: { lat: 27.3389, lng: 88.6065 },
    bestTime: {
      summary: 'March to May for flowers and October to December for clear mountain views.',
      seasons: [
        { label: 'Spring', months: 'Mar – May', note: 'Rhododendrons bloom, especially in Yumthang and Singalila areas.' },
        { label: 'Monsoon', months: 'Jun – Sep', note: 'Heavy rain and landslide risk on some roads.' },
        { label: 'Autumn', months: 'Oct – Dec', note: 'Clear skies and the best views of Kanchenjunga.' },
        { label: 'Winter', months: 'Jan – Feb', note: 'Cold; snow in high-altitude areas.' },
      ],
    },
    attractions: [
      { name: 'Rumtek Monastery', description: 'A major monastery near Gangtok with ornate prayer halls.' },
      { name: 'Pemayangtse Monastery', description: 'One of Sikkim’s oldest monasteries, near Pelling, with Kanchenjunga views.' },
      { name: 'Tsomgo (Changu) Lake', description: 'A glacial lake east of Gangtok, reached on a permit.' },
      { name: 'Yumthang Valley', description: 'A flower-filled valley in north Sikkim, best in spring.' },
      { name: 'Gurudongmar Lake', description: 'A very high lake near the Tibetan border, requiring permits and acclimatisation.' },
    ],
    experiences: [
      { title: 'Goecha La trek', description: 'A multi-day trek with close views of Kanchenjunga.' },
      { title: 'Monastery visits', description: 'Attend morning prayers at Rumtek or Pemayangtse.' },
      { title: 'Rhododendron season', description: 'Visit Yumthang when the valley blooms.' },
      { title: 'Cable-car and MG Marg', description: 'Explore Gangtok’s pedestrian promenade and ropeway.' },
    ],
    food: [
      { name: 'Momos', description: 'Steamed dumplings, a staple across the state.' },
      { name: 'Thukpa', description: 'Noodle soup suited to cold weather.' },
      { name: 'Gundruk & sinki', description: 'Fermented leafy greens and radish used in soups.' },
      { name: 'Sel roti', description: 'A ring-shaped rice-flour bread made for festivals.' },
    ],
    tips: [
      'Apply for permits (such as for Tsomgo, Nathula or North Sikkim) through registered operators.',
      'Roads can close in monsoon; keep spare days in your plan.',
      'Acclimatise gradually before high lakes and carry warm clothing.',
      'Check Nathula Pass opening days, which are limited and weather-dependent.',
    ],
    heroAlt: 'Illustrated Himalayan valley with a monastery, prayer flags and snow peaks at dawn',
    gallery: [
      { caption: 'Alpenglow on Himalayan peaks', category: 'mountains' },
      { caption: 'A mist-covered monastery valley', category: 'spiritual' },
      { caption: 'A glacial lake in clear daylight', category: 'adventure' },
    ],
  },
  {
    slug: 'goa', name: 'Goa', state: 'Goa', region: 'West', featured: true,
    keywords: ['panaji', 'panjim', 'baga', 'calangute', 'palolem', 'anjuna', 'old goa', 'beach', 'carnival'],
    tagline: 'Beaches, Portuguese-era churches and coastal cuisine',
    shortDescription: 'India’s smallest state, with long beaches, Portuguese-influenced heritage, churches, forts and seafood.',
    overview: [
      'Goa was a Portuguese territory until 1961, and the legacy shows in Old Goa’s churches, the Latin Quarter of Fontainhas in Panaji and Indo-Portuguese houses. The Basilica of Bom Jesus and Se Cathedral are UNESCO-listed.',
      'North Goa has busier beaches such as Baga and Anjuna, while the south, including Palolem and Agonda, is quieter. Inland you find spice farms, rivers and Dudhsagar Falls.',
    ],
    categories: ['beaches', 'heritage', 'food', 'festivals'],
    coordinates: { lat: 15.2993, lng: 74.124 },
    bestTime: {
      summary: 'November to February for dry, sunny weather; June to September is the monsoon.',
      seasons: [
        { label: 'Peak season', months: 'Nov – Feb', note: 'Sunny, with the liveliest beaches; Christmas and New Year are busy.' },
        { label: 'Carnival', months: 'Feb', note: 'Parades in Panaji and other towns before Lent.' },
        { label: 'Summer', months: 'Mar – May', note: 'Hot and humid; good value on stays.' },
        { label: 'Monsoon', months: 'Jun – Sep', note: 'Heavy rain; many beach shacks close and sea swimming is unsafe.' },
      ],
    },
    attractions: [
      { name: 'Old Goa churches', description: 'The Basilica of Bom Jesus and Se Cathedral are UNESCO World Heritage monuments.' },
      { name: 'Fontainhas', description: 'A walkable Latin Quarter of pastel houses and chapels in Panaji.' },
      { name: 'Palolem & Agonda', description: 'Crescent beaches in South Goa with a relaxed pace.' },
      { name: 'Fort Aguada', description: 'A 17th-century Portuguese fort and lighthouse on the coast.' },
      { name: 'Dudhsagar Falls', description: 'A multi-tiered waterfall on the Goa–Karnataka border, accessible in season.' },
    ],
    experiences: [
      { title: 'Heritage walk in Panaji', description: 'Wander Fontainhas and the Altinho area.' },
      { title: 'Spice plantation visit', description: 'Tour farms near Ponda with a traditional lunch.' },
      { title: 'Water sports', description: 'Try kayaking, paddleboarding or dolphin-spotting trips in season.' },
      { title: 'Festival calendar', description: 'Look out for Carnival, Sao Joao and the Feast of St Francis Xavier.' },
    ],
    food: [
      { name: 'Fish curry rice', description: 'The everyday Goan meal of coconut-based fish curry with rice.' },
      { name: 'Pork vindaloo', description: 'A tangy, spiced dish with Portuguese roots.' },
      { name: 'Bebinca', description: 'A layered coconut and egg-yolk dessert.' },
      { name: 'Prawn balchão', description: 'A spicy pickle-style prawn preparation.' },
    ],
    tips: [
      'Avoid swimming in the sea during the monsoon and follow lifeguard flags.',
      'Cover up when visiting churches and temples.',
      'Rent scooters only if licensed, and always wear a helmet.',
      'Book beach-hut stays early around Christmas and New Year.',
    ],
    heroAlt: 'Illustrated Goan beach at golden hour with palm trees and a calm sea',
    gallery: [
      { caption: 'A whitewashed Portuguese-style church on a hill', category: 'heritage' },
      { caption: 'Sunset on a palm-fringed beach', category: 'beaches' },
      { caption: 'Daytime beach with long waves', category: 'beaches' },
    ],
  },
  {
    slug: 'rishikesh', name: 'Rishikesh', state: 'Uttarakhand', region: 'North', featured: false,
    keywords: ['yoga', 'ganga', 'laxman jhula', 'rafting', 'ashram', 'haridwar', 'beatles', 'uttarakhand'],
    tagline: 'Yoga, river rafting and the gateway to the Himalaya',
    shortDescription: 'A riverside town known for yoga ashrams, Ganga aarti and white-water rafting.',
    overview: [
      'Rishikesh sits where the Ganges leaves the Himalayan foothills. It is a long-established centre for yoga and meditation, and gained wider fame when The Beatles stayed at Maharishi Mahesh Yogi’s ashram in 1968.',
      'Today visitors come for yoga courses, evening aarti at Triveni Ghat, riverside cafés and adventure activities such as rafting and trekking. It is also a gateway to the Char Dham pilgrimages.',
    ],
    categories: ['spiritual', 'adventure'],
    coordinates: { lat: 30.0869, lng: 78.2676 },
    bestTime: {
      summary: 'September to November and February to May; rafting pauses in the monsoon.',
      seasons: [
        { label: 'Spring', months: 'Feb – Apr', note: 'Pleasant, with the International Yoga Festival usually in March.' },
        { label: 'Summer', months: 'May – Jun', note: 'Hot; rafting continues on early-season stretches.' },
        { label: 'Monsoon', months: 'Jul – Aug', note: 'River levels rise; rafting is generally suspended.' },
        { label: 'Autumn', months: 'Sep – Nov', note: 'Clear skies and reopened rafting.' },
      ],
    },
    attractions: [
      { name: 'Laxman Jhula & Ram Jhula', description: 'Suspension bridges across the Ganges lined with shops and cafés.' },
      { name: 'Triveni Ghat aarti', description: 'An evening ceremony with lamps and chanting on the riverbank.' },
      { name: 'Beatles Ashram (Chaurasi Kutia)', description: 'A ruined ashram covered in murals and graffiti, within Rajaji National Park land.' },
      { name: 'Neelkanth Mahadev Temple', description: 'A hilltop Shiva temple reached by road or trek.' },
      { name: 'Ganga ghats', description: 'Quiet places to sit by the river at dawn.' },
    ],
    experiences: [
      { title: 'Yoga & meditation', description: 'Short courses and drop-in classes at certified ashrams and studios.' },
      { title: 'White-water rafting', description: 'Rapids on the Ganges with licensed operators and guides.' },
      { title: 'Camping and treks', description: 'Riverside camps and forest trails outside the town.' },
      { title: 'Ayurveda & sound healing', description: 'Wellness sessions offered at many retreats.' },
    ],
    food: [
      { name: 'Aloo puri', description: 'Fried bread with spiced potato curry for breakfast.' },
      { name: 'Chole bhature', description: 'Chickpea curry with fluffy fried bread.' },
      { name: 'Sattvik meals', description: 'Simple vegetarian food served at ashrams and cafés; alcohol and meat are generally avoided in the town.' },
      { name: 'Garhwali dishes', description: 'Local mountain cuisine such as phaanu and jhangora kheer.' },
    ],
    tips: [
      'Use licensed rafting and adventure operators and follow safety briefings.',
      'The town is vegetarian and alcohol-free in most areas; respect local norms.',
      'Dress modestly near temples and ashrams.',
      'Book yoga courses early around March.',
    ],
    heroAlt: 'Illustrated suspension bridge across a river with green hills, inspired by Rishikesh',
    gallery: [
      { caption: 'Dawn light on the Ganga and hills', category: 'spiritual' },
      { caption: 'River bridge in the evening', category: 'adventure' },
      { caption: 'The riverbank at dusk', category: 'spiritual' },
    ],
  },
  {
    slug: 'hampi', name: 'Hampi', state: 'Karnataka', region: 'South', featured: true,
    keywords: ['vijayanagara', 'virupaksha', 'vittala', 'ruins', 'bouldering', 'tungabhadra', 'unesco'],
    tagline: 'The boulder-strewn capital of the Vijayanagara Empire',
    shortDescription: 'A UNESCO World Heritage landscape of temples, pavilions and royal ruins amid giant boulders.',
    overview: [
      'Hampi was the capital of the Vijayanagara Empire between the 14th and 16th centuries. Its ruined temples, markets, stepped tanks and royal enclosures spread across a landscape of granite boulders beside the Tungabhadra River. It has been a UNESCO World Heritage Site since 1986.',
      'The Virupaksha Temple is still active, while the Vittala Temple complex is famous for its stone chariot. Cycling, coracle rides and sunrise hikes are popular ways to explore.',
    ],
    categories: ['heritage', 'adventure'],
    coordinates: { lat: 15.335, lng: 76.46 },
    bestTime: {
      summary: 'October to February, when days are warm but not scorching.',
      seasons: [
        { label: 'Post-monsoon', months: 'Oct – Nov', note: 'Green surroundings and good light.' },
        { label: 'Winter', months: 'Dec – Feb', note: 'The most comfortable period for sightseeing.' },
        { label: 'Summer', months: 'Mar – May', note: 'Extremely hot; visit at dawn.' },
        { label: 'Monsoon', months: 'Jun – Sep', note: 'Occasional rain; the river can rise.' },
      ],
    },
    attractions: [
      { name: 'Virupaksha Temple', description: 'An active temple dedicated to Shiva at the head of Hampi Bazaar.' },
      { name: 'Vittala Temple', description: 'Home to the iconic stone chariot and intricately carved halls.' },
      { name: 'Lotus Mahal & Elephant Stables', description: 'Royal Centre structures showing Indo-Islamic influences.' },
      { name: 'Matanga Hill', description: 'A popular sunrise viewpoint over the ruins.' },
      { name: 'Hemakuta Hill', description: 'Early temples and pavilions with views of the bazaar.' },
    ],
    experiences: [
      { title: 'Cycle the ruins', description: 'Rent a bicycle to reach scattered monuments.' },
      { title: 'Coracle ride', description: 'Round woven boats cross the Tungabhadra River.' },
      { title: 'Bouldering', description: 'The boulder fields attract climbers from across India and abroad.' },
      { title: 'Sunrise hike', description: 'Climb Matanga or Anjanadri hills before heat builds.' },
    ],
    food: [
      { name: 'Jolada rotti meals', description: 'North Karnataka sorghum flatbread served with curries.' },
      { name: 'Mirchi bajji', description: 'Large chillies fried in gram-flour batter.' },
      { name: 'Ragi mudde', description: 'Finger-millet balls eaten with spicy sauce.' },
      { name: 'Kesari bath', description: 'A sweet semolina dessert.' },
    ],
    tips: [
      'Carry water, a hat and sunscreen; shade is limited.',
      'Buy tickets for protected monuments where required and keep them handy.',
      'Dress modestly at active temples.',
      'Stay in Hampi Bazaar or Kamalapura for easy access to the ruins.',
    ],
    heroAlt: 'Illustrated ruins of stone pillars and a gopuram among boulders at golden hour, inspired by Hampi',
    gallery: [
      { caption: 'Stone pavilion at sunset', category: 'heritage' },
      { caption: 'Boulder hills at dawn', category: 'adventure' },
      { caption: 'A coracle on the river in daylight', category: 'heritage' },
    ],
  },
  {
    slug: 'andaman-and-nicobar-islands', name: 'Andaman and Nicobar Islands', state: 'Andaman & Nicobar Islands (Union Territory)', region: 'Islands', featured: true,
    keywords: ['andaman', 'nicobar', 'port blair', 'havelock', 'swaraj dweep', 'neil', 'radhanagar', 'scuba', 'cellular jail'],
    tagline: 'Turquoise bays, coral reefs and tropical forest',
    shortDescription: 'An island archipelago in the Bay of Bengal with white-sand beaches, reefs and colonial-era history.',
    overview: [
      'The Andaman and Nicobar Islands lie in the Bay of Bengal, closer to Myanmar and Indonesia than mainland India. Port Blair is the gateway, home to the Cellular Jail National Memorial, while Havelock (Swaraj Dweep) and Neil (Shaheed Dweep) are known for beaches and diving.',
      'Most visitors stay in the Andaman group. The Nicobar Islands are largely closed to tourists, and many forest areas are protected tribal reserves.',
    ],
    categories: ['beaches', 'adventure', 'wildlife', 'heritage'],
    coordinates: { lat: 11.6234, lng: 92.7265 },
    bestTime: {
      summary: 'October to May, with calmer seas and good visibility; avoid the monsoon.',
      seasons: [
        { label: 'Cool and dry', months: 'Nov – Feb', note: 'The most popular period with calm seas.' },
        { label: 'Warm', months: 'Mar – May', note: 'Hot but good for diving and snorkelling.' },
        { label: 'Monsoon', months: 'Jun – Sep', note: 'Rough seas and ferry disruptions are common.' },
        { label: 'Shoulder', months: 'Oct', note: 'Seas settling after the rains.' },
      ],
    },
    attractions: [
      { name: 'Radhanagar Beach', description: 'A wide white-sand beach on Havelock with a forested backdrop.' },
      { name: 'Cellular Jail', description: 'A colonial-era prison now a national memorial, with a light-and-sound show.' },
      { name: 'Ross Island', description: 'Ruins of a former British administrative settlement near Port Blair.' },
      { name: 'Neil Island', description: 'A small, laid-back island with natural rock formations and quiet beaches.' },
      { name: 'Baratang limestone caves', description: 'Reached by boat through mangrove creeks; follow local access rules.' },
    ],
    experiences: [
      { title: 'Scuba diving', description: 'Try-dives and certified courses with licensed operators.' },
      { title: 'Snorkelling', description: 'Coral and reef fish at selected beaches and islets.' },
      { title: 'Kayaking', description: 'Paddle through mangrove channels near Havelock.' },
      { title: 'Island hopping', description: 'Take government or private ferries between islands.' },
    ],
    food: [
      { name: 'Fresh seafood', description: 'Grilled fish, crab and prawns at beach shacks and restaurants.' },
      { name: 'Coconut-based curries', description: 'Influenced by South Indian and Bengali cooking.' },
      { name: 'Tropical fruit', description: 'Coconut water, bananas and papayas are widely available.' },
      { name: 'Local fish curry', description: 'Served with rice in small family-run eateries.' },
    ],
    tips: [
      'Book ferries and island stays in advance, especially in winter.',
      'Respect restricted areas; photographing or contacting protected tribal communities is prohibited.',
      'Use reef-safe sunscreen and avoid touching coral.',
      'Carry some cash; ATMs and mobile networks are limited on smaller islands.',
    ],
    heroAlt: 'Illustrated tropical islands with turquoise water, a sandy shore and palm trees',
    gallery: [
      { caption: 'A lagoon-blue beach with palm trees', category: 'beaches' },
      { caption: 'Islands at sunset', category: 'beaches' },
      { caption: 'Daylight over the reef and islets', category: 'adventure' },
    ],
  },
];

export const destinations = raw.map((d) => ({
  ...d,
  images: {
    hero: { src: img(d.slug === 'andaman-and-nicobar-islands' ? 'andaman' : d.slug, 'hero'), alt: d.heroAlt },
    gallery: d.gallery.map((g, i) => ({
      src: img(d.slug === 'andaman-and-nicobar-islands' ? 'andaman' : d.slug, `g${i + 1}`),
      alt: `Illustration: ${g.caption}`,
      caption: g.caption,
      category: g.category,
    })),
  },
}));

export const getDestination = (slug) => destinations.find((d) => d.slug === slug);
export const featuredDestinations = destinations.filter((d) => d.featured);

export function getRelated(dest, limit = 3) {
  return destinations
    .filter((d) => d.slug !== dest.slug)
    .map((d) => ({
      d,
      score: d.categories.filter((c) => dest.categories.includes(c)).length * 2 + (d.region === dest.region ? 1 : 0),
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.d);
}
