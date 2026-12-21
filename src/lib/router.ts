import { SLUG_TO_CONTENT, type ContentRef, type PageId } from './seo';

export type { PageId } from './seo';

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
    href: '/',
    label: 'Home',
    kicker: 'Editorial Guide',
    summary: 'Cover story, revolving tasting belt, and editorial highlights.',
  },
  menu: {
    id: 'menu',
    href: '/menu',
    label: 'Menu',
    kicker: 'Curated Plates',
    summary: 'À la carte selections, regional flavour dossiers, and flight builder.',
  },
  restaurants: {
    id: 'restaurants',
    href: '/restaurants',
    label: 'Restaurants',
    kicker: 'Dining Guide',
    summary: 'Six vetted Mumbai dining rooms, from tasting menus to Irani cafés.',
  },
  stories: {
    id: 'stories',
    href: '/stories',
    label: 'Stories',
    kicker: 'The Journal',
    summary: 'Essays, chef portraits, test-kitchen recipes, and reader notes.',
  },
  blog: {
    id: 'blog',
    href: '/blog',
    label: 'Blog',
    kicker: 'Field Notes',
    summary: 'Dispatches, market walks, kitchen notes, and city dining guides.',
  },
  about: {
    id: 'about',
    href: '/about',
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
  home: 'home',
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

const LEGACY_CONTENT_REDIRECTS: Record<string, string> = {
  'khari-baoli-spice-market': 'spice-market',
  'intimate-counter-dining': 'counter-dining',
  'restaurant-style-risotto': 'risotto-tips',
  'sunday-table-rituals': 'sunday-table',
  'hidden-florence-trattorias': 'florence-eats',
  'golden-hour-rooftop-dining': 'rooftop-dining',
  'india-street-food-diaries': 'street-food',
  'art-of-fine-dining': 'fine-dining',
  'four-ingredient-pasta': 'simple-pasta',
  'rise-of-cafe-culture': 'cafe-culture',
  'chef-vikramaditya-nair': 'chef-nair',
  'classic-italian-pasta': 'tomato-pasta',
  'creamy-mushroom-risotto': 'mushroom-risotto',
  'chocolate-lava-cake': 'lava-cake',
  'butter-chicken-recipe': 'butter-chicken',
  'masque-mumbai': 'masque',
  'bombay-canteen-mumbai': 'bombay-canteen',
  'the-table-colaba': 'the-table',
  'wasabi-by-morimoto': 'wasabi',
  'trishna-mumbai': 'trishna',
  'britannia-and-co': 'britannia',
};

const VALID_PAGES = new Set<string>(NAV_ORDER);

export interface ParsedRoute {
  page: PageId;
  content: ContentRef | null;
  normalizedPath: string;
  wasLegacyHash: boolean;
  isNotFound: boolean;
}

export function normalizeSlug(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/^#+/, '')
    .replace(/^\/+|\/+$/g, '')
    .replace(/[^a-z0-9-/]/g, '-')
    .replace(/-+/g, '-');
}

export function parseRoutePath(pathname: string, hash = ''): ParsedRoute {
  const hasHashRoute = /^#\/?[a-z0-9]/i.test(hash.trim());
  const rawSegmentSource = hasHashRoute ? hash.replace(/^#\/?/, '') : pathname;
  const cleaned = normalizeSlug(rawSegmentSource);

  const segments = cleaned ? cleaned.split('/').filter(Boolean) : [];
  const rawLeaf = segments[segments.length - 1] ?? '';
  const leaf = LEGACY_CONTENT_REDIRECTS[rawLeaf] ?? rawLeaf;

  if (!leaf || leaf === 'index.html') {
    return {
      page: 'home',
      content: null,
      normalizedPath: '/',
      wasLegacyHash: hasHashRoute,
      isNotFound: false,
    };
  }

  // Exact match to any dedicated article, blog post, recipe, or restaurant URL
  const contentMatch = SLUG_TO_CONTENT[leaf];
  if (
    contentMatch &&
    (segments.length === 1 || (segments.length === 2 && VALID_PAGES.has(segments[0])))
  ) {
    return {
      page: contentMatch.parentPage,
      content: { kind: contentMatch.kind, id: contentMatch.id },
      normalizedPath: contentMatch.seo.path,
      wasLegacyHash: hasHashRoute,
      isNotFound: false,
    };
  }

  // Exact match to a top-level page
  if (segments.length === 1 && VALID_PAGES.has(leaf) && leaf !== 'home') {
    const page = leaf as PageId;
    return {
      page,
      content: null,
      normalizedPath: PAGES[page].href,
      wasLegacyHash: hasHashRoute,
      isNotFound: false,
    };
  }

  // Legacy path or /home redirect
  if (segments.length === 1 && LEGACY_REDIRECTS[leaf]) {
    const page = LEGACY_REDIRECTS[leaf];
    return {
      page,
      content: null,
      normalizedPath: PAGES[page].href,
      wasLegacyHash: hasHashRoute,
      isNotFound: false,
    };
  }

  return {
    page: 'home',
    content: null,
    normalizedPath: pathname || '/',
    wasLegacyHash: hasHashRoute,
    isNotFound: true,
  };
}

export function getPageHref(page: PageId): string {
  return PAGES[page].href;
}

export function navigatePath(path: string, replace = false): void {
  if (typeof window === 'undefined') return;
  const current = window.location.pathname + window.location.hash;
  if (current === path) return;
  if (replace) {
    window.history.replaceState(null, '', path);
  } else {
    window.history.pushState(null, '', path);
  }
}
