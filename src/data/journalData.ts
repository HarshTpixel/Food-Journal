export interface Restaurant {
  id: string;
  name: string;
  category: string;
  cuisine: string;
  city: string;
  rating: string;
  priceAvg: string;
  priceForTwo: number;
  area: string;
  cuisineTag: string;
  coordinates: { lat: number; lng: number };
  summary: string;
  image: string;
  alt: string;
  chef: string;
  hours: string;
  dressCode: string;
  neighborhood: string;
  editorialNote: string;
  tastingHighlights: string[];
  pairingNote: string;
}

export interface CuisineGuide {
  id: string;
  name: string;
  tableCount: string;
  description: string;
  image: string;
  alt: string;
  regions: string[];
  signatureDishes: { name: string; origin: string; note: string }[];
  editorsPick: string;
  editorsCity: string;
}

export interface ExperienceMood {
  id: string;
  kicker: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  spanClass: string;
  minHeightClass: string;
  gradientClass: string;
  curatedSpots: { name: string; city: string; vibe: string }[];
}

export interface JournalArticle {
  id: string;
  kicker: string;
  title: string;
  excerpt: string;
  author: string;
  date: string;
  readTime: string;
  image: string;
  alt: string;
  featured?: boolean;
  pullQuote: string;
  paragraphs: string[];
}

export interface Recipe {
  id: string;
  title: string;
  time: string;
  difficulty: string;
  servingsBase: number;
  summary: string;
  image: string;
  alt: string;
  chefNote: string;
  ingredients: { amount: number | null; unit: string; item: string }[];
  steps: string[];
}

export interface Testimonial {
  id: number;
  quote: string;
  name: string;
  initials: string;
  role: string;
  avatarBg: string;
}

export const HERO_IMAGE = '/images/hero_table.webp';

export const EDITORIAL_INTRO_MAIN_IMAGE = '/images/editorial_plating.webp';

export const EDITORIAL_INTRO_ACCENT_IMAGE = '/images/editorial_sourdough.webp';

export const CHEF_SPOTLIGHT = {
  name: 'Chef Vikramaditya Nair',
  role: 'Chef-Patron · Malabar Hearth Studio, Mumbai',
  image: '/images/chef_portrait.webp',
  alt: 'Chef Vikramaditya Nair inspecting a simmering spice reduction in a warm copper-lit kitchen',
  bio: 'Trained along the spice coast of Kerala before spending a decade in kitchens across Copenhagen and Kyoto, Chef Nair works out of a small studio kitchen in Mumbai focused on Indian fermentation, wild coastal botanicals, and live-fire cooking.',
  quote:
    'Technique should never announce itself. If a guest remembers the warmth of roasted coconut and sea breeze over the plating, we have done our job.',
  signatureDish: 'Smoked Malabar Scallop with Kokum & Fermented Black Garlic',
  interview: {
    id: 'chef-vikramaditya-nair',
    kicker: 'Behind the Apron · Profile',
    title: 'Chef Vikramaditya Nair: Smoke, Sea Breeze, and Patience',
    excerpt:
      'From the backwaters of Kerala to Copenhagen and Kyoto, and finally back to a wood-fired hearth overlooking the Arabian Sea in Mumbai.',
    author: 'Elena Vance-Moretti',
    date: 'Dec 10, 2026',
    readTime: '9 Min Read',
    image: '/images/chef_portrait.webp',
    alt: 'Portrait of Chef Vikramaditya Nair standing beside a warm wood-fired pass in Mumbai',
    pullQuote:
      'Every spice has a quiet hour. If you rush the fire, you only hear the heat—never the memory underneath.',
    paragraphs: [
      'Two hours before evening service, the kitchen smells faintly of charred tamarind wood and toasted black pepper. Chef Vikramaditya Nair stands beside the hearth with a brass spoon, tasting a reduction that began simmering at dawn.',
      'For ten years across northern Europe and Japan, Nair absorbed discipline around fermentation, seasonal sourcing, and silence at the pass. Yet it was a handwritten recipe ledger from his grandmother in Kochi that finally brought him back to the western coast.',
      'His seasonal menu reads like a coastal atlas: smoked Malabar scallop glazed with fermented black garlic and kokum, charcoal-roasted jackfruit lacquered in palm jaggery, and heirloom millet flatbreads blistered on clay.',
      'Rather than reinventing Indian hospitality, Nair strips away ornament so that fire, acidity, and aroma carry every course. The result is a room that feels both deeply grounded and remarkably contemporary.',
    ],
  } as JournalArticle,
};

export const RESTAURANTS: Restaurant[] = [
  {
    id: 'masque-mumbai',
    name: 'Masque',
    category: 'Progressive Indian Tasting',
    cuisine: 'Modern Indian',
    city: 'Mumbai, India',
    rating: '4.9',
    priceAvg: '₹8,500+ / person',
    priceForTwo: 17000,
    area: 'Mahalaxmi',
    cuisineTag: 'Modern Indian',
    coordinates: { lat: 18.98982, lng: 72.82562 },
    summary:
      'Ten-course ingredient-led tasting menu inside a restored Mahalaxmi textile mill, celebrating India’s wild seasonal larder.',
    image: '/images/mumbai_masque.webp',
    alt: 'Masque Mumbai progressive Indian tasting plate with seared scallop, botanical flowers, and golden saffron jus in a warm dark dining room',
    chef: 'Varun Totlani',
    hours: 'Tue – Sun · 19:00 – 23:30 (Sat–Sun Lunch 12:30)',
    dressCode: 'Smart Evening',
    neighborhood: 'Mahalaxmi',
    editorialNote:
      'Set inside Unit G3 of Shree Laxmi Woollen Mills along Shakti Mills Lane, Masque pairs dramatic industrial architecture with deeply researched Indian produce. Guided by Head Chef Varun Totlani, each ten-course progression shifts with the monsoon, harvest, and coastal foraging calendar.',
    tastingHighlights: [
      'Foraged regional greens and wild Himalayan mushrooms over charcoal',
      'Coastal shellfish glazed with house-fermented kokum and sea herbs',
      'Slow-roasted heirloom grains and smoked regional broths',
      'Botanical Indian desserts inspired by orchard fruits and jaggery',
    ],
    pairingNote: 'Thoughtful alcoholic and zero-proof botanical pairings crafted in Masque Lab using native fruits, teas, and ferments.',
  },
  {
    id: 'the-bombay-canteen',
    name: 'The Bombay Canteen',
    category: 'Contemporary Indian',
    cuisine: 'Regional Indian & Bar',
    city: 'Mumbai, India',
    rating: '4.8',
    priceAvg: '₹3,000 for two',
    priceForTwo: 3000,
    area: 'Lower Parel',
    cuisineTag: 'Regional Indian',
    coordinates: { lat: 19.0032, lng: 72.8276 },
    summary:
      'Lively Lower Parel brasserie reimagining regional Indian comfort food with playful small plates and house-infused cocktails.',
    image: '/images/mumbai_bombay_canteen.webp',
    alt: 'Contemporary Indian sharing plates and craft cocktails served at The Bombay Canteen in Kamala Mills, Mumbai',
    chef: 'Hussain Shahzad',
    hours: 'Daily · 12:00 – 01:00',
    dressCode: 'Smart Casual',
    neighborhood: 'Kamala Mills, Lower Parel',
    editorialNote:
      'Tucked inside Unit-1 at Process House on S.B. Road, The Bombay Canteen radiates the warmth and energy of an old Mumbai bungalow. Chef Hussain Shahzad and team turn grandmothers’ recipes and regional market finds into generous plates meant to be passed across a bustling table.',
    tastingHighlights: [
      'Rotating seasonal sharing plates sourced from small Indian farms',
      'Char-grilled coastal seafood and heirloom millet flatbreads',
      'Playful regional snacks celebrating Mumbai’s street-food larder',
      'Signature Coffee Rasgulla Tiramisu and house-churned desserts',
    ],
    pairingNote: 'Inventive cocktail list built around local botanicals, kokum, spiced jaggery, and small-batch Indian spirits.',
  },
  {
    id: 'the-table-colaba',
    name: 'The Table',
    category: 'Farm-to-Table Dining',
    cuisine: 'Global Contemporary',
    city: 'Mumbai, India',
    rating: '4.8',
    priceAvg: '₹4,500 for two',
    priceForTwo: 4500,
    area: 'Colaba',
    cuisineTag: 'Global Contemporary',
    coordinates: { lat: 18.9242, lng: 72.8333 },
    summary:
      'Sunlit Colaba dining room famed for farm-sourced produce, iconic zucchini spaghetti, and globally inspired sharing plates.',
    image: '/images/mumbai_the_table.webp',
    alt: 'Global farm-to-table zucchini spaghetti, artisan bread, and fresh salads on warm linen at The Table in Colaba, Mumbai',
    chef: 'The Table Kitchen Team',
    hours: 'Daily · 12:00 – 16:00, 19:00 – 00:00',
    dressCode: 'Smart Casual',
    neighborhood: 'Colaba',
    editorialNote:
      'Housed inside the Kalapesi Trust Building opposite Dhanraj Mahal in Apollo Bandar, The Table helped pioneer Mumbai’s farm-to-table movement. With its own nearby farm supplying crisp greens and heritage vegetables, the split-level dining room balances breezy elegance with deeply comforting plates.',
    tastingHighlights: [
      'Signature Zucchini Spaghetti with parmesan and toasted pine nuts',
      'Warm sourdough with house-churned cultured butter and sea salt',
      'Market-driven salads harvested daily from the restaurant’s farm',
      'Line-caught local seafood and wood-roasted seasonal mains',
    ],
    pairingNote: 'Balanced international wine list alongside crisp apéritifs and garden-fresh seasonal spritzes.',
  },
  {
    id: 'wasabi-by-morimoto',
    name: 'Wasabi by Morimoto',
    category: 'Luxury Japanese & Omakase',
    cuisine: 'Contemporary Japanese',
    city: 'Mumbai, India',
    rating: '4.9',
    priceAvg: '₹12,000 for two',
    priceForTwo: 12000,
    area: 'Colaba',
    cuisineTag: 'Japanese',
    coordinates: { lat: 18.922, lng: 72.8333 },
    summary:
      'Celebrated Taj Mahal Palace dining room pairing Tokyo-sourced seafood, precision omakase, and signature Black Cod Miso.',
    image: '/images/mumbai_wasabi.webp',
    alt: 'Chef-plated nigiri sushi, white fish carpaccio, and miso-glazed black cod at Wasabi by Morimoto, Colaba, Mumbai',
    chef: 'Morimoto Culinary Team',
    hours: 'Daily · 12:30 – 14:45, 19:00 – 23:45',
    dressCode: 'Formal / Smart Evening',
    neighborhood: 'Colaba (The Taj Mahal Palace)',
    editorialNote:
      'Overlooking the Arabian Sea within The Taj Mahal Palace on K Boman Behram Marg, Wasabi by Morimoto remains Mumbai’s benchmark for contemporary Japanese dining. Fresh fish flown in from Japan meets theatrical precision at both the sushi counter and main dining room.',
    tastingHighlights: [
      'Signature Black Cod Miso lacquered and broiled to a silky flake',
      'White Fish Carpaccio finished with hot oil, ginger, and yuzu soy',
      'Seasonal Toro Nigiri and precision omakase sushi progressions',
      'Rock Shrimp Tempura in creamy chili-yuzu glaze',
    ],
    pairingNote: 'Rare sake flights, Japanese single malts, and crisp coastal white wines tailored to delicate sashimi.',
  },
  {
    id: 'trishna-kala-ghoda',
    name: 'Trishna',
    category: 'Coastal Seafood Institution',
    cuisine: 'Mangalorean & Konkani',
    city: 'Mumbai, India',
    rating: '4.7',
    priceAvg: '₹3,200 for two',
    priceForTwo: 3200,
    area: 'Kala Ghoda',
    cuisineTag: 'Coastal Seafood',
    coordinates: { lat: 18.9323, lng: 72.832 },
    summary:
      'No-frills Kala Ghoda legend renowned worldwide for sizzling Butter Pepper Garlic Crab and lacy rice neer dosa.',
    image: '/images/mumbai_trishna.webp',
    alt: 'Butter Pepper Garlic Crab served warm with lacy white neer dosa at Trishna restaurant in Kala Ghoda, Mumbai',
    chef: 'Trishna Heritage Kitchen',
    hours: 'Daily · 12:00 – 15:30, 18:30 – 23:30',
    dressCode: 'Casual',
    neighborhood: 'Kala Ghoda, Fort',
    editorialNote:
      'Hidden down Sai Baba Mandir Marg beside Commerce House in Kala Ghoda, Trishna proves that unforgettable dining requires zero pretense. Diners arrive from around the globe to crack into sweet, freshly caught mud crab drenched in nutty browned butter, crushed black pepper, and crisp roasted garlic.',
    tastingHighlights: [
      'Iconic Butter Pepper Garlic Crab with roasted garlic flakes',
      'Paper-thin, pillowy Mangalorean Neer Dosa',
      'Crispy Hyderabadi Pomfret and spiced coastal squid',
      'Classic Koliwada prawns and rich coconut-based fish curries',
    ],
    pairingNote: 'Chilled lagers, tart lime sodas, and cooling solkadhi designed to complement bold coastal spice.',
  },
  {
    id: 'britannia-and-co',
    name: 'Britannia & Co.',
    category: 'Heritage Parsi Irani Café',
    cuisine: 'Parsi & Irani Classic',
    city: 'Mumbai, India',
    rating: '4.6',
    priceAvg: '₹1,400 for two',
    priceForTwo: 1400,
    area: 'Ballard Estate',
    cuisineTag: 'Parsi & Irani',
    coordinates: { lat: 18.93447, lng: 72.84036 },
    summary:
      'Century-old Ballard Estate landmark serving jewel-toned Berry Pulao, warm caramel custard, and timeless Mumbai charm.',
    image: '/images/mumbai_britannia.webp',
    alt: 'Traditional Parsi Berry Pulao topped with ruby zereshk berries and fried onions at Britannia & Co. in Ballard Estate, Mumbai',
    chef: 'Kohinoor Family Kitchen',
    hours: 'Mon – Sat · 11:30 – 16:00 (Closed Sun)',
    dressCode: 'Casual',
    neighborhood: 'Ballard Estate, Fort',
    editorialNote:
      'Since 1923 inside Wakefield House on Sprott Road, Britannia & Co. has anchored Ballard Estate’s lunchtime ritual with bentwood chairs, high ceilings, and red-and-white checkered tablecloths. Its famed Berry Pulao—crowned with sweet-tart Iranian zereshk berries—is one of Mumbai’s most beloved heirloom dishes.',
    tastingHighlights: [
      'Signature Chicken or Mutton Berry Pulao with Iranian zereshk berries',
      'Tangy-sweet Sali Boti topped with crisp potato straws',
      'Slow-simmered Parsi Dhansak with caramelized brown rice',
      'Chilled house Caramel Custard and classic Pallonji’s raspberry soda',
    ],
    pairingNote: 'Iconic chilled Pallonji’s raspberry soda, ginger beer, and sweet Irani chai.',
  },
];

export const CUISINE_GUIDES: CuisineGuide[] = [
  {
    id: 'indian',
    name: 'Indian',
    tableCount: '42 Curated Tables',
    description: 'Heirloom spices, slow-cooked dum, and Mumbai’s coastal kitchens.',
    image: '/images/mumbai_bombay_canteen.webp',
    alt: 'Regional Indian sharing plates, naan, and spice-infused cocktails on a warm table',
    regions: ['Konkan Coast', 'Mangalore', 'Malabar', 'Awadh'],
    signatureDishes: [
      { name: 'Butter Pepper Garlic Crab', origin: 'Mangalore / Mumbai', note: 'Sweet mud crab seared in nutty butter, black pepper, and crisp garlic.' },
      { name: 'Berry Pulao', origin: 'Parsi / Ballard Estate', note: 'Fragrant saffron basmati crowned with sweet-tart Iranian zereshk berries.' },
      { name: 'Tandoori Black Dal', origin: 'Punjab', note: 'Whole urad lentils simmered overnight over dying embers.' },
    ],
    editorsPick: 'The Bombay Canteen',
    editorsCity: 'Lower Parel, Mumbai',
  },
  {
    id: 'italian',
    name: 'Italian',
    tableCount: '38 Curated Tables',
    description: 'Handmade sfoglia pasta, aged balsamic, and regional trattorias.',
    image: '/images/cuisine_italian.webp',
    alt: 'Fresh handmade Italian ribbon pasta coated in San Marzano tomato sauce and basil leaves',
    regions: ['Emilia-Romagna', 'Tuscany', 'Piedmont', 'Campania'],
    signatureDishes: [
      { name: 'Tajarin al Tartufo', origin: 'Piedmont', note: 'Silky egg-yolk ribbons tossed with cultured butter and shaved white truffle.' },
      { name: 'Cacio e Pepe', origin: 'Lazio', note: 'Emulsified Pecorino Romano and freshly toasted Sarawak black pepper.' },
      { name: 'Tortellini in Brodo', origin: 'Bologna', note: 'Hand-folded pasta parcels steeped in golden capon broth.' },
    ],
    editorsPick: 'The Table',
    editorsCity: 'Colaba, Mumbai',
  },
  {
    id: 'japanese',
    name: 'Japanese',
    tableCount: '29 Curated Tables',
    description: 'Kaiseki seasonality, hinoki omakase counters, and artisanal sake.',
    image: '/images/mumbai_wasabi.webp',
    alt: 'Precision Japanese nigiri sushi, carpaccio, and miso-glazed black cod on ceramic ware',
    regions: ['Kyoto', 'Ginza, Tokyo', 'Kanazawa', 'Hokkaido'],
    signatureDishes: [
      { name: 'Black Cod Miso', origin: 'Tokyo / Mumbai', note: 'Delicate sablefish marinated in sweet saikyo miso and caramelized over flame.' },
      { name: 'Edomae Omakase', origin: 'Tokyo', note: 'Line-caught fish dry-aged for umami and paired with red-vinegar shari.' },
      { name: 'White Fish Carpaccio', origin: 'Contemporary Japanese', note: 'Thinly sliced sashimi finished with warm sesame oil and bright yuzu soy.' },
    ],
    editorsPick: 'Wasabi by Morimoto',
    editorsCity: 'Colaba, Mumbai',
  },
  {
    id: 'asian',
    name: 'Asian',
    tableCount: '34 Curated Tables',
    description: 'Delicate Cantonese dim sum, smoky wok hei, and coastal crab kitchens.',
    image: '/images/cuisine_asian.webp',
    alt: 'Steaming bamboo dim sum baskets alongside chili oil noodles on a dark wooden table',
    regions: ['Hong Kong', 'Bangkok', 'Taipei', 'Singapore'],
    signatureDishes: [
      { name: 'Har Gow & Siu Mai', origin: 'Canton', note: 'Translucent pleated prawn dumplings steamed to order in bamboo.' },
      { name: 'Hand-Pulled Biang Biang', origin: "Xi'an", note: 'Wide chewy noodles glossed in sizzling chili oil and black vinegar.' },
      { name: 'Southern Crab Curry', origin: 'Bangkok', note: 'Fresh lump crab in fragrant turmeric and lemongrass coconut paste.' },
    ],
    editorsPick: 'Trishna',
    editorsCity: 'Kala Ghoda, Mumbai',
  },
  {
    id: 'mediterranean',
    name: 'Mediterranean',
    tableCount: '26 Curated Tables',
    description: 'Cold-pressed olive oil, wood-grilled seafood, and sunlit Aegean mezze.',
    image: '/images/cuisine_mediterranean.webp',
    alt: 'Charred Mediterranean octopus garnished with lemon wedges, herbs, and olive oil',
    regions: ['Cyclades', 'Amalfi', 'Levantine Coast', 'Andalusia'],
    signatureDishes: [
      { name: 'Grilled Aegean Octopus', origin: 'Paros', note: 'Slow-braised then charred with oregano, capers, and lemon.' },
      { name: 'Wood-Fired Flatbread', origin: 'Beirut', note: 'Blistered sourdough brushed with za’atar and early-harvest oil.' },
      { name: 'Salt-Baked Sea Bass', origin: 'Mallorca', note: 'Whole wild fish sealed in sea salt and fresh fennel fronds.' },
    ],
    editorsPick: 'The Table',
    editorsCity: 'Colaba, Mumbai',
  },
  {
    id: 'continental',
    name: 'Continental',
    tableCount: '31 Curated Tables',
    description: 'Classical tasting technique, cultured sauces, and seasonal plating craft.',
    image: '/images/editorial_plating.webp',
    alt: 'Chef plating delicate seasonal herbs and sauce with brass tweezers in warm kitchen light',
    regions: ['Paris', 'Vienna', 'London', 'Zurich'],
    signatureDishes: [
      { name: 'Beef Wellington', origin: 'London', note: 'Dry-aged tenderloin wrapped in wild mushroom duxelles and flaky pastry.' },
      { name: 'Sole Meunière', origin: 'Paris', note: 'Whole Dover sole gently browned in nutty beurre noisette and lemon.' },
      { name: 'Wiener Schnitzel', origin: 'Vienna', note: 'Paper-thin veal cutlet souffléd in clarified butter.' },
    ],
    editorsPick: 'Masque',
    editorsCity: 'Mahalaxmi, Mumbai',
  },
];

export const EXPERIENCE_MOODS: ExperienceMood[] = [
  {
    id: 'fine-dining',
    kicker: 'White-Tablecloth & Tasting Menus',
    title: 'Fine Dining',
    description: 'Rooms where pacing, acoustics, and culinary precision create an unforgettable evening.',
    image: '/images/mumbai_masque.webp',
    alt: 'Candlelit progressive Indian fine dining tasting course plated at Masque, Mumbai',
    spanClass: 'md:col-span-7',
    minHeightClass: 'min-h-[340px]',
    gradientClass: 'bg-gradient-to-t from-kado-obsidian via-kado-obsidian/80 to-transparent',
    curatedSpots: [
      { name: 'Masque', city: 'Mahalaxmi, Mumbai', vibe: 'Ten-course progressive Indian tasting menu' },
      { name: 'Wasabi by Morimoto', city: 'Colaba, Mumbai', vibe: 'Taj Mahal Palace omakase & Japanese room' },
      { name: 'The Table', city: 'Colaba, Mumbai', vibe: 'Refined farm-to-table global dining' },
    ],
  },
  {
    id: 'street-food',
    kicker: 'Spice Lanes & Heritage Stalls',
    title: 'Market & Street Trails',
    description: 'Morning spice traders and neighbourhood artisans keeping regional recipes alive.',
    image: '/images/story_spice_market.webp',
    alt: 'Vibrant bowls of red chili, turmeric, green cardamom, and whole Indian spices in morning light',
    spanClass: 'md:col-span-5',
    minHeightClass: 'min-h-[340px]',
    gradientClass: 'bg-gradient-to-t from-kado-obsidian via-kado-obsidian/80 to-transparent',
    curatedSpots: [
      { name: 'Crawford Market Spice Lane', city: 'South Mumbai', vibe: 'Fresh kokum, pepper & toasted masalas' },
      { name: 'Kala Ghoda Evening Walk', city: 'Fort, Mumbai', vibe: 'Seafood kitchens & heritage lanes' },
      { name: 'Dadar Morning Bazaar', city: 'Dadar, Mumbai', vibe: 'Coastal produce & seasonal blooms' },
    ],
  },
  {
    id: 'rooftop-dining',
    kicker: 'Golden Hour Horizons',
    title: 'Sea-Breeze Terraces',
    description: 'Open-sky tables overlooking the Arabian Sea, coastal skylines, and twilight breezes.',
    image: '/images/exp_rooftop.webp',
    alt: 'Golden hour rooftop dining terrace overlooking Mumbai Marine Drive bay with cocktails and mezze',
    spanClass: 'md:col-span-4',
    minHeightClass: 'min-h-[300px]',
    gradientClass: 'bg-gradient-to-t from-kado-obsidian via-kado-obsidian/80 to-transparent',
    curatedSpots: [
      { name: 'Marine Drive Golden Hour', city: 'South Mumbai', vibe: 'Twilight coastal views & citrus aperitifs' },
      { name: 'Colaba Harbourside', city: 'Apollo Bandar', vibe: 'Sea-breeze evenings after dinner' },
      { name: 'Lower Parel Mills', city: 'Kamala Mills', vibe: 'Courtyard bars & late-night plates' },
    ],
  },
  {
    id: 'cafe-culture',
    kicker: 'Slow Mornings & Roasteries',
    title: 'Café Culture',
    description: 'Sunlit neighbourhood salons devoted to single-origin brews and warm laminated pastry.',
    image: '/images/story_cafe_culture.webp',
    alt: 'Sunlit wooden cafe table with ceramic pour-over coffee carafe, latte art, and flaky croissant',
    spanClass: 'md:col-span-4',
    minHeightClass: 'min-h-[300px]',
    gradientClass: 'bg-gradient-to-t from-kado-obsidian via-kado-obsidian/80 to-transparent',
    curatedSpots: [
      { name: 'Kala Ghoda Coffee Corners', city: 'Fort, Mumbai', vibe: 'Art gallery lanes & cold brews' },
      { name: 'Bandra West Roasteries', city: 'Pali Hill, Mumbai', vibe: 'Leafy bungalows & sourdough bakes' },
      { name: 'Ballard Estate Classics', city: 'Fort, Mumbai', vibe: 'Irani chai & bentwood chairs' },
    ],
  },
  {
    id: 'luxury-brunch',
    kicker: 'Weekend Courtyard Tables',
    title: 'Sunday Brunch',
    description: 'Languid weekend mornings built around farm greens, warm sourdough, and bright cocktails.',
    image: '/images/mumbai_the_table.webp',
    alt: 'Bright farm-to-table brunch plates with sourdough bread, herbs, and fresh pasta on crisp linen',
    spanClass: 'md:col-span-4',
    minHeightClass: 'min-h-[300px]',
    gradientClass: 'bg-gradient-to-t from-kado-obsidian via-kado-obsidian/80 to-transparent',
    curatedSpots: [
      { name: 'The Table', city: 'Colaba, Mumbai', vibe: 'Farm-fresh greens & warm bread baskets' },
      { name: 'The Bombay Canteen', city: 'Lower Parel', vibe: 'Lively regional small-plate lunches' },
      { name: 'Britannia & Co.', city: 'Ballard Estate', vibe: 'Classic Saturday Berry Pulao feast' },
    ],
  },
  {
    id: 'hidden-gems',
    kicker: 'Historic Lanes & Whispered Addresses',
    title: 'Iconic Heritage Rooms',
    description:
      'Century-old Irani cafés, no-frills seafood institutions, and mill-compound rooms beloved by Mumbai locals.',
    image: '/images/mumbai_britannia.webp',
    alt: 'Classic Parsi Berry Pulao dish served in a nostalgic heritage cafe setting at Britannia & Co., Mumbai',
    spanClass: 'md:col-span-12',
    minHeightClass: 'min-h-[320px]',
    gradientClass: 'bg-gradient-to-r from-kado-obsidian via-kado-obsidian/85 to-transparent',
    curatedSpots: [
      { name: 'Britannia & Co.', city: 'Ballard Estate, Mumbai', vibe: 'Berry Pulao since 1923' },
      { name: 'Trishna', city: 'Kala Ghoda, Mumbai', vibe: 'Butter Pepper Garlic Crab legend' },
      { name: 'Masque', city: 'Mahalaxmi, Mumbai', vibe: 'Textile mill tasting destination' },
    ],
  },
];

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: 'indias-street-food-diaries',
    kicker: 'Cover Story · Culture',
    title: "India's Spice & Street Diaries",
    excerpt:
      "From dawn-lit spice sacks in South Mumbai to charcoal-grilled coastal seafood lanes in Kala Ghoda, an intimate look at the artisans keeping regional kitchens alive.",
    author: 'Aarav Kulkarni',
    date: 'Dec 12, 2026',
    readTime: '8 Min Read',
    image: '/images/story_spice_market.webp',
    alt: 'Colourful bowls of whole dried chilies, golden turmeric, cardamom, and saffron arranged in a traditional Indian spice market',
    featured: true,
    pullQuote:
      'In every alleyway, a recipe survives not in ink, but in the rhythm of a ladle striking iron at sunrise.',
    paragraphs: [
      'Before the morning traffic settles along Mumbai’s historic Fort and Crawford Market lanes, merchants open burlap sacks bursting with crimson Kashmiri chillies, bright turmeric, and emerald green cardamom harvested down the western coast.',
      'Across India, regional food is rarely hurried improvisation. It is deeply codified craft—often perfected over generations around a single dish. A seafood kitchen like Trishna or a Parsi institution like Britannia & Co. guards roasting, hydration, and spice ratios with quiet devotion.',
      'As fishing boats glide toward the harbour before dawn, coastal restaurants prepare the morning’s catch: sweet mud crab for sizzling pepper-garlic butter, silver pomfret for crisp frying, and freshly grated coconut for delicate curries.',
      'To eat with patience in Mumbai is to read the living archive of the city: who migrated there, what grew along the Konkan coast, and how warmth is offered to strangers without ceremony.',
    ],
  },
  {
    id: 'art-of-fine-dining',
    kicker: 'Gastronomy',
    title: 'The Art of Fine Dining',
    excerpt:
      'Inside the silent choreography of service, pacing, and restraint in modern tasting rooms like Mahalaxmi’s Masque.',
    author: 'Claire Beaumont',
    date: 'Dec 09, 2026',
    readTime: '6 Min Read',
    image: '/images/editorial_plating.webp',
    alt: 'Chef carefully plating microgreens with brass tweezers onto stoneware inside a calm tasting kitchen',
    pullQuote:
      'True luxury at the table feels effortless—like arriving at a home where every pause was anticipated.',
    paragraphs: [
      'A great dining room reveals its mastery in the moments between courses. Glasses are quietly replenished without interrupting conversation; plates arrive at exact serving warmth; lighting dims almost imperceptibly as evening settles.',
      'Modern tasting rooms—from Mahalaxmi textile mills to Colaba heritage buildings—are leaving behind theatrical stiffness in favour of warmth and narrative clarity. Chefs invite guests closer to the hearth, sharing stories of the fishermen, potters, and farmers behind each course.',
      'When restraint replaces spectacle, every single gesture—a linen napkin folded cleanly, a single drop of herb oil, a quiet recommendation—gains lasting emotional weight.',
    ],
  },
  {
    id: 'taste-of-italy',
    kicker: 'Craft & Ingredients',
    title: 'The Beauty of Four-Ingredient Pasta',
    excerpt:
      "Why ripe plum tomatoes, extra-virgin olive oil, sweet basil, and bronze-die noodles demand nothing more than patience.",
    author: 'Marco Bellini',
    date: 'Dec 04, 2026',
    readTime: '7 Min Read',
    image: '/images/cuisine_italian.webp',
    alt: 'Fresh handmade Italian ribbon pasta gleaming with ripe tomato sauce, basil leaves, and olive oil',
    pullQuote:
      'Simple cooking hides nothing. With four ingredients on the table, each one has to sing.',
    paragraphs: [
      'In early November, the hills south of Siena glow silver-green as families spread woven nets beneath centuries-old olive trees. Hours later, crates of green fruit emerge from the stone mill as peppery, emerald-hued olio nuovo.',
      'Lunch after the harvest is unpretentious and unforgettable: thick slices of charred country bread rubbed with garlic, drizzled generously with the morning’s first press, and finished with a pinch of sea salt.',
      'That reverence for ingredient provenance explains why a bowl of freshly rolled pasta tossed only with ripe tomatoes and sweet basil—or The Table’s beloved zucchini spaghetti—can outshine far more intricate plates.',
    ],
  },
  {
    id: 'rise-of-cafe-culture',
    kicker: 'Rituals',
    title: 'The Rise of Café Culture',
    excerpt:
      'How single-origin micro-roasteries and architectural bakeries became the new neighbourhood salon from Bandra to Kyoto.',
    author: 'Sora Takahashi',
    date: 'Nov 28, 2026',
    readTime: '5 Min Read',
    image: '/images/story_cafe_culture.webp',
    alt: 'Ceramic pour-over coffee carafe, cappuccino cup, and flaky butter croissant on a sunlit wooden cafe table',
    pullQuote:
      'A good café measures time not in Wi-Fi passwords, but in the cooling curve of a ceramic cup.',
    paragraphs: [
      'From minimalist cedar counters in Kyoto to leafy bungalow cafés in Bandra and tiled espresso bars in Ballard Estate, independent cafés have reclaimed their historic role as civic living rooms.',
      'Today’s roasters treat coffee with the same terroir-driven precision once reserved for wine: tracing altitude, harvest lot, and washed or natural processing directly back to individual farming cooperatives.',
      'Paired with naturally leavened sourdough pastries baked each morning, the daily coffee ritual has quietly become one of modern life’s finest small luxuries.',
    ],
  },
];

export const RECIPES: Recipe[] = [
  {
    id: 'classic-italian-pasta',
    title: 'Classic Italian Pasta',
    time: '25 Mins',
    difficulty: 'Easy',
    servingsBase: 4,
    summary:
      'Silky San Marzano tomato emulsion, sweet basil, and extra-virgin olive oil.',
    image: '/images/cuisine_italian.webp',
    alt: 'Bowl of Classic Italian Pasta tossed in glossy San Marzano tomato sauce with fresh green basil leaves',
    chefNote:
      'Always finish cooking the pasta directly in the tomato sauce with a splash of starchy boiling water for a glossy restaurant-grade emulsion.',
    ingredients: [
      { amount: 400, unit: 'g', item: 'Bronze-die spaghetti or linguine' },
      { amount: 800, unit: 'g', item: 'Whole peeled San Marzano tomatoes, crushed by hand' },
      { amount: 4, unit: 'tbsp', item: 'Extra-virgin olive oil, plus extra to finish' },
      { amount: 3, unit: 'cloves', item: 'Garlic, thinly sliced' },
      { amount: 1, unit: 'bunch', item: 'Fresh sweet basil leaves' },
      { amount: 60, unit: 'g', item: 'Parmigiano-Reggiano, finely grated' },
      { amount: null, unit: '', item: 'Sea salt & freshly cracked black pepper to taste' },
    ],
    steps: [
      'Bring a large pot of well-salted water to a gentle rolling boil.',
      'Warm the olive oil in a wide skillet over medium-low heat. Add sliced garlic and let it infuse slowly until pale golden and fragrant—do not brown.',
      'Pour in the crushed San Marzano tomatoes and a pinch of sea salt. Simmer uncovered for 12–15 minutes until lightly thickened and glossy.',
      'Cook the pasta until 2 minutes shy of al dente. Transfer directly to the skillet along with ½ cup of starchy pasta water.',
      'Toss vigorously over medium heat for 2 minutes until the sauce clings smoothly to every strand.',
      'Remove from heat, tear in fresh basil leaves, fold in Parmigiano-Reggiano, and finish with a ribbon of raw olive oil.',
    ],
  },
  {
    id: 'creamy-mushroom-risotto',
    title: 'Creamy Mushroom Risotto',
    time: '40 Mins',
    difficulty: 'Medium',
    servingsBase: 4,
    summary:
      'Arborio rice, roasted wild porcini, crispy sage, and 24-month Parmigiano.',
    image: '/images/recipe_risotto.webp',
    alt: 'Warm ceramic bowl of creamy wild mushroom risotto finished with crisp sage leaves and shaved Parmigiano',
    chefNote:
      'The secret to velvet texture is mantecatura—beating cold unsalted butter and grated cheese into the hot rice off the flame.',
    ingredients: [
      { amount: 320, unit: 'g', item: 'Carnaroli or Arborio risotto rice' },
      { amount: 350, unit: 'g', item: 'Wild mushrooms (porcini, chanterelle, cremini), sliced' },
      { amount: 1.2, unit: 'L', item: 'Warm rich vegetable or mushroom stock' },
      { amount: 150, unit: 'ml', item: 'Dry white wine (Pinot Grigio)' },
      { amount: 2, unit: 'shallots', item: 'Finely minced' },
      { amount: 60, unit: 'g', item: 'Cold unsalted butter, cubed' },
      { amount: 80, unit: 'g', item: '24-month Parmigiano-Reggiano, grated' },
      { amount: 10, unit: 'leaves', item: 'Fresh sage' },
    ],
    steps: [
      'Sear the sliced wild mushrooms in olive oil over high heat until caramelized and deeply golden. Season lightly and set aside.',
      'In a heavy-bottomed saucepan, soften the minced shallots gently in a tablespoon of butter until translucent.',
      'Add the rice and toast for 2 minutes, stirring constantly, until the edges turn slightly translucent.',
      'Deglaze with dry white wine and cook until nearly absorbed.',
      'Add warm stock one ladle at a time, stirring often and allowing each addition to absorb before adding the next (about 18–20 minutes).',
      'When the grains are tender with a delicate bite, pull from heat. Beat in cold butter and Parmigiano vigorously until creamy and wave-like.',
      'Fold through most of the roasted mushrooms and top each warm bowl with the remainder and crisp fried sage leaves.',
    ],
  },
  {
    id: 'chocolate-lava-cake',
    title: 'Chocolate Lava Cake',
    time: '20 Mins',
    difficulty: 'Medium',
    servingsBase: 4,
    summary:
      '70% single-origin dark chocolate fondant with a warm molten ganache heart.',
    image: '/images/recipe_lava_cake.webp',
    alt: 'Warm dark chocolate lava cake dusted with cocoa powder with molten ganache flowing onto a stoneware plate',
    chefNote:
      'Bake just until the outer rim feels set while the center still yields softly—every extra minute firms the molten heart.',
    ingredients: [
      { amount: 150, unit: 'g', item: '70% single-origin dark chocolate, finely chopped' },
      { amount: 115, unit: 'g', item: 'Unsalted butter, plus extra for ramekins' },
      { amount: 2, unit: 'whole', item: 'Large eggs, room temperature' },
      { amount: 2, unit: 'yolks', item: 'Large egg yolks, room temperature' },
      { amount: 65, unit: 'g', item: 'Caster sugar' },
      { amount: 35, unit: 'g', item: 'All-purpose flour, sifted' },
      { amount: 1, unit: 'pinch', item: 'Flaky sea salt & unsweetened cocoa for dusting' },
    ],
    steps: [
      'Preheat the oven to 200°C (400°F). Brush four 150ml ramekins generously with melted butter and dust lightly with cocoa powder.',
      'Melt the dark chocolate and butter together gently over a bain-marie, stirring until smooth and glossy. Let cool slightly.',
      'Whisk whole eggs, egg yolks, and caster sugar together until pale, thick, and ribbon-like.',
      'Fold the warm chocolate mixture gently into the whipped eggs using a silicone spatula.',
      'Sift in the flour and sea salt, folding just until no dry streaks remain.',
      'Divide evenly between the prepared ramekins and bake for 10–11 minutes until edges are firm and centers wobble gently.',
      'Rest 1 minute, then carefully invert onto warm dessert plates and serve immediately.',
    ],
  },
  {
    id: 'authentic-butter-chicken',
    title: 'Authentic Indian Butter Chicken',
    time: '50 Mins',
    difficulty: 'Medium',
    servingsBase: 4,
    summary:
      'Charred tandoori chicken simmered in velvety heirloom tomato and kasuri methi gravy.',
    image: '/images/recipe_butter_chicken.webp',
    alt: 'Rich Authentic Indian Butter Chicken in velvety orange tomato gravy swirled with cream beside blistered garlic naan',
    chefNote:
      'Lightly crush toasted dried fenugreek leaves (kasuri methi) between your palms right before finishing—it unlocks the unmistakable aroma.',
    ingredients: [
      { amount: 700, unit: 'g', item: 'Boneless chicken thighs, cut into large chunks' },
      { amount: 150, unit: 'g', item: 'Thick Greek yogurt' },
      { amount: 2, unit: 'tbsp', item: 'Ginger-garlic paste' },
      { amount: 1.5, unit: 'tbsp', item: 'Kashmiri red chili powder' },
      { amount: 600, unit: 'g', item: 'Ripe plum tomatoes, halved' },
      { amount: 40, unit: 'g', item: 'Raw cashews, soaked in warm water' },
      { amount: 60, unit: 'g', item: 'Unsalted butter & 80ml heavy cream' },
      { amount: 1, unit: 'tbsp', item: 'Kasuri methi (dried fenugreek leaves), toasted' },
    ],
    steps: [
      'Marinate chicken with yogurt, half the ginger-garlic paste, Kashmiri chili powder, and salt for at least 30 minutes.',
      'Broil or sear the marinated chicken on a cast-iron griddle until lightly charred at the edges. Set aside.',
      'In a heavy pot, simmer tomatoes, soaked cashews, remaining ginger-garlic paste, and a splash of water for 15 minutes until soft.',
      'Blend the tomato mixture until completely silky, then pass through a fine-mesh sieve back into the pot.',
      'Stir in butter, a pinch of garam masala, and a touch of honey. Simmer gently for 8 minutes.',
      'Add the charred chicken and simmer 6–8 minutes until cooked through and steeped in the makhani sauce.',
      'Finish with heavy cream and crushed kasuri methi. Serve hot with blistered garlic naan.',
    ],
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 0,
    quote:
      "The Food Journal took us from Saturday Berry Pulao at Britannia & Co. in Ballard Estate to a memorable ten-course dinner at Masque. It reads like a collector's print magazine and plans like a trusted Mumbai friend.",
    name: 'Ananya Mehra',
    initials: 'AM',
    role: 'Architectural Designer · Mumbai',
    avatarBg: 'bg-light-primary text-light-on-primary',
  },
  {
    id: 1,
    quote:
      'Every Sunday starts with their newsletter and a recipe from the test kitchen. Their Creamy Mushroom Risotto has become a permanent ritual at our dinner table.',
    name: 'Julian Rossini',
    initials: 'JR',
    role: 'Wine Importer · London',
    avatarBg: 'bg-light-secondary text-light-on-secondary',
  },
  {
    id: 2,
    quote:
      "Booking Trishna for Butter Pepper Garlic Crab on our first night in Kala Ghoda was unforgettable. Every recommendation feels genuinely lived-in and thoughtfully vetted.",
    name: 'Sophie Laurent',
    initials: 'SL',
    role: 'Creative Director · Paris',
    avatarBg: 'bg-light-primary text-light-on-primary',
  },
];
