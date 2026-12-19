import {
  CUISINE_GUIDES,
  EDITORIAL_INTRO_ACCENT_IMAGE,
  EDITORIAL_INTRO_MAIN_IMAGE,
  EXPERIENCE_MOODS,
  RECIPES,
  RESTAURANTS,
  type JournalArticle,
} from './journalData';

export type BlogCategory =
  | 'All'
  | 'Travel & Markets'
  | 'Craft & Technique'
  | 'Restaurants'
  | 'Rituals';

export interface BlogPost extends JournalArticle {
  category: Exclude<BlogCategory, 'All'>;
  authorRole: string;
  tags: string[];
  location: string;
}

export const BLOG_CATEGORIES: BlogCategory[] = [
  'All',
  'Travel & Markets',
  'Craft & Technique',
  'Restaurants',
  'Rituals',
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'blog-morning-spice-markets',
    category: 'Travel & Markets',
    kicker: 'Field Notes · Old Delhi',
    title: 'Before Sunrise at Khari Baoli',
    excerpt:
      'Walking Asia’s oldest wholesale spice lane at 5:30 AM, where hand-sorted Tellicherry pepper, green cardamom, and dried kokum set the rhythm of the kitchen day.',
    author: 'Aarav Kulkarni',
    authorRole: 'India Correspondent',
    date: 'Dec 16, 2026',
    readTime: '6 Min Read',
    location: 'New Delhi, India',
    tags: ['Spices', 'Markets', 'Heritage'],
    image: '/images/story_spice_market.webp',
    alt: 'Vibrant bowls of red chili, golden turmeric, cardamom, and whole Indian spices arranged at a morning market',
    featured: true,
    pullQuote:
      'By seven o’clock, the entire neighbourhood smells of toasted coriander and cardamom hulls drifting down from the rooftops.',
    paragraphs: [
      'If you arrive at Khari Baoli after nine in the morning, the lane belongs to porters, brass bells, and the sharp choreography of handcarts. Arrive three hours earlier, and the market reads like a quiet library of aroma.',
      'Beneath shuttered sandstone arches, spice merchants open burlap sacks of deep-crimson Kashmiri chillies and emerald green cardamom harvested only weeks earlier in Idukki. Buyers rarely check invoices first—they crush a single seed between thumb and palm, waiting for the bright citrus oil to rise.',
      'For the chefs cooking live-fire tasting menus across modern New Delhi, these dawn walks are irreplaceable. One late-monsoon rain shifts the sweetness of dried kokum; a cooler winter sweetens black carrots for fermented kanji. Cooking honestly begins long before a flame touches iron.',
      'Before leaving, pause at the corner tea kettle for ginger chai poured into unglazed clay kulhads. The wet earth aroma clinging to the rim is the quietest reminder that flavour is always rooted in place.',
    ],
  },
  {
    id: 'blog-art-of-the-counter',
    category: 'Restaurants',
    kicker: 'Dining Rooms · Kyoto',
    title: 'Why the Twelve-Seat Counter Feels So Intimate',
    excerpt:
      'From unvarnished hinoki counters in Kyoto to candlelit open passes in Paris, dining shoulder to shoulder with the cook changes how a meal unfolds.',
    author: 'Sora Takahashi',
    authorRole: 'East Asia Editor',
    date: 'Dec 11, 2026',
    readTime: '5 Min Read',
    location: 'Kyoto, Japan',
    tags: ['Counters', 'Hospitality', 'Design'],
    image: CUISINE_GUIDES[2].image,
    alt: 'Precision Japanese omakase sushi nigiri and miso-glazed black cod served on dark ceramic ware',
    pullQuote:
      'At a good counter, you stop watching the clock and begin watching the steady confidence of the chef’s hands.',
    paragraphs: [
      'The formal dining table places a quiet stage curtain between kitchen and guest. The counter removes it completely. Every knife stroke, brush of aged soy, and pause over warm shari happens at arm’s length.',
      'When restaurants shrink from eighty seats to twelve, service softens into conversation. You learn why this week’s mackerel demanded twenty minutes less cure, or which small potter fired the celadon plate holding your broth.',
      'Perhaps that is why the world’s most memorable reservations today are rarely grand crystal chandeliers—they are slender timber ledges lit warmly from above, designed for unhurried attention.',
    ],
  },
  {
    id: 'blog-patient-risotto',
    category: 'Craft & Technique',
    kicker: 'Kitchen Notes · Test Kitchen',
    title: 'Three Rules for Restaurant-Level Risotto at Home',
    excerpt:
      'No constant arm-aching stirring required: how warm stock, cold butter mantecatura, and toasted Carnaroli unlock glossy perfection every time.',
    author: 'Elena Vance-Moretti',
    authorRole: 'Editor-in-Chief',
    date: 'Dec 06, 2026',
    readTime: '4 Min Read',
    location: 'Milan, Italy',
    tags: ['Italian', 'Technique', 'Home Cooking'],
    image: RECIPES[1].image,
    alt: 'Creamy wild mushroom risotto topped with crisp sage leaves and shaved Parmigiano',
    pullQuote:
      'A finished risotto should ripple outward across the plate like a slow wave—never stand stiff in a mound.',
    paragraphs: [
      'Most home cooks are taught that risotto demands thirty minutes of relentless stirring. In truth, constant agitation breaks delicate starch pearls and cools the pan. What matters far more is gentle, even heat and stock kept steadily at a bare simmer.',
      'First, toast the dry rice in olive oil until the edges turn translucent and emit a faint nutty aroma. Second, add warm stock only one ladle at a time, giving the pot a confident stir every two minutes while letting each addition nearly absorb.',
      'Finally—and most importantly—pull the pan completely off the heat while the grain still has a whisper of firmness at its core. Fold in cubed refrigerator-cold butter and finely grated 24-month Parmigiano vigorously. That thermal shock creates the velvety sheen you taste in northern Italian trattorias.',
    ],
  },
  {
    id: 'blog-sunday-bread-and-wine',
    category: 'Rituals',
    kicker: 'Table Culture · Essays',
    title: 'In Praise of the Unhurried Sunday Table',
    excerpt:
      'Warm country sourdough, salted cultured butter, and a single carafe of chilled red: why the simplest gathering often lingers longest in memory.',
    author: 'Claire Beaumont',
    authorRole: 'Paris Columnist',
    date: 'Nov 30, 2026',
    readTime: '5 Min Read',
    location: 'Paris, France',
    tags: ['Bread', 'Wine', 'Gatherings'],
    image: EDITORIAL_INTRO_ACCENT_IMAGE,
    alt: 'Artisan crusty sourdough bread beside cultured butter and wine glass on warm linen',
    pullQuote:
      'Hospitality rarely improves with a fourth course; it deepens when the host sits down while the bread is still warm.',
    paragraphs: [
      'Somewhere along the way, hosting became confused with choreography. Menus grew longer, plating grew fussier, and the cook spent the best half of the evening facing the stove rather than the table.',
      'Across Europe and India alike, the meals guests recall years later share the opposite instinct: one deeply flavourful centrepiece, generous bread torn by hand, good salt, and no rush to clear the plates.',
      'This Sunday, consider setting out a blistered loaf, good cultured butter flaked with sea salt, and a bottle opened early enough to breathe. Let the conversation carry the rest.',
    ],
  },
  {
    id: 'blog-florence-cellar-tables',
    category: 'Restaurants',
    kicker: 'City Guide · Tuscany',
    title: 'Finding Florence’s Quietest Trattorias After Dusk',
    excerpt:
      'Step two streets away from the cathedral squares to find vaulted stone rooms pouring estate Chianti beside hand-cut tagliolini and truffle butter.',
    author: 'Marco Bellini',
    authorRole: 'Italy Contributing Editor',
    date: 'Nov 24, 2026',
    readTime: '7 Min Read',
    location: 'Florence, Italy',
    tags: ['Florence', 'Trattoria', 'Travel'],
    image: RESTAURANTS[2].image,
    alt: 'Sunlit dining room table spread with zucchini spaghetti, sourdough bread, and farm-fresh greens',
    pullQuote:
      'Follow the sound of glasses clinking inside unlit archways rather than menus printed in five languages.',
    paragraphs: [
      'In historic cities, the loudest dining rooms rarely hold the truest kitchens. In Florence’s Oltrarno district, walk past the riverfront lanterns until the stone alleys narrow and the air cools.',
      'Look for hand-chalked daily menus of no more than eight dishes: ribollita thickened with yesterday’s unsalted Tuscan loaf, braised wild boar pappardelle, or egg-rich tagliolini kissed with Umbrian truffle shaved tableside.',
      'Ask for the house carafe from a neighbouring hill rather than chasing rare labels—you will taste the exact limestone soil supporting the street beneath your feet.',
    ],
  },
  {
    id: 'blog-rooftop-golden-hour',
    category: 'Rituals',
    kicker: 'Atmosphere · Singapore',
    title: 'How Light Shapes What We Taste at Dusk',
    excerpt:
      'Why open-sky terraces, low amber candlelight, and cool twilight breezes quietly sharpen our appetite for citrus, char, and botanical aperitifs.',
    author: 'Elena Vance-Moretti',
    authorRole: 'Editor-in-Chief',
    date: 'Nov 19, 2026',
    readTime: '4 Min Read',
    location: 'Singapore',
    tags: ['Atmosphere', 'Rooftops', 'Drinks'],
    image: EXPERIENCE_MOODS[2].image,
    alt: 'Golden hour rooftop dining terrace overlooking Mumbai Marine Drive bay with cocktails and mezze',
    pullQuote:
      'Great restaurants design lighting with the same discipline as seasoning—never harsh, always warm at eye level.',
    paragraphs: [
      'As daylight softens from sharp white to deep amber, the nervous system exhales. Notice how a chilled bitter aperitif with charred rosemary or yuzu peel suddenly tastes rounder under an open sky than under midday office glare.',
      'Architects of destination rooftops understand this interplay instinctively. Low linen-toned stone keeps the table readable without stealing focus from the horizon, letting guests watch evening settle over wood-fired plates.',
      'For a dish celebrating brightness—charred octopus with preserved lemon, or blistered coastal prawns—no pairing competes with the final twenty minutes of sunset.',
    ],
  },
];

export const BLOG_HERO_FALLBACK_IMAGE = EDITORIAL_INTRO_MAIN_IMAGE;
