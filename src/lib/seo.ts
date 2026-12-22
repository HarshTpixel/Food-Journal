import { BLOG_POSTS, type BlogPost } from '../data/blogData';
import { HOME_FAQ_ITEMS } from '../data/externalLinks';
import {
  CHEF_SPOTLIGHT,
  JOURNAL_ARTICLES,
  RECIPES,
  RESTAURANTS,
  type JournalArticle,
  type Recipe,
  type Restaurant,
} from '../data/journalData';

export type PageId = 'home' | 'menu' | 'restaurants' | 'stories' | 'blog' | 'about';
export type ContentKind = 'blog' | 'article' | 'recipe' | 'restaurant';

export interface ContentRef {
  kind: ContentKind;
  id: string;
}

export interface SeoEntry {
  path: string;
  title: string;
  description: string;
  ogType: 'website' | 'article';
  image?: string;
  keywords?: string;
}

export const SITE_NAME = 'The Food Journal';
export const SITE_ORIGIN = 'https://food-journal-seo.vercel.app';
export const SITE_LAST_MODIFIED = '2026-12-21T00:00:00Z';
export const SITE_DEFAULT_PUBLISHED = '2026-11-15T00:00:00Z';
export const DEFAULT_OG_IMAGE = '/images/hero_table.webp';

export function toIsoDate(raw?: string): string {
  if (!raw) return SITE_DEFAULT_PUBLISHED;
  const parsed = Date.parse(raw);
  if (!Number.isNaN(parsed)) {
    return new Date(parsed).toISOString().replace(/\.\d{3}Z$/, 'Z');
  }
  return SITE_DEFAULT_PUBLISHED;
}

export function getContentDates(content?: ContentRef | null): {
  datePublished: string;
  dateModified: string;
} {
  if (content?.kind === 'blog') {
    const post = resolveBlogPostById(content.id);
    if (post) return { datePublished: toIsoDate(post.date), dateModified: SITE_LAST_MODIFIED };
  }
  if (content?.kind === 'article') {
    const article = resolveArticleById(content.id);
    if (article) return { datePublished: toIsoDate(article.date), dateModified: SITE_LAST_MODIFIED };
  }
  return { datePublished: SITE_DEFAULT_PUBLISHED, dateModified: SITE_LAST_MODIFIED };
}

export const PAGE_SEO: Record<PageId, SeoEntry> = {
  home: {
    path: '/',
    title: "The Food Journal: Mumbai's Best Restaurants & Secret Menus",
    description:
      "Discover Mumbai's best restaurants, fine dining tasting menus, coastal seafood icons, Parsi cafés, and tested Indian recipes in The Food Journal.",
    ogType: 'website',
    image: '/images/hero_table.webp',
    keywords:
      'Mumbai restaurants, food magazine, fine dining Mumbai, Indian recipes, coastal seafood, Parsi café',
  },
  menu: {
    path: '/menu',
    title: 'Must-Try Mumbai Dishes & World Cuisine Menus | Food Journal',
    description:
      'Browse curated à la carte plates and six world cuisine guides covering Indian, Italian, Japanese, Asian, and Mediterranean dining across Mumbai.',
    ogType: 'website',
    image: '/images/cuisine_italian.webp',
    keywords:
      'Mumbai menus, world cuisine guide, Indian tasting plates, Japanese omakase, Italian pasta, coastal food',
  },
  restaurants: {
    path: '/restaurants',
    title: '6 Best Mumbai Restaurants Locals Actually Book First',
    description:
      'Compare six vetted Mumbai restaurants on an interactive neighborhood map—filter Mahalaxmi, Colaba, and Kala Ghoda spots by budget, area, and cuisine.',
    ogType: 'website',
    image: '/images/mumbai_masque.webp',
    keywords:
      'best Mumbai restaurants, Mumbai dining map, Colaba restaurants, Kala Ghoda seafood, Mahalaxmi fine dining, Lower Parel',
  },
  stories: {
    path: '/stories',
    title: "Chef Secrets, Food Essays & Recipes You'll Crave Tonight",
    description:
      'Read long-form culinary stories, chef interviews, and four kitchen-tested recipes—from butter chicken and creamy risotto to Mumbai street food diaries.',
    ogType: 'website',
    image: '/images/story_spice_market.webp',
    keywords:
      'culinary stories, chef interviews, Indian recipes, butter chicken recipe, mushroom risotto, food essays',
  },
  blog: {
    path: '/blog',
    title: 'Dawn Spice Markets & Hidden Tables: Inside Our Food Blog',
    description:
      'Explore field notes, spice market walks, kitchen techniques, and city dining guides from Mumbai, Old Delhi, Kyoto, Florence, and Paris on our blog.',
    ogType: 'website',
    image: '/images/story_spice_market.webp',
    keywords:
      'food blog, spice market guide, restaurant tips, risotto technique, Florence trattorias, rooftop dining',
  },
  about: {
    path: '/about',
    title: 'How We Pick Every Mumbai Table | About The Food Journal',
    description:
      'Meet the editors behind The Food Journal, an independent culinary magazine covering Mumbai dining rooms, heritage kitchens, chef stories, and recipes.',
    ogType: 'website',
    image: '/images/editorial_plating.webp',
    keywords:
      'about The Food Journal, Mumbai food magazine, culinary editorial team, restaurant guide philosophy',
  },
};

export const CONTENT_SEO: Record<string, { kind: ContentKind; id: string; slug: string; parentPage: PageId; seo: SeoEntry }> = {
  // 6 Blog posts
  'blog-morning-spice-markets': {
    kind: 'blog',
    id: 'blog-morning-spice-markets',
    slug: 'spice-market',
    parentPage: 'blog',
    seo: {
      path: '/spice-market',
      title: "Inside Asia's Oldest Spice Market Before 6 AM",
      description:
        "Step inside Old Delhi's Khari Baoli spice market at dawn for Kashmiri chillies, green cardamom, and dried kokum sourced by top Indian chefs.",
      ogType: 'article',
      image: '/images/story_spice_market.webp',
      keywords: 'Khari Baoli spice market, Old Delhi spices, Indian spice market, Kashmiri chilli, green cardamom',
    },
  },
  'blog-art-of-the-counter': {
    kind: 'blog',
    id: 'blog-art-of-the-counter',
    slug: 'counter-dining',
    parentPage: 'blog',
    seo: {
      path: '/counter-dining',
      title: 'Why 12-Seat Chef Counters Beat Luxury Dining Rooms',
      description:
        'From Kyoto hinoki omakase bars to open kitchens, discover why intimate 12-seat counter dining transforms tasting menus and chef hospitality.',
      ogType: 'article',
      image: '/images/mumbai_wasabi.webp',
      keywords: 'counter dining, omakase bar Kyoto, chef counter experience, tasting menu hospitality',
    },
  },
  'blog-patient-risotto': {
    kind: 'blog',
    id: 'blog-patient-risotto',
    slug: 'risotto-tips',
    parentPage: 'blog',
    seo: {
      path: '/risotto-tips',
      title: 'Stop Stirring Forever: 3 Rules for Perfect Risotto',
      description:
        'Learn three pro kitchen secrets for creamy restaurant-style risotto at home using toasted Carnaroli rice, warm stock, and cold butter mantecatura.',
      ogType: 'article',
      image: '/images/recipe_risotto.webp',
      keywords: 'restaurant style risotto, creamy risotto tips, Carnaroli rice, mantecatura, Italian cooking',
    },
  },
  'blog-sunday-bread-and-wine': {
    kind: 'blog',
    id: 'blog-sunday-bread-and-wine',
    slug: 'sunday-table',
    parentPage: 'blog',
    seo: {
      path: '/sunday-table',
      title: 'The Effortless Sunday Dinner Trick Hosts Swear By',
      description:
        'Trade stressful multi-course hosting for warm country sourdough, cultured butter, and chilled wine with this essay on relaxed Sunday table rituals.',
      ogType: 'article',
      image: '/images/editorial_sourdough.webp',
      keywords: 'Sunday dinner ritual, sourdough bread hosting, cultured butter, dinner party ideas',
    },
  },
  'blog-florence-cellar-tables': {
    kind: 'blog',
    id: 'blog-florence-cellar-tables',
    slug: 'florence-eats',
    parentPage: 'blog',
    seo: {
      path: '/florence-eats',
      title: 'Skip Tourist Traps: Where Florence Eats After Dark',
      description:
        'Find quiet Oltrarno trattorias in Florence serving hand-cut truffle tagliolini, Tuscan ribollita, and estate Chianti steps from crowded squares.',
      ogType: 'article',
      image: '/images/mumbai_the_table.webp',
      keywords: 'hidden Florence trattorias, Oltrarno restaurants, Tuscan dining guide, truffle tagliolini, Chianti',
    },
  },
  'blog-rooftop-golden-hour': {
    kind: 'blog',
    id: 'blog-rooftop-golden-hour',
    slug: 'rooftop-dining',
    parentPage: 'blog',
    seo: {
      path: '/rooftop-dining',
      title: 'Why Food Actually Tastes Better at Sunset Rooftops',
      description:
        'Explore how twilight light, sea breezes, and warm candlelight heighten citrus, char, and craft aperitifs at open-sky rooftop dining terraces.',
      ogType: 'article',
      image: '/images/exp_rooftop.webp',
      keywords: 'rooftop dining sunset, golden hour cocktails, dining atmosphere, Mumbai Marine Drive views',
    },
  },

  // 4 Journal stories + 1 Chef Spotlight interview
  'indias-street-food-diaries': {
    kind: 'article',
    id: 'indias-street-food-diaries',
    slug: 'street-food',
    parentPage: 'stories',
    seo: {
      path: '/street-food',
      title: "India's Spice & Street Diaries: Where Chefs Actually Eat",
      description:
        "Follow South Mumbai spice lanes, Kala Ghoda seafood kitchens, and heritage Parsi recipes in our feature story on India's living food traditions.",
      ogType: 'article',
      image: '/images/story_spice_market.webp',
      keywords: 'India street food, Mumbai spice lanes, Kala Ghoda seafood, regional Indian cooking',
    },
  },
  'art-of-fine-dining': {
    kind: 'article',
    id: 'art-of-fine-dining',
    slug: 'fine-dining',
    parentPage: 'stories',
    seo: {
      path: '/fine-dining',
      title: 'What Really Separates Fine Dining From Just Fancy Food',
      description:
        'Go inside the pacing, warmth, and quiet choreography of modern tasting menus at Mumbai fine dining rooms like Masque and Colaba landmarks.',
      ogType: 'article',
      image: '/images/editorial_plating.webp',
      keywords: 'fine dining Mumbai, tasting menu guide, modern gastronomy, Masque dining room',
    },
  },
  'taste-of-italy': {
    kind: 'article',
    id: 'taste-of-italy',
    slug: 'simple-pasta',
    parentPage: 'stories',
    seo: {
      path: '/simple-pasta',
      title: 'Only 4 Ingredients: Why Simple Italian Pasta Wins',
      description:
        'Discover why ripe San Marzano tomatoes, extra-virgin olive oil, sweet basil, and bronze-die pasta rival the most complex restaurant dishes.',
      ogType: 'article',
      image: '/images/cuisine_italian.webp',
      keywords: 'four ingredient pasta, Italian cooking philosophy, San Marzano tomatoes, handmade pasta',
    },
  },
  'rise-of-cafe-culture': {
    kind: 'article',
    id: 'rise-of-cafe-culture',
    slug: 'cafe-culture',
    parentPage: 'stories',
    seo: {
      path: '/cafe-culture',
      title: 'How Tiny Coffee Roasteries Took Over Mumbai & Kyoto',
      description:
        'See how single-origin specialty coffee roasteries and sourdough bakeries became modern neighborhood salons across Bandra, Ballard Estate, and Kyoto.',
      ogType: 'article',
      image: '/images/story_cafe_culture.webp',
      keywords: 'café culture Mumbai, Bandra coffee roasteries, specialty coffee Kyoto, sourdough bakeries',
    },
  },
  'chef-vikramaditya-nair': {
    kind: 'article',
    id: 'chef-vikramaditya-nair',
    slug: 'chef-nair',
    parentPage: 'stories',
    seo: {
      path: '/chef-nair',
      title: "Chef Vikramaditya Nair's Secret to Coastal Fire Cooking",
      description:
        'Read our chef interview with Vikramaditya Nair on Kerala fermentation, wood-fired coastal seafood, and bringing global technique back to Mumbai.',
      ogType: 'article',
      image: '/images/chef_portrait.webp',
      keywords: 'Chef Vikramaditya Nair, coastal Indian cooking, Mumbai chef interview, live fire kitchen',
    },
  },

  // 4 Recipes
  'classic-italian-pasta': {
    kind: 'recipe',
    id: 'classic-italian-pasta',
    slug: 'tomato-pasta',
    parentPage: 'stories',
    seo: {
      path: '/tomato-pasta',
      title: '25-Minute Classic Italian Pasta That Tastes Restaurant-Made',
      description:
        'Make silky classic Italian tomato pasta in 25 minutes with San Marzano tomatoes, garlic, basil, Parmigiano, and starchy pasta water emulsion.',
      ogType: 'article',
      image: '/images/cuisine_italian.webp',
      keywords: 'classic Italian pasta recipe, quick tomato pasta, San Marzano sauce, easy pasta dinner',
    },
  },
  'creamy-mushroom-risotto': {
    kind: 'recipe',
    id: 'creamy-mushroom-risotto',
    slug: 'mushroom-risotto',
    parentPage: 'stories',
    seo: {
      path: '/mushroom-risotto',
      title: 'Foolproof Creamy Mushroom Risotto Recipe in 40 Minutes',
      description:
        'Cook velvety wild mushroom risotto with roasted porcini, crisp sage, white wine, and 24-month Parmigiano using this step-by-step home recipe.',
      ogType: 'article',
      image: '/images/recipe_risotto.webp',
      keywords: 'creamy mushroom risotto recipe, porcini risotto, Arborio rice recipe, Italian dinner',
    },
  },
  'chocolate-lava-cake': {
    kind: 'recipe',
    id: 'chocolate-lava-cake',
    slug: 'lava-cake',
    parentPage: 'stories',
    seo: {
      path: '/lava-cake',
      title: '20-Minute Molten Chocolate Lava Cake That Always Flows',
      description:
        'Bake rich 70% dark chocolate lava cakes in 20 minutes with a guaranteed molten ganache center, simple ingredients, and clear oven timing tips.',
      ogType: 'article',
      image: '/images/recipe_lava_cake.webp',
      keywords: 'chocolate lava cake recipe, molten chocolate fondant, easy 20 minute dessert, dark chocolate cake',
    },
  },
  'authentic-butter-chicken': {
    kind: 'recipe',
    id: 'authentic-butter-chicken',
    slug: 'butter-chicken',
    parentPage: 'stories',
    seo: {
      path: '/butter-chicken',
      title: 'The Authentic Butter Chicken Recipe Worth Skipping Takeout',
      description:
        'Master authentic Indian butter chicken at home with charred tandoori thighs, silky tomato-cashew makhani gravy, butter, cream, and kasuri methi.',
      ogType: 'article',
      image: '/images/recipe_butter_chicken.webp',
      keywords: 'authentic butter chicken recipe, Indian makhani curry, homemade murgh makhani, kasuri methi',
    },
  },

  // 6 Mumbai Restaurants
  'masque-mumbai': {
    kind: 'restaurant',
    id: 'masque-mumbai',
    slug: 'masque',
    parentPage: 'restaurants',
    seo: {
      path: '/masque',
      title: "Inside Masque: Is Mumbai's Famous Tasting Menu Worth It?",
      description:
        'Explore Masque in Mahalaxmi, Mumbai: a 10-course progressive Indian tasting menu by Chef Varun Totlani inside a restored mill, with prices and hours.',
      ogType: 'article',
      image: '/images/mumbai_masque.webp',
      keywords: 'Masque Mumbai, Mahalaxmi fine dining, Varun Totlani, progressive Indian tasting menu, Mumbai restaurants',
    },
  },
  'the-bombay-canteen': {
    kind: 'restaurant',
    id: 'the-bombay-canteen',
    slug: 'bombay-canteen',
    parentPage: 'restaurants',
    seo: {
      path: '/bombay-canteen',
      title: 'Why Everyone Still Lines Up at The Bombay Canteen',
      description:
        'Guide to The Bombay Canteen in Lower Parel, Mumbai—regional Indian sharing plates, inventive cocktails, chef highlights, hours, and booking tips.',
      ogType: 'article',
      image: '/images/mumbai_bombay_canteen.webp',
      keywords: 'The Bombay Canteen Mumbai, Lower Parel restaurants, Kamala Mills dining, regional Indian food',
    },
  },
  'the-table-colaba': {
    kind: 'restaurant',
    id: 'the-table-colaba',
    slug: 'the-table',
    parentPage: 'restaurants',
    seo: {
      path: '/the-table',
      title: "The Table Colaba: Mumbai's Iconic Farm-to-Table Brunch Spot",
      description:
        'Visit The Table in Colaba, Mumbai for farm-sourced salads, zucchini spaghetti, warm sourdough, wine pairings, prices, hours, and editorial notes.',
      ogType: 'article',
      image: '/images/mumbai_the_table.webp',
      keywords: 'The Table Colaba, Mumbai farm-to-table, zucchini spaghetti Mumbai, Colaba brunch restaurants',
    },
  },
  'wasabi-by-morimoto': {
    kind: 'restaurant',
    id: 'wasabi-by-morimoto',
    slug: 'wasabi',
    parentPage: 'restaurants',
    seo: {
      path: '/wasabi',
      title: "Inside Wasabi by Morimoto: Mumbai's Ultimate Omakase Splurge",
      description:
        'Discover Wasabi by Morimoto at The Taj Mahal Palace, Colaba—Tokyo-sourced omakase, Black Cod Miso, sake flights, dress code, and dining hours.',
      ogType: 'article',
      image: '/images/mumbai_wasabi.webp',
      keywords: 'Wasabi by Morimoto Mumbai, Taj Mahal Palace dining, Japanese omakase Colaba, Black Cod Miso',
    },
  },
  'trishna-kala-ghoda': {
    kind: 'restaurant',
    id: 'trishna-kala-ghoda',
    slug: 'trishna',
    parentPage: 'restaurants',
    seo: {
      path: '/trishna',
      title: 'Trishna Mumbai Review: Worth It for That Famous Garlic Crab?',
      description:
        'Plan your meal at Trishna in Kala Ghoda, Mumbai, famed for sizzling Butter Pepper Garlic Crab, lacy neer dosa, coastal seafood, prices, and hours.',
      ogType: 'article',
      image: '/images/mumbai_trishna.webp',
      keywords: 'Trishna Mumbai, Kala Ghoda seafood, Butter Pepper Garlic Crab, Mangalorean neer dosa',
    },
  },
  'britannia-and-co': {
    kind: 'restaurant',
    id: 'britannia-and-co',
    slug: 'britannia',
    parentPage: 'restaurants',
    seo: {
      path: '/britannia',
      title: 'Britannia & Co.: Why Mumbai Loves This 100-Year Parsi Café',
      description:
        'Explore Britannia & Co. in Ballard Estate, Mumbai—historic Parsi Irani café serving iconic Berry Pulao, Sali Boti, and caramel custard since 1923.',
      ogType: 'article',
      image: '/images/mumbai_britannia.webp',
      keywords: 'Britannia and Co Mumbai, Berry Pulao, Ballard Estate Parsi café, heritage Irani café Mumbai',
    },
  },
};

export const SLUG_TO_CONTENT: Record<string, { kind: ContentKind; id: string; parentPage: PageId; seo: SeoEntry }> =
  Object.values(CONTENT_SEO).reduce(
    (acc, entry) => {
      acc[entry.slug] = {
        kind: entry.kind,
        id: entry.id,
        parentPage: entry.parentPage,
        seo: entry.seo,
      };
      return acc;
    },
    {} as Record<string, { kind: ContentKind; id: string; parentPage: PageId; seo: SeoEntry }>
  );

export function getContentPath(id: string, fallbackPage: PageId = 'home'): string {
  return CONTENT_SEO[id]?.seo.path ?? PAGE_SEO[fallbackPage].path;
}

export function getContentParentPage(id: string): PageId {
  return CONTENT_SEO[id]?.parentPage ?? 'home';
}

export function resolveBlogPostById(id: string): BlogPost | null {
  return BLOG_POSTS.find((p) => p.id === id) ?? null;
}

export function resolveArticleById(id: string): JournalArticle | null {
  if (CHEF_SPOTLIGHT.interview.id === id) return CHEF_SPOTLIGHT.interview;
  return JOURNAL_ARTICLES.find((a) => a.id === id) ?? null;
}

export function resolveRecipeById(id: string): Recipe | null {
  return RECIPES.find((r) => r.id === id) ?? null;
}

export function resolveRestaurantById(id: string): Restaurant | null {
  return RESTAURANTS.find((r) => r.id === id) ?? null;
}

export function buildOrganizationSchema(origin: string = SITE_ORIGIN): Record<string, unknown> {
  const logoUrl = `${origin}/images/logo.jpg`;
  return {
    '@type': 'Organization',
    '@id': `${origin}/#organization`,
    name: SITE_NAME,
    legalName: SITE_NAME,
    alternateName: 'The Food Journal Mumbai Dining Guide',
    url: `${origin}/`,
    logo: {
      '@type': 'ImageObject',
      '@id': `${origin}/#logo`,
      url: logoUrl,
      contentUrl: logoUrl,
      width: 1024,
      height: 1024,
      caption: 'The Food Journal Logo',
    },
    image: logoUrl,
    description:
      "An independent food magazine and vetted dining guide celebrating Mumbai's best restaurants, tasting menus, chef stories, and tested Indian recipes.",
    foundingDate: '2024',
    founder: {
      '@type': 'Person',
      name: 'Elena Vance-Moretti',
      jobTitle: 'Editor-in-Chief',
    },
    knowsAbout: [
      'Mumbai restaurants',
      'Fine dining tasting menus',
      'Indian recipes',
      'Coastal seafood',
      'Parsi cuisine',
      'Culinary journalism',
    ],
    email: 'editorial@thefoodjournal.com',
    telephone: '+44-20-7946-0821',
    areaServed: ['Mumbai', 'London', 'Milan'],
    publishingPrinciples: `${origin}/about`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Mumbai',
      addressRegion: 'Maharashtra',
      addressCountry: 'IN',
    },
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'editorial desk',
        email: 'editorial@thefoodjournal.com',
        telephone: '+44-20-7946-0821',
        areaServed: ['IN', 'GB', 'IT'],
        availableLanguage: ['English'],
      },
    ],
  };
}

export function buildStructuredData(
  page: PageId,
  content?: ContentRef | null
): Record<string, unknown> {
  const origin = SITE_ORIGIN;
  const organizationNode = buildOrganizationSchema(origin);
  const pageSeo = PAGE_SEO[page];
  const websiteNode: Record<string, unknown> = {
    '@type': 'WebSite',
    '@id': `${origin}/#website`,
    name: SITE_NAME,
    url: `${origin}/`,
    description: PAGE_SEO.home.description,
    inLanguage: 'en',
    publisher: { '@id': `${origin}/#organization` },
  };

  if (content?.kind === 'blog') {
    const post = resolveBlogPostById(content.id);
    if (post) {
      const url = `${origin}${getContentPath(post.id, 'blog')}`;
      const datePublished = toIsoDate(post.date);
      return {
        '@context': 'https://schema.org',
        '@graph': [
          organizationNode,
          websiteNode,
          {
            '@type': ['BlogPosting', 'Article'],
            '@id': `${url}#article`,
            headline: post.title,
            description: CONTENT_SEO[post.id]?.seo.description ?? post.excerpt,
            image: [`${origin}${post.image}`],
            datePublished,
            dateModified: SITE_LAST_MODIFIED,
            inLanguage: 'en',
            author: { '@type': 'Person', name: post.author },
            publisher: { '@id': `${origin}/#organization` },
            mainEntityOfPage: { '@type': 'WebPage', '@id': url },
            url,
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
              { '@type': 'ListItem', position: 2, name: 'Blog', item: `${origin}/blog` },
              { '@type': 'ListItem', position: 3, name: post.title, item: url },
            ],
          },
        ],
      };
    }
  }

  if (content?.kind === 'article') {
    const article = resolveArticleById(content.id);
    if (article) {
      const url = `${origin}${getContentPath(article.id, 'stories')}`;
      const datePublished = toIsoDate(article.date);
      return {
        '@context': 'https://schema.org',
        '@graph': [
          organizationNode,
          websiteNode,
          {
            '@type': 'Article',
            '@id': `${url}#article`,
            headline: article.title,
            description: CONTENT_SEO[article.id]?.seo.description ?? article.excerpt,
            image: [`${origin}${article.image}`],
            datePublished,
            dateModified: SITE_LAST_MODIFIED,
            inLanguage: 'en',
            author: { '@type': 'Person', name: article.author },
            publisher: { '@id': `${origin}/#organization` },
            mainEntityOfPage: { '@type': 'WebPage', '@id': url },
            url,
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
              { '@type': 'ListItem', position: 2, name: 'Stories', item: `${origin}/stories` },
              { '@type': 'ListItem', position: 3, name: article.title, item: url },
            ],
          },
        ],
      };
    }
  }

  if (content?.kind === 'recipe') {
    const recipe = resolveRecipeById(content.id);
    if (recipe) {
      const url = `${origin}${getContentPath(recipe.id, 'stories')}`;
      return {
        '@context': 'https://schema.org',
        '@graph': [
          organizationNode,
          websiteNode,
          {
            '@type': 'Article',
            '@id': `${url}#article`,
            headline: recipe.title,
            description: CONTENT_SEO[recipe.id]?.seo.description ?? recipe.summary,
            image: [`${origin}${recipe.image}`],
            datePublished: SITE_DEFAULT_PUBLISHED,
            dateModified: SITE_LAST_MODIFIED,
            inLanguage: 'en',
            author: { '@id': `${origin}/#organization` },
            publisher: { '@id': `${origin}/#organization` },
            mainEntityOfPage: { '@type': 'WebPage', '@id': url },
            url,
          },
          {
            '@type': 'Recipe',
            name: recipe.title,
            description: CONTENT_SEO[recipe.id]?.seo.description ?? recipe.summary,
            image: [`${origin}${recipe.image}`],
            datePublished: SITE_DEFAULT_PUBLISHED,
            dateModified: SITE_LAST_MODIFIED,
            author: { '@id': `${origin}/#organization` },
            recipeYield: `${recipe.servingsBase} servings`,
            recipeIngredient: recipe.ingredients.map((i) =>
              [i.amount, i.unit, i.item].filter(Boolean).join(' ')
            ),
            recipeInstructions: recipe.steps.map((text, idx) => ({
              '@type': 'HowToStep',
              position: idx + 1,
              text,
            })),
            url,
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
              { '@type': 'ListItem', position: 2, name: 'Stories & Recipes', item: `${origin}/stories` },
              { '@type': 'ListItem', position: 3, name: recipe.title, item: url },
            ],
          },
        ],
      };
    }
  }

  if (content?.kind === 'restaurant') {
    const rest = resolveRestaurantById(content.id);
    if (rest) {
      const url = `${origin}${getContentPath(rest.id, 'restaurants')}`;
      return {
        '@context': 'https://schema.org',
        '@graph': [
          organizationNode,
          websiteNode,
          {
            '@type': 'Restaurant',
            '@id': `${url}#restaurant`,
            name: rest.name,
            description: CONTENT_SEO[rest.id]?.seo.description ?? rest.summary,
            image: [`${origin}${rest.image}`],
            servesCuisine: rest.cuisine,
            priceRange: rest.priceAvg,
            address: {
              '@type': 'PostalAddress',
              addressLocality: rest.neighborhood,
              addressRegion: 'Maharashtra',
              addressCountry: 'IN',
            },
            geo: {
              '@type': 'GeoCoordinates',
              latitude: rest.coordinates.lat,
              longitude: rest.coordinates.lng,
            },
            aggregateRating: {
              '@type': 'AggregateRating',
              ratingValue: rest.rating,
              bestRating: '5',
              ratingCount: '24',
            },
            url,
          },
          {
            '@type': 'Article',
            '@id': `${url}#article`,
            headline: CONTENT_SEO[rest.id]?.seo.title ?? `${rest.name} — Mumbai Restaurant Review`,
            description: CONTENT_SEO[rest.id]?.seo.description ?? rest.summary,
            image: [`${origin}${rest.image}`],
            datePublished: SITE_DEFAULT_PUBLISHED,
            dateModified: SITE_LAST_MODIFIED,
            inLanguage: 'en',
            author: { '@id': `${origin}/#organization` },
            publisher: { '@id': `${origin}/#organization` },
            mainEntityOfPage: { '@type': 'WebPage', '@id': url },
            about: { '@id': `${url}#restaurant` },
            url,
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
              { '@type': 'ListItem', position: 2, name: 'Restaurants', item: `${origin}/restaurants` },
              { '@type': 'ListItem', position: 3, name: rest.name, item: url },
            ],
          },
        ],
      };
    }
  }

  const pageUrl = `${origin}${pageSeo.path}`;
  const webPageNode: Record<string, unknown> = {
    '@type': 'WebPage',
    '@id': `${pageUrl}#webpage`,
    url: pageUrl,
    name: pageSeo.title,
    description: pageSeo.description,
    datePublished: SITE_DEFAULT_PUBLISHED,
    dateModified: SITE_LAST_MODIFIED,
    inLanguage: 'en',
    isPartOf: { '@id': `${origin}/#website` },
    publisher: { '@id': `${origin}/#organization` },
  };

  const graph: Record<string, unknown>[] = [organizationNode, websiteNode, webPageNode];
  if (page !== 'home') {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
        {
          '@type': 'ListItem',
          position: 2,
          name: page.charAt(0).toUpperCase() + page.slice(1),
          item: pageUrl,
        },
      ],
    });
  } else {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: HOME_FAQ_ITEMS.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answerText,
        },
      })),
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

export function getNotFoundSeo(missingPath: string): SeoEntry {
  return {
    path: missingPath || '/404',
    title: 'Page Not Found (404) | The Food Journal',
    description:
      'This page could not be found on The Food Journal. Browse our Mumbai restaurants guide, menus, recipes, and culinary stories from the main menu.',
    ogType: 'website',
    image: DEFAULT_OG_IMAGE,
  };
}

export function getSeoForState(
  page: PageId,
  content?: ContentRef | null,
  isNotFound = false,
  missingPath = '/404'
): SeoEntry {
  if (isNotFound) return getNotFoundSeo(missingPath);
  if (content) {
    const match = CONTENT_SEO[content.id];
    if (match) return match.seo;
  }
  return PAGE_SEO[page];
}

function upsertMetaTag(attr: 'name' | 'property', key: string, content: string): void {
  let el = document.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href: string): void {
  let link = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

export function applyDocumentSeo(
  seo: SeoEntry,
  jsonLd?: Record<string, unknown>,
  options?: { isNotFound?: boolean }
): void {
  if (typeof document === 'undefined' || typeof window === 'undefined') return;

  const isNotFound = options?.isNotFound === true;
  const origin = SITE_ORIGIN;
  const normalizedPath =
    seo.path === '/' ? '/' : seo.path.replace(/\/+$/, '');
  const canonicalUrl = `${origin}${normalizedPath}`;
  const ogImageUrl = `${origin}${seo.image ?? DEFAULT_OG_IMAGE}`;

  document.title = seo.title;

  upsertMetaTag('name', 'robots', isNotFound ? 'noindex, follow' : 'index, follow');
  upsertMetaTag('name', 'description', seo.description);
  if (seo.keywords) {
    upsertMetaTag('name', 'keywords', seo.keywords);
  }

  upsertMetaTag('property', 'og:site_name', SITE_NAME);
  upsertMetaTag('property', 'og:type', seo.ogType);
  upsertMetaTag('property', 'og:title', seo.title);
  upsertMetaTag('property', 'og:description', seo.description);
  upsertMetaTag('property', 'og:url', canonicalUrl);
  upsertMetaTag('property', 'og:image', ogImageUrl);
  if (!isNotFound) {
    upsertMetaTag('property', 'article:published_time', SITE_DEFAULT_PUBLISHED);
    upsertMetaTag('property', 'article:modified_time', SITE_LAST_MODIFIED);
    upsertMetaTag('property', 'og:updated_time', SITE_LAST_MODIFIED);
  }

  upsertMetaTag('name', 'twitter:card', 'summary_large_image');
  upsertMetaTag('name', 'twitter:title', seo.title);
  upsertMetaTag('name', 'twitter:description', seo.description);
  upsertMetaTag('name', 'twitter:image', ogImageUrl);

  upsertCanonical(canonicalUrl);

  if (jsonLd) {
    const scriptId = 'ld-json-route';
    let script = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(jsonLd);
  }
}
