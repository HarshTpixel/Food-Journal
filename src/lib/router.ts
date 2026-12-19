export type PageId = 'home' | 'menu' | 'restaurants' | 'stories' | 'blog' | 'about';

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
    kicker: 'Editorial Guide',
    summary: 'Cover story, revolving tasting belt, and editorial highlights.',
  },
  menu: {
    id: 'menu',
    href: '#/menu',
    label: 'Menu',
    kicker: 'Curated Plates',
    summary: 'À la carte selections, regional flavour dossiers, and flight builder.',
  },
  restaurants: {
    id: 'restaurants',
    href: '#/restaurants',
    label: 'Restaurants',
    kicker: 'Dining Guide',
    summary: 'Six vetted Mumbai dining rooms, from tasting menus to Irani cafés.',
  },
  stories: {
    id: 'stories',
    href: '#/stories',
    label: 'Stories',
    kicker: 'The Journal',
    summary: 'Essays, chef portraits, test-kitchen recipes, and reader notes.',
  },
  blog: {
    id: 'blog',
    href: '#/blog',
    label: 'Blog',
    kicker: 'Field Notes',
    summary: 'Dispatches, market walks, kitchen notes, and city dining guides.',
  },
  about: {
    id: 'about',
    href: '#/about',
    label: 'About',
    kicker: 'Editorial Desk',
    summary: 'Our philosophy, masthead, and weekly Sunday dispatch.',
  },
};

export const NAV_ORDER: PageId[] = [
  'home',
  'menu',
  'restaurants',
  'stories',
  'blog',
  'about',
];

const LEGACY_REDIRECTS: Record<string, PageId> = {
  menus: 'menu',
  'tasting-belt': 'home',
  'dish-orbit': 'menu',
  flavours: 'menu',
  experiences: 'restaurants',
  'chef-stories': 'stories',
  journal: 'stories',
  recipes: 'stories',
  articles: 'blog',
  posts: 'blog',
};

const VALID_PAGES = new Set<string>(NAV_ORDER);

export function parseHashRoute(hash: string): PageId {
  const cleaned = hash.replace(/^#\/?/, '').trim().toLowerCase();
  if (!cleaned || cleaned === '/') return 'home';
  if (VALID_PAGES.has(cleaned)) return cleaned as PageId;
  if (LEGACY_REDIRECTS[cleaned]) return LEGACY_REDIRECTS[cleaned];
  return 'home';
}

export function getPageHref(page: PageId): string {
  return PAGES[page].href;
}
