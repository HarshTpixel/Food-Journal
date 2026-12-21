import { ArrowRight, Star } from 'lucide-react';
import {
  CHEF_SPOTLIGHT,
  HERO_IMAGE,
  JOURNAL_ARTICLES,
  RECIPES,
  RESTAURANTS,
  type JournalArticle,
  type Recipe,
  type Restaurant,
} from '../data/journalData';
import { BLOG_POSTS } from '../data/blogData';
import { PAGES, type PageId } from '../lib/router';
import { CulinaryConveyorSection } from './CulinaryConveyorSection';
import { EditorialImage } from './EditorialImage';
import { EditorialQaSection } from './EditorialQaSection';
import { ScrollReveal } from './ScrollReveal';

interface EditorialHomeProps {
  onNavigate: (page: PageId) => void;
  onReserve: (restaurantLabel?: string) => void;
  onOpenRestaurant: (restaurant: Restaurant) => void;
  onOpenArticle: (article: JournalArticle) => void;
  onOpenRecipe?: (recipe: Recipe) => void;
  onNotify: (message: string) => void;
}

const ISSUE_CHAPTERS: { num: string; page: PageId; label: string; note: string }[] = [
  { num: '01', page: 'menu', label: 'Menu', note: 'À la carte plates & world cuisines' },
  { num: '02', page: 'restaurants', label: 'Restaurants', note: 'Vetted rooms & evening curator' },
  { num: '03', page: 'stories', label: 'Stories', note: 'Essays, chef portraits & recipes' },
  { num: '04', page: 'blog', label: 'Blog', note: 'Market walks & kitchen dispatches' },
  { num: '05', page: 'about', label: 'About', note: 'Editorial desk & weekly letter' },
];

export function EditorialHome({
  onNavigate,
  onReserve,
  onOpenRestaurant,
  onOpenArticle,
  onOpenRecipe,
  onNotify,
}: EditorialHomeProps) {
  const leadRestaurant = RESTAURANTS[0];
  const coverStory = JOURNAL_ARTICLES[0];

  return (
    <>
      {/* 1. CLASSIC EDITORIAL COVER HERO */}
      <section className="border-b border-light-outline-variant bg-light-surface">
        <div className="max-w-[1360px] mx-auto px-gutter-md md:px-page-margin py-12 md:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 flex flex-col gap-6">
              <span className="font-label text-label-md uppercase tracking-[0.2em] text-light-secondary">
                Food Magazine &amp; Restaurant Guide
              </span>

              <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-light-primary text-balance">
                Exceptional Tables.
                <br />
                <em className="font-normal text-light-secondary">Stories Worth Savouring.</em>
              </h1>

              <p className="font-body text-body-lg text-light-on-surface-variant max-w-xl leading-relaxed text-pretty">
                An independent guide to remarkable dining rooms, coastal kitchens, and historic cafés across Mumbai—from Mahalaxmi tasting menus and Colaba omakase to Kala Ghoda icons.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="/restaurants"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('restaurants');
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-light-primary text-light-on-primary rounded-sm border border-light-primary font-body text-label-lg uppercase tracking-widest hover:bg-light-secondary hover:border-light-secondary transition-colors duration-200"
                >
                  <span>Explore Restaurants</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href="/menu"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('menu');
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-light-surface-container-lowest text-light-primary rounded-sm border border-light-outline font-body text-label-lg uppercase tracking-widest hover:border-light-primary hover:bg-light-surface-container-low transition-colors duration-200"
                >
                  <span>Browse the Menu</span>
                </a>
              </div>

              <div className="pt-6 border-t border-light-outline-variant flex flex-wrap items-center gap-x-8 gap-y-2 font-label text-label-sm uppercase tracking-widest text-light-on-surface-variant">
                <span>6 Mumbai Restaurants</span>
                <span>6 World Cuisines</span>
                <span>Seasonal Edition</span>
              </div>
            </div>

            <figure className="lg:col-span-6">
              <div className="overflow-hidden rounded-sm border border-light-outline-variant bg-light-surface-container-high aspect-[4/3]">
                <EditorialImage
                  src={HERO_IMAGE}
                  alt="Warm candlelit editorial dining table featuring handmade pasta, roasted figs, saffron broth, sourdough bread, and wine glasses"
                  fallbackTitle="The Food Journal"
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="mt-3 flex items-center justify-between gap-4 font-headline text-sm italic text-light-on-surface-variant">
                <span>Fig. 01 — Seasonal tasting spread, Mumbai edition.</span>
                <span className="font-label not-italic text-label-sm uppercase tracking-widest text-light-secondary shrink-0">
                  Colaba · Mahalaxmi
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 2. SIGNATURE REVOLVING CONVEYOR BELT (SOLE INTERACTIVE SHOWCASE) */}
      <CulinaryConveyorSection
        id="tasting-belt"
        onReserve={onReserve}
        onNotify={onNotify}
      />

      {/* 3. EDITORIAL HIGHLIGHTS (3-TIER SALIENCE: LEAD TABLE + 2 STORIES + INDEX ROW) */}
      <section className="max-w-[1360px] mx-auto px-gutter-md md:px-page-margin py-section border-b border-light-outline-variant">
        <ScrollReveal variant="fade-up">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md pb-gutter-lg border-b border-light-outline-variant mb-gutter-xl">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md uppercase tracking-widest text-light-secondary">
                Editor&apos;s Selection
              </span>
              <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-primary">
                Editor&apos;s Featured Picks
              </h2>
            </div>
            <a
              href="/stories"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('stories');
              }}
              className="self-start md:self-auto inline-flex items-center gap-2 font-body text-label-lg uppercase tracking-widest text-light-secondary hover:text-light-primary transition-colors group"
            >
              <span>Read All Stories</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-stretch">
          {/* Tier 1: Lead Restaurant Spotlight */}
          <ScrollReveal variant="mask-up" className="lg:col-span-7 h-full">
            <article
              onClick={() => onOpenRestaurant(leadRestaurant)}
              className="group bg-light-surface-container-lowest border border-light-outline-variant rounded-sm overflow-hidden flex flex-col h-full cursor-pointer hover:border-light-secondary transition-colors"
            >
              <div className="aspect-[16/10] overflow-hidden bg-light-surface-container-high">
                <EditorialImage
                  src={leadRestaurant.image}
                  alt={leadRestaurant.alt}
                  fallbackTitle={leadRestaurant.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-image-zoom"
                />
              </div>
              <div className="p-gutter-xl flex flex-col gap-gutter-sm flex-1 justify-between">
                <div className="flex flex-col gap-gutter-xs">
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-label text-label-sm uppercase tracking-widest text-light-secondary">
                      Lead Dining Room · {leadRestaurant.city}
                    </span>
                    <span className="inline-flex items-center gap-1 font-label text-label-sm text-light-primary tabular-nums">
                      <Star className="w-3.5 h-3.5 text-light-secondary fill-current" aria-hidden="true" />
                      {leadRestaurant.rating}
                    </span>
                  </div>
                  <h3 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-primary group-hover:text-light-secondary transition-colors">
                    {leadRestaurant.name}
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed max-w-xl">
                    {leadRestaurant.summary}
                  </p>
                </div>
                <div className="pt-gutter-md mt-gutter-md border-t border-light-outline-variant flex items-center justify-between">
                  <span className="font-label text-label-sm uppercase tracking-wider text-light-on-surface-variant">
                    Chef {leadRestaurant.chef} · {leadRestaurant.priceAvg}
                  </span>
                  <span className="inline-flex items-center gap-1 font-label text-label-sm uppercase tracking-widest text-light-secondary">
                    <span>Inspect Table</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </article>
          </ScrollReveal>

          {/* Tier 2: Two Secondary Editorial Dispatches */}
          <div className="lg:col-span-5 flex flex-col gap-gutter-lg justify-between">
            <ScrollReveal variant="fade-up" delay={80} className="flex-1">
              <article
                onClick={() => onOpenArticle(coverStory)}
                className="group bg-light-surface-container-lowest border border-light-outline-variant rounded-sm overflow-hidden flex flex-col h-full cursor-pointer hover:border-light-secondary transition-colors"
              >
                <div className="aspect-[16/9] overflow-hidden bg-light-surface-container-high">
                  <EditorialImage
                    src={coverStory.image}
                    alt={coverStory.alt}
                    fallbackTitle={coverStory.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-image-zoom"
                  />
                </div>
                <div className="p-gutter-lg flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm uppercase tracking-widest text-light-secondary">
                    {coverStory.kicker} · {coverStory.readTime}
                  </span>
                  <h3 className="font-headline text-headline-sm text-light-primary group-hover:text-light-secondary transition-colors">
                    {coverStory.title}
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    {coverStory.excerpt}
                  </p>
                </div>
              </article>
            </ScrollReveal>

            <ScrollReveal variant="fade-up" delay={140} className="flex-1">
              <article
                onClick={() => onOpenArticle(CHEF_SPOTLIGHT.interview)}
                className="group bg-light-surface-container-low border border-light-outline-variant rounded-sm p-gutter-lg flex flex-col justify-between gap-gutter-md h-full cursor-pointer hover:border-light-secondary transition-colors"
              >
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm uppercase tracking-widest text-light-secondary">
                    Behind the Apron
                  </span>
                  <h3 className="font-headline text-headline-sm text-light-primary group-hover:text-light-secondary transition-colors">
                    {CHEF_SPOTLIGHT.name}
                  </h3>
                  <p className="font-headline text-body-lg italic text-light-on-surface-variant leading-relaxed">
                    &ldquo;{CHEF_SPOTLIGHT.quote}&rdquo;
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 font-label text-label-sm uppercase tracking-widest text-light-secondary">
                  <span>Read Interview</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </article>
            </ScrollReveal>
          </div>
        </div>

        {/* Tier 3: Clean Numbered Department Index */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-gutter-md mt-gutter-xl pt-gutter-xl border-t border-light-outline-variant">
          {ISSUE_CHAPTERS.map((item) => (
            <a
              key={item.page}
              href={PAGES[item.page].href}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(item.page);
              }}
              className="group flex flex-col gap-1 py-2"
            >
              <span className="font-label text-label-sm uppercase tracking-widest text-light-secondary tabular-nums">
                {item.num} / {item.label}
              </span>
              <span className="font-body text-body-sm text-light-on-surface-variant group-hover:text-light-primary transition-colors">
                {item.note}
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* 4. TWO-KEYWORD Q&A WITH INTERNAL LINKS, OUTBOUND LINKS & DESCRIPTIVE ANCHOR TEXT */}
      <EditorialQaSection
        onNavigate={onNavigate}
        onOpenRestaurantById={(id) => {
          const rest = RESTAURANTS.find((r) => r.id === id);
          if (rest) onOpenRestaurant(rest);
        }}
        onOpenRecipeById={(id) => {
          const recipe = RECIPES.find((r) => r.id === id);
          if (recipe && onOpenRecipe) onOpenRecipe(recipe);
          else onNavigate('stories');
        }}
        onOpenArticleById={(id) => {
          const article =
            JOURNAL_ARTICLES.find((a) => a.id === id) ??
            BLOG_POSTS.find((b) => b.id === id);
          if (article) onOpenArticle(article);
        }}
      />
    </>
  );
}
