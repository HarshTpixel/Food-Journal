import fs from 'fs';
import path from 'path';
import { BLOG_POSTS } from '../src/data/blogData';
import { HOME_FAQ_ITEMS, OFFICIAL_EXTERNAL_LINKS, RESTAURANT_OFFICIAL_SITES } from '../src/data/externalLinks';
import {
  CHEF_SPOTLIGHT,
  CUISINE_GUIDES,
  EXPERIENCE_MOODS,
  JOURNAL_ARTICLES,
  RECIPES,
  RESTAURANTS,
  TESTIMONIALS,
} from '../src/data/journalData';
import {
  CONTENT_SEO,
  DEFAULT_OG_IMAGE,
  PAGE_SEO,
  SITE_DEFAULT_PUBLISHED,
  SITE_LAST_MODIFIED,
  SITE_NAME,
  SITE_ORIGIN,
  buildOrganizationSchema,
  buildStructuredData,
  getContentPath,
  getNotFoundSeo,
  toIsoDate,
  type PageId,
  type SeoEntry,
} from '../src/lib/seo';

const DIST_DIR = path.resolve(process.cwd(), 'dist');
const TEMPLATE_PATH = path.join(DIST_DIR, 'index.html');

function esc(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderNavHeader(): string {
  const navItems: Array<{ label: string; href: string }> = [
    { label: 'Home', href: '/' },
    { label: 'Menu', href: '/menu' },
    { label: 'Restaurants', href: '/restaurants' },
    { label: 'Stories', href: '/stories' },
    { label: 'Blog', href: '/blog' },
    { label: 'About', href: '/about' },
  ];
  return `<header>
  <a href="/"><strong>${esc(SITE_NAME)}</strong> — Mumbai Dining Guide</a>
  <nav aria-label="Primary Navigation">
    ${navItems.map((i) => `<a href="${i.href}">${esc(i.label)}</a>`).join(' | ')}
  </nav>
</header>`;
}

function renderDirectoryFooter(): string {
  const restaurantLinks = RESTAURANTS.map(
    (r) => `<li><a href="${getContentPath(r.id, 'restaurants')}">${esc(r.name)} — ${esc(r.neighborhood)}</a></li>`
  ).join('\n      ');
  const blogLinks = BLOG_POSTS.map(
    (p) => `<li><a href="${getContentPath(p.id, 'blog')}">${esc(p.title)}</a></li>`
  ).join('\n      ');
  const storyLinks = [
    ...JOURNAL_ARTICLES.map(
      (a) => `<li><a href="${getContentPath(a.id, 'stories')}">${esc(a.title)}</a></li>`
    ),
    `<li><a href="${getContentPath(CHEF_SPOTLIGHT.interview.id, 'stories')}">${esc(CHEF_SPOTLIGHT.name)} — ${esc(CHEF_SPOTLIGHT.role)}</a></li>`,
  ].join('\n      ');
  const recipeLinks = RECIPES.map(
    (r) => `<li><a href="${getContentPath(r.id, 'stories')}">${esc(r.title)}</a></li>`
  ).join('\n      ');

  return `<footer>
  <nav aria-label="Complete Editorial Directory">
    <h2>Explore The Food Journal</h2>
    <ul>
      <li><a href="/">Home — Mumbai Dining Guide</a></li>
      <li><a href="/menu">Curated World Menus</a></li>
      <li><a href="/restaurants">6 Best Mumbai Restaurants</a></li>
      <li><a href="/stories">Culinary Stories &amp; Recipes</a></li>
      <li><a href="/blog">Food Blog &amp; Field Notes</a></li>
      <li><a href="/about">About The Food Journal</a></li>
    </ul>
    <h3>Mumbai Restaurants</h3>
    <ul>
      ${restaurantLinks}
    </ul>
    <h3>Blog &amp; Field Notes</h3>
    <ul>
      ${blogLinks}
    </ul>
    <h3>Stories &amp; Chef Interviews</h3>
    <ul>
      ${storyLinks}
    </ul>
    <h3>Kitchen-Tested Recipes</h3>
    <ul>
      ${recipeLinks}
    </ul>
    <h3>Official References</h3>
    <ul>
      <li><a href="${OFFICIAL_EXTERNAL_LINKS.asias50Best}" rel="noopener noreferrer">Asia's 50 Best Restaurants</a></li>
      <li><a href="${OFFICIAL_EXTERNAL_LINKS.incredibleIndia}" rel="noopener noreferrer">Incredible India Culinary Guide</a></li>
      <li><a href="${OFFICIAL_EXTERNAL_LINKS.spicesBoardIndia}" rel="noopener noreferrer">Spices Board India</a></li>
    </ul>
  </nav>
  <p>Editorial Desk: <a href="mailto:editorial@thefoodjournal.com">editorial@thefoodjournal.com</a> | +44 20 7946 0821 | Mumbai · London · Milan</p>
  <p>Last updated: <time datetime="${SITE_LAST_MODIFIED}">Dec 21, 2026</time> · © 2026 ${esc(SITE_NAME)}. All rights reserved.</p>
</footer>`;
}

function renderHomeBody(): string {
  const restaurantCards = RESTAURANTS.map(
    (r) => `<article>
      <h3><a href="${getContentPath(r.id, 'restaurants')}">${esc(r.name)}</a></h3>
      <p>${esc(r.cuisine)} · ${esc(r.neighborhood)} · ${esc(r.priceAvg)} · Rated ${esc(String(r.rating))}/5</p>
      <p>${esc(r.summary)}</p>
    </article>`
  ).join('\n');

  const faqSections = HOME_FAQ_ITEMS.map(
    (item) => `<article>
      <h2>${esc(item.question)}</h2>
      <p>${esc(item.answerText)}</p>
    </article>`
  ).join('\n');

  const storyLinks = JOURNAL_ARTICLES.map(
    (a) => `<article>
      <h3><a href="${getContentPath(a.id, 'stories')}">${esc(a.title)}</a></h3>
      <p>${esc(a.excerpt)}</p>
    </article>`
  ).join('\n');

  const recipeLinks = RECIPES.map(
    (r) => `<article>
      <h3><a href="${getContentPath(r.id, 'stories')}">${esc(r.title)}</a></h3>
      <p>${esc(r.summary)}</p>
    </article>`
  ).join('\n');

  return `<main>
  <h1>The Food Journal: Mumbai's Best Restaurants &amp; Secret Menus</h1>
  <p>${esc(PAGE_SEO.home.description)} From ten-course progressive Indian tasting menus in Mahalaxmi and omakase counters inside The Taj Mahal Palace to garlic butter crab in Kala Ghoda and century-old Parsi cafés in Ballard Estate, our editors eat anonymously and publish detailed notes on every room.</p>
  <section>
    <h2>Featured Mumbai Restaurants</h2>
    ${restaurantCards}
  </section>
  <section>
    <h2>Reader Questions on Mumbai Restaurants &amp; Indian Recipes</h2>
    ${faqSections}
  </section>
  <section>
    <h2>Latest Culinary Stories &amp; Chef Interviews</h2>
    ${storyLinks}
    <article>
      <h3><a href="${getContentPath(CHEF_SPOTLIGHT.interview.id, 'stories')}">${esc(CHEF_SPOTLIGHT.name)} — ${esc(CHEF_SPOTLIGHT.role)}</a></h3>
      <p>${esc(CHEF_SPOTLIGHT.bio)}</p>
    </article>
  </section>
  <section>
    <h2>Kitchen-Tested Indian &amp; Global Recipes</h2>
    ${recipeLinks}
  </section>
  <section>
    <h2>Recent Blog Dispatches</h2>
    ${BLOG_POSTS.map(
      (p) => `<article><h3><a href="${getContentPath(p.id, 'blog')}">${esc(p.title)}</a></h3><p>${esc(p.excerpt)}</p></article>`
    ).join('\n')}
  </section>
</main>`;
}

function renderMenuBody(): string {
  const cuisines = CUISINE_GUIDES.map(
    (c) => `<article>
      <h2>${esc(c.name)}</h2>
      <p>${esc(c.description)}</p>
      <p><strong>${esc(c.tableCount)}</strong> — Regions covered: ${esc(c.regions.join(', '))}. Signature plates include ${esc(c.signatureDishes.map((d) => `${d.name} (${d.origin})`).join(', '))}. Editor&apos;s pick: ${esc(c.editorsPick)} (${esc(c.editorsCity)}). Explore related <a href="/restaurants">Mumbai restaurants</a> and <a href="/stories">tested recipes</a>.</p>
    </article>`
  ).join('\n');

  return `<main>
  <h1>Must-Try Mumbai Dishes &amp; World Cuisine Menus</h1>
  <p>${esc(PAGE_SEO.menu.description)} Browse our editorial flavour dossiers spanning modern Indian tasting courses, bronze-die Italian pasta, Tokyo-sourced omakase, vibrant coastal seafood, and Mediterranean courtyard dining.</p>
  <section>
    <h2>World Cuisine Guides</h2>
    ${cuisines}
  </section>
  <section>
    <h2>Featured Dining Rooms &amp; Recipes</h2>
    <p>Pair these menus with our vetted <a href="/restaurants">six Mumbai restaurants</a>, including <a href="/masque">Masque</a>, <a href="/bombay-canteen">The Bombay Canteen</a>, <a href="/the-table">The Table</a>, <a href="/wasabi">Wasabi by Morimoto</a>, <a href="/trishna">Trishna</a>, and <a href="/britannia">Britannia &amp; Co.</a></p>
    <p>Cooking at home tonight? Try our <a href="/butter-chicken">Authentic Butter Chicken</a>, <a href="/mushroom-risotto">Creamy Mushroom Risotto</a>, <a href="/tomato-pasta">Classic Italian Pasta</a>, or <a href="/lava-cake">Chocolate Lava Cake</a>.</p>
  </section>
</main>`;
}

function renderRestaurantsBody(): string {
  const rooms = RESTAURANTS.map((r) => {
    const official = RESTAURANT_OFFICIAL_SITES[r.id];
    return `<article>
      <h2><a href="${getContentPath(r.id, 'restaurants')}">${esc(r.name)}</a></h2>
      <p><strong>${esc(r.cuisine)}</strong> · ${esc(r.neighborhood)} · ${esc(r.priceAvg)} · Rated ${esc(String(r.rating))}/5</p>
      <p>${esc(r.summary)}</p>
      <p>${esc(r.editorialNote)}</p>
      <p><strong>Chef:</strong> ${esc(r.chef)} · <strong>Hours:</strong> ${esc(r.hours)} · <strong>Dress Code:</strong> ${esc(r.dressCode)}</p>
      <p><strong>Signature Highlights:</strong> ${esc(r.tastingHighlights.join(' · '))}</p>
      <p><strong>Pairing Note:</strong> ${esc(r.pairingNote)}</p>
      ${official ? `<p><a href="${official.url}" rel="noopener noreferrer">${esc(official.label)}</a></p>` : ''}
    </article>`;
  }).join('\n');

  const moods = EXPERIENCE_MOODS.map(
    (m) => `<article><h3>${esc(m.title)}</h3><p>${esc(m.description)}</p></article>`
  ).join('\n');

  return `<main>
  <h1>6 Best Mumbai Restaurants Locals Actually Book First</h1>
  <p>${esc(PAGE_SEO.restaurants.description)} Compare dining rooms across Mahalaxmi, Lower Parel, Colaba, Kala Ghoda, and Ballard Estate with verified addresses, average meal budgets, tasting highlights, and chef notes.</p>
  <section>
    <h2>Vetted Mumbai Dining Rooms</h2>
    ${rooms}
  </section>
  <section>
    <h2>Dining Experiences &amp; Curated Moods</h2>
    ${moods}
  </section>
</main>`;
}

function renderStoriesBody(): string {
  const articles = JOURNAL_ARTICLES.map(
    (a) => `<article>
      <h2><a href="${getContentPath(a.id, 'stories')}">${esc(a.title)}</a></h2>
      <p>${esc(a.author)} · ${esc(a.readTime)} · ${esc(a.date)}</p>
      <p>${esc(a.excerpt)}</p>
      <p>${esc(a.paragraphs[0] ?? '')}</p>
    </article>`
  ).join('\n');

  const recipes = RECIPES.map(
    (r) => `<article>
      <h2><a href="${getContentPath(r.id, 'stories')}">${esc(r.title)}</a></h2>
      <p>${esc(r.time)} · ${esc(r.difficulty)} · Serves ${esc(String(r.servingsBase))}</p>
      <p>${esc(r.summary)}</p>
      <p>${esc(r.chefNote)}</p>
    </article>`
  ).join('\n');

  return `<main>
  <h1>Chef Secrets, Food Essays &amp; Tested Indian Recipes</h1>
  <p>${esc(PAGE_SEO.stories.description)} Read long-form culinary reporting, intimate chef portraits, and step-by-step home recipes perfected in our test kitchen.</p>
  <section>
    <h2>Chef Spotlight</h2>
    <article>
      <h2><a href="${getContentPath(CHEF_SPOTLIGHT.interview.id, 'stories')}">${esc(CHEF_SPOTLIGHT.name)} — ${esc(CHEF_SPOTLIGHT.role)}</a></h2>
      <p>${esc(CHEF_SPOTLIGHT.bio)}</p>
      <blockquote>${esc(CHEF_SPOTLIGHT.quote)}</blockquote>
    </article>
  </section>
  <section>
    <h2>Feature Stories &amp; Essays</h2>
    ${articles}
  </section>
  <section>
    <h2>Kitchen-Tested Recipes</h2>
    ${recipes}
  </section>
</main>`;
}

function renderBlogBody(): string {
  const posts = BLOG_POSTS.map(
    (p) => `<article>
      <h2><a href="${getContentPath(p.id, 'blog')}">${esc(p.title)}</a></h2>
      <p>${esc(p.category)} · ${esc(p.author)} (${esc(p.authorRole)}) · ${esc(p.location)} · ${esc(p.date)}</p>
      <p>${esc(p.excerpt)}</p>
      <p>${esc(p.paragraphs[0] ?? '')}</p>
    </article>`
  ).join('\n');

  return `<main>
  <h1>Dawn Spice Markets &amp; Hidden Tables: The Food Journal Blog</h1>
  <p>${esc(PAGE_SEO.blog.description)} Our correspondents report from dawn wholesale spice alleys, twelve-seat omakase counters, family-run Florence trattorias, and sea-breeze Mumbai rooftops.</p>
  <section>
    <h2>All Blog Dispatches &amp; Field Notes</h2>
    ${posts}
  </section>
</main>`;
}

function renderAboutBody(): string {
  const quotes = TESTIMONIALS.map(
    (t) => `<blockquote><p>${esc(t.quote)}</p><cite>${esc(t.name)} — ${esc(t.role)}</cite></blockquote>`
  ).join('\n');

  return `<main>
  <h1>About The Food Journal: Independent Mumbai Dining Guide</h1>
  <p>${esc(PAGE_SEO.about.description)} Founded to celebrate craft over hype, we revisit dining rooms unannounced, interview chefs directly behind the pass, and test every recipe in a home kitchen before publishing.</p>
  <section>
    <h2>Our Editorial Philosophy</h2>
    <p>From fine dining tasting menus in restored textile mills to century-old Irani cafés in Ballard Estate, great hospitality leaves a lasting impression through clarity, warmth, and respect for seasonal produce. Explore our vetted <a href="/restaurants">Mumbai restaurants</a>, browse our <a href="/menu">world cuisine menus</a>, read long-form <a href="/stories">culinary stories</a>, or dive into our <a href="/blog">field notes and blog</a>.</p>
    <p>Editorial Desk: <a href="mailto:editorial@thefoodjournal.com">editorial@thefoodjournal.com</a> · +44 20 7946 0821 · Mumbai · London · Milan.</p>
  </section>
  <section>
    <h2>What Readers &amp; Chefs Say</h2>
    ${quotes}
  </section>
</main>`;
}

function renderPageHtml(
  template: string,
  seo: SeoEntry,
  bodyHtml: string,
  jsonLd: Record<string, unknown>,
  options?: { isNotFound?: boolean; datePublished?: string; dateModified?: string }
): string {
  const isNotFound = options?.isNotFound === true;
  const datePublished = options?.datePublished ?? SITE_DEFAULT_PUBLISHED;
  const dateModified = options?.dateModified ?? SITE_LAST_MODIFIED;
  const normalizedPath = seo.path === '/' ? '/' : seo.path.replace(/\/+$/, '');
  const canonicalUrl = `${SITE_ORIGIN}${normalizedPath}`;
  const ogImageUrl = `${SITE_ORIGIN}${seo.image ?? DEFAULT_OG_IMAGE}`;
  const robots = isNotFound ? 'noindex, follow' : 'index, follow';

  let html = template;

  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${esc(seo.title)}</title>`);
  html = html.replace(
    /<meta\s+name="description"[\s\S]*?\/>/i,
    `<meta name="description" content="${esc(seo.description)}" />`
  );
  if (seo.keywords) {
    html = html.replace(
      /<meta\s+name="keywords"[\s\S]*?\/>/i,
      `<meta name="keywords" content="${esc(seo.keywords)}" />`
    );
  }
  html = html.replace(
    /<meta\s+name="robots"\s+content="[^"]*"\s*\/>/i,
    `<meta name="robots" content="${robots}" />`
  );
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/i,
    `<link rel="canonical" href="${canonicalUrl}" />`
  );
  html = html.replace(
    /<meta\s+property="og:type"\s+content="[^"]*"\s*\/>/i,
    `<meta property="og:type" content="${seo.ogType}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/i,
    `<meta property="og:title" content="${esc(seo.title)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"[\s\S]*?\/>/i,
    `<meta property="og:description" content="${esc(seo.description)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/i,
    `<meta property="og:url" content="${canonicalUrl}" />`
  );
  html = html.replace(
    /<meta\s+property="og:image"\s+content="[^"]*"\s*\/>/i,
    `<meta property="og:image" content="${ogImageUrl}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/i,
    `<meta name="twitter:title" content="${esc(seo.title)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"[\s\S]*?\/>/i,
    `<meta name="twitter:description" content="${esc(seo.description)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/>/i,
    `<meta name="twitter:image" content="${ogImageUrl}" />`
  );

  const dateMetaTags = isNotFound
    ? ''
    : `\n    <meta property="article:published_time" content="${datePublished}" />\n    <meta property="article:modified_time" content="${dateModified}" />\n    <meta property="og:updated_time" content="${dateModified}" />`;

  html = html.replace(
    /<script\s+type="application\/ld\+json">[\s\S]*?<\/script>/i,
    `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>${dateMetaTags}`
  );

  const staticContent = `<div data-prerender="true">\n${renderNavHeader()}\n${bodyHtml}\n${renderDirectoryFooter()}\n</div>`;
  html = html.replace('<div id="root"></div>', `<div id="root">${staticContent}</div>`);

  return html;
}

function writeRoute(routePath: string, html: string): void {
  const filename = routePath === '/' ? 'index.html' : `${routePath.replace(/^\/+|\/+$/g, '')}.html`;
  const target = path.join(DIST_DIR, filename);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, html, 'utf8');
}

function run(): void {
  if (!fs.existsSync(TEMPLATE_PATH)) {
    throw new Error(`Missing built template at ${TEMPLATE_PATH}. Run "vite build" first.`);
  }
  const template = fs.readFileSync(TEMPLATE_PATH, 'utf8');
  let count = 0;

  // 1. Six primary top-level pages
  const pageBodies: Record<PageId, string> = {
    home: renderHomeBody(),
    menu: renderMenuBody(),
    restaurants: renderRestaurantsBody(),
    stories: renderStoriesBody(),
    blog: renderBlogBody(),
    about: renderAboutBody(),
  };

  for (const pageId of Object.keys(PAGE_SEO) as PageId[]) {
    const seo = PAGE_SEO[pageId];
    const jsonLd = buildStructuredData(pageId);
    writeRoute(seo.path, renderPageHtml(template, seo, pageBodies[pageId], jsonLd));
    count += 1;
  }

  // 2. All 21 dedicated content pages (6 restaurants, 6 blog posts, 5 stories/chef, 4 recipes)
  for (const entry of Object.values(CONTENT_SEO)) {
    const jsonLd = buildStructuredData(entry.parentPage, { kind: entry.kind, id: entry.id });
    let body = '';

    let datePublished = SITE_DEFAULT_PUBLISHED;

    if (entry.kind === 'restaurant') {
      const rest = RESTAURANTS.find((r) => r.id === entry.id)!;
      const official = RESTAURANT_OFFICIAL_SITES[rest.id];
      const siblings = RESTAURANTS.filter((r) => r.id !== rest.id)
        .map((r) => `<li><a href="${getContentPath(r.id, 'restaurants')}">${esc(r.name)} (${esc(r.neighborhood)})</a></li>`)
        .join('\n');
      body = `<main>
  <p><a href="/">Home</a> / <a href="/restaurants">Mumbai Restaurants</a> / ${esc(rest.name)}</p>
  <h1>${esc(rest.name)} — ${esc(rest.neighborhood)}, Mumbai</h1>
  <p><strong>${esc(rest.cuisine)}</strong> · ${esc(rest.category)} · ${esc(rest.priceAvg)} · Rated ${esc(String(rest.rating))}/5 · Published <time datetime="${SITE_DEFAULT_PUBLISHED}">Nov 15, 2026</time> · Updated <time datetime="${SITE_LAST_MODIFIED}">Dec 21, 2026</time></p>
  <p>${esc(rest.summary)}</p>
  <h2>Editorial Review &amp; Atmosphere</h2>
  <p>${esc(rest.editorialNote)}</p>
  <h2>Tasting Highlights &amp; Signature Plates</h2>
  <ul>${rest.tastingHighlights.map((h) => `<li>${esc(h)}</li>`).join('')}</ul>
  <p><strong>Pairing Note:</strong> ${esc(rest.pairingNote)}</p>
  <h2>Visitor Information</h2>
  <p>Chef: ${esc(rest.chef)} · Hours: ${esc(rest.hours)} · Dress Code: ${esc(rest.dressCode)} · Address: ${esc(rest.neighborhood)}, Mumbai, Maharashtra, India · Average Spend: ${esc(rest.priceAvg)} · Coordinates: ${rest.coordinates.lat.toFixed(4)}° N, ${rest.coordinates.lng.toFixed(4)}° E</p>
  ${official ? `<p>Reference: <a href="${official.url}" rel="noopener noreferrer">${esc(official.label)}</a></p>` : ''}
  <h2>More Vetted Mumbai Restaurants</h2>
  <ul>${siblings}</ul>
  <p>Explore our full <a href="/restaurants">Mumbai restaurant guide</a>, browse <a href="/menu">curated menus</a>, or cook inspired dishes from our <a href="/stories">stories and recipe archive</a>.</p>
</main>`;
    } else if (entry.kind === 'blog') {
      const post = BLOG_POSTS.find((p) => p.id === entry.id)!;
      datePublished = toIsoDate(post.date);
      const related = BLOG_POSTS.filter((p) => p.id !== post.id)
        .slice(0, 3)
        .map((p) => `<li><a href="${getContentPath(p.id, 'blog')}">${esc(p.title)}</a></li>`)
        .join('\n');
      body = `<main>
  <p><a href="/">Home</a> / <a href="/blog">Blog</a> / ${esc(post.title)}</p>
  <h1>${esc(post.title)}</h1>
  <p>${esc(post.kicker)} · By ${esc(post.author)}, ${esc(post.authorRole)} · ${esc(post.location)} · Published <time datetime="${datePublished}">${esc(post.date)}</time> · Updated <time datetime="${SITE_LAST_MODIFIED}">Dec 21, 2026</time> · ${esc(post.readTime)}</p>
  <p>${esc(post.excerpt)}</p>
  <blockquote>${esc(post.pullQuote)}</blockquote>
  ${post.paragraphs.map((p) => `<p>${esc(p)}</p>`).join('\n  ')}
  <h2>Continue Reading on The Food Journal</h2>
  <ul>${related}</ul>
  <p>Return to our <a href="/blog">food blog</a>, discover <a href="/restaurants">Mumbai restaurants</a>, or try our <a href="/butter-chicken">authentic butter chicken recipe</a>. External reference: <a href="${OFFICIAL_EXTERNAL_LINKS.spicesBoardIndia}" rel="noopener noreferrer">Spices Board of India (Wikipedia)</a>.</p>
</main>`;
    } else if (entry.kind === 'article') {
      const article =
        CHEF_SPOTLIGHT.interview.id === entry.id
          ? CHEF_SPOTLIGHT.interview
          : JOURNAL_ARTICLES.find((a) => a.id === entry.id)!;
      datePublished = toIsoDate(article.date);
      const related = JOURNAL_ARTICLES.filter((a) => a.id !== article.id)
        .map((a) => `<li><a href="${getContentPath(a.id, 'stories')}">${esc(a.title)}</a></li>`)
        .join('\n');
      body = `<main>
  <p><a href="/">Home</a> / <a href="/stories">Stories</a> / ${esc(article.title)}</p>
  <h1>${esc(article.title)}</h1>
  <p>${esc(article.kicker)} · By ${esc(article.author)} · Published <time datetime="${datePublished}">${esc(article.date)}</time> · Updated <time datetime="${SITE_LAST_MODIFIED}">Dec 21, 2026</time> · ${esc(article.readTime)}</p>
  <p>${esc(article.excerpt)}</p>
  ${article.pullQuote ? `<blockquote>${esc(article.pullQuote)}</blockquote>` : ''}
  ${article.paragraphs.map((p) => `<p>${esc(p)}</p>`).join('\n  ')}
  <h2>More Culinary Stories &amp; Chef Portraits</h2>
  <ul>${related}</ul>
  <p>Browse our <a href="/stories">stories and recipes</a> or explore <a href="/restaurants">Mumbai restaurants</a> featured across our reporting.</p>
</main>`;
    } else if (entry.kind === 'recipe') {
      const recipe = RECIPES.find((r) => r.id === entry.id)!;
      const otherRecipes = RECIPES.filter((r) => r.id !== recipe.id)
        .map((r) => `<li><a href="${getContentPath(r.id, 'stories')}">${esc(r.title)}</a></li>`)
        .join('\n');
      body = `<main>
  <p><a href="/">Home</a> / <a href="/stories">Stories &amp; Recipes</a> / ${esc(recipe.title)}</p>
  <h1>${esc(recipe.title)}</h1>
  <p>${esc(recipe.time)} · ${esc(recipe.difficulty)} · Serves ${esc(String(recipe.servingsBase))} · Published <time datetime="${SITE_DEFAULT_PUBLISHED}">Nov 15, 2026</time> · Updated <time datetime="${SITE_LAST_MODIFIED}">Dec 21, 2026</time></p>
  <p>${esc(recipe.summary)}</p>
  <p><strong>Chef&apos;s Note:</strong> ${esc(recipe.chefNote)}</p>
  <h2>Ingredients</h2>
  <ul>${recipe.ingredients
    .map((i) => `<li>${esc([i.amount, i.unit, i.item].filter(Boolean).join(' '))}</li>`)
    .join('\n  ')}</ul>
  <h2>Method</h2>
  <ol>${recipe.steps.map((s) => `<li>${esc(s)}</li>`).join('\n  ')}</ol>
  <h2>More Kitchen-Tested Recipes</h2>
  <ul>${otherRecipes}</ul>
  <p>Read our <a href="/stories">food stories</a>, explore <a href="/restaurants">Mumbai restaurants</a>, or check authentic spice sourcing notes from the <a href="${OFFICIAL_EXTERNAL_LINKS.spicesBoardIndia}" rel="noopener noreferrer">Spices Board of India (Wikipedia)</a>.</p>
</main>`;
    }

    writeRoute(
      entry.seo.path,
      renderPageHtml(template, entry.seo, body, jsonLd, {
        datePublished,
        dateModified: SITE_LAST_MODIFIED,
      })
    );
    count += 1;
  }

  // 3. Dedicated custom 404.html served directly by Vercel with HTTP 404 status
  const notFoundSeo = getNotFoundSeo('/404');
  const notFoundJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [buildOrganizationSchema(SITE_ORIGIN)],
  };
  const notFoundBody = `<main>
  <h1>Page Not Found (404)</h1>
  <p>The page you requested could not be found on The Food Journal. Use the links below to return to our Mumbai restaurant guide, curated menus, culinary stories, recipes, or food blog.</p>
  <ul>
    <li><a href="/">Home — The Food Journal</a></li>
    <li><a href="/restaurants">6 Best Mumbai Restaurants</a></li>
    <li><a href="/menu">Curated Menus &amp; World Cuisines</a></li>
    <li><a href="/stories">Stories, Chef Profiles &amp; Recipes</a></li>
    <li><a href="/blog">Food Blog &amp; Field Notes</a></li>
    <li><a href="/about">About The Food Journal</a></li>
  </ul>
</main>`;
  writeRoute('/404', renderPageHtml(template, notFoundSeo, notFoundBody, notFoundJsonLd, { isNotFound: true }));

  console.log(`Prerendered ${count} canonical HTML pages + 404.html into dist/`);
}

run();
