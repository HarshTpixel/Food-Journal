export type PageId =
  | 'home'
  | 'restaurants'
  | 'menus'
  | 'tasting-belt'
  | 'dish-orbit'
  | 'flavours'
  | 'chef-stories'
  | 'journal'
  | 'recipes'
  | 'experiences'
  | 'about';

export const MENU_FAMILY_PAGES: PageId[] = [
  'menus',
  'tasting-belt',
  'dish-orbit',
  'flavours',
];

export interface PageMeta {
  id: PageId;
  href: string;
  label: string;
  kicker: string;
  summary: string;
}

export const PAGES: Record<PageId, PageMeta> = {
  home: {
    id: 'home',
    href: '#/home',
    label: 'Home',
    kicker: 'Issue 14',
    summary: '3D showcase hero and index to every chapter of The Food Journal.',
  },
  restaurants: {
    id: 'restaurants',
    href: '#/restaurants',
    label: 'Restaurants',
    kicker: 'Curated Dining Guide',
    summary: 'Vetted dining rooms across four signature atmospheres and our evening curator.',
  },
  menus: {
    id: 'menus',
    href: '#/menus',
    label: 'À La Carte',
    kicker: 'Curated Plates',
    summary: 'Compose a personal flight from partner kitchens and test-kitchen classics.',
  },
  'tasting-belt': {
    id: 'tasting-belt',
    href: '#/tasting-belt',
    label: 'Tasting Belt',
    kicker: 'Revolving Counter',
    summary: 'Drag or flick through signature plates rotating along the evening counter.',
  },
  'dish-orbit': {
    id: 'dish-orbit',
    href: '#/dish-orbit',
    label: 'Dish Orbit',
    kicker: 'Signature Carousel',
    summary: 'Inspect chef notes, ingredients, and ratings across five headline dishes.',
  },
  flavours: {
    id: 'flavours',
    href: '#/flavours',
    label: 'World of Flavours',
    kicker: 'Global Palate',
    summary: 'Six regional culinary dossiers tracing heritage ingredients and favourite tables.',
  },
  'chef-stories': {
    id: 'chef-stories',
    href: '#/chef-stories',
    label: 'Chef Stories',
    kicker: 'Behind the Apron',
    summary: 'Long-form portraits of chef-patrons and notes from our discerning readers.',
  },
  journal: {
    id: 'journal',
    href: '#/journal',
    label: 'Food Journal',
    kicker: 'Editorial Dispatches',
    summary: 'Culture essays, travel diaries, and stories beyond the plate.',
  },
  recipes: {
    id: 'recipes',
    href: '#/recipes',
    label: 'Recipes',
    kicker: 'Test Kitchen',
    summary: 'Tested heirloom recipes with interactive servings scaling.',
  },
  experiences: {
    id: 'experiences',
    href: '#/experiences',
    label: 'Experiences',
    kicker: 'Curated Moods',
    summary: 'Find your next dining mood from night markets to hidden courtyards.',
  },
  about: {
    id: 'about',
    href: '#/about',
    label: 'About Us',
    kicker: 'Editor’s Note',
    summary: 'Our philosophy, editorial desk, and Sunday newsletter dispatch.',
  },
};

const VALID_PAGES = new Set<string>(Object.keys(PAGES));

export function parseHashRoute(hash: string): PageId {
  const cleaned = hash.replace(/^#\/?/, '').trim().toLowerCase();
  if (!cleaned || cleaned === '/') return 'home';
  if (VALID_PAGES.has(cleaned)) return cleaned as PageId;
  return 'home';
}

export function getPageHref(page: PageId): string {
  return PAGES[page].href;
}

export function isMenuFamilyPage(page: PageId): boolean {
  return MENU_FAMILY_PAGES.includes(page);
}
