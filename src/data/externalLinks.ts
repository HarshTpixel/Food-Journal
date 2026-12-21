export const OFFICIAL_EXTERNAL_LINKS = {
  masque: 'https://www.masquerestaurant.com/',
  bombayCanteen: 'https://thebombaycanteen.com/',
  theTable: 'https://foodmatters.in/the-table',
  wasabi:
    'https://www.tajhotels.com/en-in/hotels/the-taj-mahal-palace-mumbai/restaurants/wasabi-by-morimoto-restaurant/',
  asias50Best: 'https://www.theworlds50best.com/asia/en/',
  incredibleIndia: 'https://www.incredibleindia.gov.in/',
  spicesBoardIndia: 'https://www.indianspices.com/',
} as const;

export const RESTAURANT_OFFICIAL_SITES: Record<string, { url: string; label: string }> = {
  'masque-mumbai': {
    url: OFFICIAL_EXTERNAL_LINKS.masque,
    label: 'Visit Masque official website',
  },
  'the-bombay-canteen': {
    url: OFFICIAL_EXTERNAL_LINKS.bombayCanteen,
    label: 'Visit The Bombay Canteen official website',
  },
  'the-table-colaba': {
    url: OFFICIAL_EXTERNAL_LINKS.theTable,
    label: 'Visit The Table official website',
  },
  'wasabi-by-morimoto': {
    url: OFFICIAL_EXTERNAL_LINKS.wasabi,
    label: 'Visit Wasabi by Morimoto at Taj Hotels',
  },
};

export interface FaqEntry {
  question: string;
  answerText: string;
  keyword: 'Mumbai restaurants' | 'Indian recipes';
}

export const HOME_FAQ_ITEMS: FaqEntry[] = [
  {
    keyword: 'Mumbai restaurants',
    question: 'Where Can You Find the Best Mumbai Restaurants?',
    answerText:
      "The strongest concentration of vetted Mumbai restaurants sits across South Mumbai and Lower Parel—from Masque's ten-course tasting menu in Mahalaxmi and Wasabi by Morimoto inside The Taj Mahal Palace to farm-to-table dining at The Table in Colaba and regional sharing plates at The Bombay Canteen. Use our interactive Mumbai restaurant guide to compare neighborhoods, budgets, and cuisines.",
  },
  {
    keyword: 'Mumbai restaurants',
    question: 'Which Mumbai Restaurants Offer the Best Value Under ₹3,500?',
    answerText:
      "For unforgettable Mumbai restaurants under ₹3,500 for two, start with sizzling Butter Pepper Garlic Crab at Trishna in Kala Ghoda, century-old Parsi Berry Pulao at Britannia & Co. in Ballard Estate, or regional small plates at The Bombay Canteen. You can also explore official destination dining notes on Incredible India.",
  },
  {
    keyword: 'Indian recipes',
    question: 'How Do You Cook Authentic Indian Recipes at Home?',
    answerText:
      "Great Indian recipes depend on roasting whole spices gently, layering aromatics slowly, and finishing sauces with fresh herbs right before serving. Start with our authentic Indian butter chicken recipe, which pairs charred tandoori chicken with silky tomato-cashew makhani gravy, then browse all chef-tested dishes in our stories and recipe archive.",
  },
  {
    keyword: 'Indian recipes',
    question: 'What Essential Spices Improve Indian Recipes Immediately?',
    answerText:
      "Stocking fresh green cardamom, Kashmiri red chilli, Tellicherry black pepper, dried kokum, and kasuri methi elevates everyday Indian recipes within minutes. Read our dawn walk inside Khari Baoli spice market and India's spice and street diaries, or check harvest standards through the Spices Board India.",
  },
];
