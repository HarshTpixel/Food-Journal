import { ArrowRight, Star } from 'lucide-react';
import {
  CHEF_SPOTLIGHT,
  EDITORIAL_INTRO_ACCENT_IMAGE,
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

const TICKER_ITEMS = [
  'Mahalaxmi',
  'Colaba Omakase',
  'Kala Ghoda',
  'Lower Parel',
  'Ballard Estate',
  'Coastal Tasting Menus',
  'Heritage Irani Cafés',
  'Test Kitchen Recipes',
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
      {/* 1. OPEN ASYMMETRIC MAGAZINE COVER HERO */}
      <section className="relative bg-light-surface overflow-x-clip">
        <div className="max-w-[1360px] mx-auto px-gutter-md md:px-page-margin pt-10 pb-16 md:pt-14 md:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Editorial Title & Deck — Open directly on paper */}
            <div className="lg:col-span-6 flex flex-col gap-7 lg:pr-6">
              <div className="flex items-center gap-4">
                <span aria-hidden="true" className="w-10 h-px bg-light-secondary" />
                <span className="font-label text-label-sm uppercase tracking-[0.24em] text-light-secondary">
                  Food Magazine &amp; Restaurant Guide
                </span>
              </div>

              <h1 className="font-headline text-[46px] leading-[1.03] sm:text-[58px] lg:text-[72px] lg:leading-[1.0] tracking-[-0.02em] font-semibold text-light-primary text-balance">
                Exceptional Tables.
                <br />
                <em className="font-normal text-light-secondary">
                  Stories Worth Savouring.
                </em>
              </h1>

              <p className="font-body text-body-lg text-light-on-surface-variant max-w-lg leading-[1.7] text-pretty">
                An independent guide to remarkable dining rooms, coastal kitchens, and historic cafés across Mumbai—from Mahalaxmi tasting menus and Colaba omakase to Kala Ghoda icons.
              </p>

              <div className="flex flex-wrap items-center gap-x-8 gap-y-4 pt-1">
                <a
                  href="/restaurants"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('restaurants');
                  }}
                  className="group inline-flex items-center gap-3 px-7 py-4 bg-light-primary text-light-on-primary font-body text-label-lg uppercase tracking-[0.18em] hover:bg-light-secondary transition-colors duration-200"
                >
                  <span>Explore Restaurants</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </a>
                <a
                  href="/menu"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('menu');
                  }}
                  className="group inline-flex items-center gap-2 font-body text-label-lg uppercase tracking-[0.16em] text-light-primary border-b border-light-primary/40 pb-1 hover:text-light-secondary hover:border-light-secondary transition-colors duration-200"
                >
                  <span>Browse the Menu</span>
                  <ArrowRight
                    className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </a>
              </div>

              <div className="pt-8 mt-2 border-t border-light-outline-variant/70 flex flex-wrap items-center gap-x-7 gap-y-2 font-label text-label-sm uppercase tracking-[0.18em] text-light-on-surface-variant">
                <span className="tabular-nums">6 Mumbai Rooms</span>
                <span aria-hidden="true" className="text-light-secondary">·</span>
                <span className="tabular-nums">6 World Cuisines</span>
                <span aria-hidden="true" className="text-light-secondary">·</span>
                <span>Seasonal Edition</span>
              </div>
            </div>

            {/* Frameless Arched Editorial Collage — Zero outer borders */}
            <div className="lg:col-span-6 relative flex justify-center lg:justify-end">
              <div className="relative w-full max-w-[490px] pb-10 sm:pb-12">
                <figure className="relative">
                  <div className="editorial-arch overflow-hidden bg-light-surface-container-high aspect-[4/5] shadow-[0_28px_60px_-28px_rgba(11,19,36,0.38)]">
                    <EditorialImage
                      src={HERO_IMAGE}
                      alt="Warm candlelit editorial dining table featuring handmade pasta, roasted figs, saffron broth, sourdough bread, and wine glasses"
                      fallbackTitle="The Food Journal"
                      className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-1000 ease-image-zoom"
                    />
                  </div>
                  <figcaption className="mt-4 flex items-center justify-end gap-3 font-headline text-sm italic text-light-on-surface-variant">
                    <span>Fig. 01 — Seasonal tasting spread, Mumbai</span>
                  </figcaption>
                </figure>

                {/* Overlapping Floating Vignette Crop */}
                <div className="hidden sm:block absolute left-0 lg:-left-10 bottom-2 w-40 md:w-44 aspect-square overflow-hidden ring-[10px] ring-light-surface bg-light-surface-container-high shadow-[0_20px_40px_-20px_rgba(11,19,36,0.44)]">
                  <EditorialImage
                    src={EDITORIAL_INTRO_ACCENT_IMAGE}
                    alt="Artisan sourdough bread, cultured butter, and wine on warm linen"
                    fallbackTitle="Sourdough & Wine"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700 ease-image-zoom"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Bleed Obsidian Editorial Ribbon */}
        <div
          aria-hidden="true"
          className="editorial-marquee bg-kado-espresso text-kado-cream py-4 overflow-hidden select-none"
        >
          <div className="editorial-marquee-track">
            {[...TICKER_ITEMS, ...TICKER_ITEMS].map((label, idx) => (
              <span
                key={`${label}-${idx}`}
                className="inline-flex items-center gap-8 px-6 font-headline text-lg md:text-xl italic tracking-wide whitespace-nowrap text-kado-cream/90"
              >
                <span>{label}</span>
                <span className="w-1.5 h-1.5 rounded-full bg-kado-amber/80" />
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 2. SIGNATURE REVOLVING CONVEYOR BELT */}
      <CulinaryConveyorSection
        id="tasting-belt"
        onReserve={onReserve}
        onNotify={onNotify}
      />

      {/* 3. DRAMATIC FULL-BLEED OBSIDIAN LEAD RESTAURANT SPOTLIGHT */}
      <section className="bg-kado-espresso text-kado-ivory overflow-hidden">
        <div className="max-w-[1360px] mx-auto px-gutter-md md:px-page-margin py-20 md:py-28">
          <ScrollReveal variant="fade-up">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              <div className="lg:col-span-7 relative">
                <article
                  onClick={() => onOpenRestaurant(leadRestaurant)}
                  className="group cursor-pointer overflow-hidden aspect-[16/10] bg-kado-umber"
                >
                  <EditorialImage
                    src={leadRestaurant.image}
                    alt={leadRestaurant.alt}
                    fallbackTitle={leadRestaurant.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 ease-image-zoom"
                  />
                </article>
                <div className="mt-4 flex items-center justify-between font-label text-label-sm uppercase tracking-[0.18em] text-kado-stone">
                  <span>Lead Dining Room · {leadRestaurant.neighborhood}</span>
                  <span className="inline-flex items-center gap-1.5 text-kado-amber tabular-nums">
                    <Star className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                    {leadRestaurant.rating}
                  </span>
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col gap-6">
                <span className="font-label text-label-sm uppercase tracking-[0.24em] text-kado-amber">
                  Editor&apos;s Spotlight
                </span>
                <h2 className="font-headline text-[40px] leading-[1.06] md:text-[54px] md:leading-[1.04] text-kado-ivory font-semibold">
                  {leadRestaurant.name}
                </h2>
                <p className="font-body text-body-lg text-kado-cream/85 leading-[1.75]">
                  {leadRestaurant.summary}
                </p>
                <p className="font-headline text-xl italic text-kado-sand leading-relaxed pt-4 border-t border-kado-ivory/15">
                  Chef {leadRestaurant.chef} · {leadRestaurant.cuisine} · {leadRestaurant.priceAvg}
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => onOpenRestaurant(leadRestaurant)}
                    className="group inline-flex items-center gap-3 font-body text-label-lg uppercase tracking-[0.18em] text-kado-ivory border-b border-kado-amber pb-1.5 hover:text-kado-amber transition-colors cursor-pointer"
                  >
                    <span>Inspect This Table</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 4. STAGGERED FRAMELESS MAGAZINE SPREAD + CHAPTER LEDGER */}
      <section className="bg-light-surface py-20 md:py-28">
        <div className="max-w-[1360px] mx-auto px-gutter-md md:px-page-margin">
          <ScrollReveal variant="fade-up">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 md:mb-16">
              <div className="flex flex-col gap-2">
                <span className="font-label text-label-sm uppercase tracking-[0.22em] text-light-secondary">
                  Featured Dispatches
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
                className="self-start md:self-auto group inline-flex items-center gap-2 font-body text-label-lg uppercase tracking-[0.16em] text-light-secondary border-b border-light-secondary/45 pb-1 hover:text-light-primary hover:border-light-primary transition-colors"
              >
                <span>Read All Stories</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>
            </div>
          </ScrollReveal>

          {/* Asymmetric Staggered Pair — Completely Unboxed */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
            {/* Left: Cover Story */}
            <ScrollReveal variant="mask-up" className="lg:col-span-7">
              <article
                onClick={() => onOpenArticle(coverStory)}
                className="group cursor-pointer flex flex-col gap-5"
              >
                <div className="aspect-[16/10] overflow-hidden bg-light-surface-container-high">
                  <EditorialImage
                    src={coverStory.image}
                    alt={coverStory.alt}
                    fallbackTitle={coverStory.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-image-zoom"
                  />
                </div>
                <div className="flex flex-col gap-3 max-w-xl">
                  <span className="font-label text-label-sm uppercase tracking-[0.2em] text-light-secondary">
                    {coverStory.kicker} · {coverStory.readTime}
                  </span>
                  <h3 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-primary leading-[1.12] group-hover:text-light-secondary transition-colors">
                    {coverStory.title}
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed">
                    {coverStory.excerpt}
                  </p>
                  <span className="mt-1 inline-flex items-center gap-2 font-label text-label-sm uppercase tracking-[0.18em] text-light-primary group-hover:text-light-secondary transition-colors">
                    <span>Read Story</span>
                    <ArrowRight
                      className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </article>
            </ScrollReveal>

            {/* Right: Offset Arched Chef Portrait & Pull Quote */}
            <ScrollReveal variant="fade-up" delay={120} className="lg:col-span-5 lg:mt-14">
              <article
                onClick={() => onOpenArticle(CHEF_SPOTLIGHT.interview)}
                className="group cursor-pointer flex flex-col gap-6"
              >
                <div className="editorial-arch-soft w-full max-w-[340px] aspect-[4/5] overflow-hidden bg-light-surface-container-high">
                  <EditorialImage
                    src={CHEF_SPOTLIGHT.image}
                    alt={CHEF_SPOTLIGHT.alt}
                    fallbackTitle={CHEF_SPOTLIGHT.name}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700 ease-image-zoom"
                  />
                </div>
                <div className="flex flex-col gap-3">
                  <span className="font-label text-label-sm uppercase tracking-[0.2em] text-light-secondary">
                    Behind the Apron
                  </span>
                  <blockquote className="font-headline text-2xl md:text-[27px] leading-[1.32] italic text-light-primary">
                    &ldquo;{CHEF_SPOTLIGHT.quote}&rdquo;
                  </blockquote>
                  <p className="font-body text-body-sm text-light-on-surface-variant pt-1">
                    {CHEF_SPOTLIGHT.name} — {CHEF_SPOTLIGHT.role}
                  </p>
                  <span className="mt-1 inline-flex items-center gap-2 font-label text-label-sm uppercase tracking-[0.18em] text-light-secondary group-hover:text-light-primary transition-colors">
                    <span>Read Interview</span>
                    <ArrowRight
                      className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </article>
            </ScrollReveal>
          </div>

          {/* Open Horizontal Chapter Ledger — Zero Card Boxes */}
          <div className="mt-20 md:mt-24 pt-4">
            <span className="block font-label text-label-sm uppercase tracking-[0.22em] text-light-on-surface-variant mb-4">
              Inside This Edition
            </span>
            <nav aria-label="Magazine chapters" className="divide-y divide-light-outline-variant border-y border-light-outline-variant">
              {ISSUE_CHAPTERS.map((item) => (
                <a
                  key={item.page}
                  href={PAGES[item.page].href}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(item.page);
                  }}
                  className="editorial-row-link group flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-6 py-5 md:py-6 hover:bg-light-surface-container-low/65 hover:pl-3 pr-2"
                >
                  <div className="flex items-baseline gap-6">
                    <span className="font-label text-label-md text-light-secondary tabular-nums w-8 shrink-0">
                      {item.num}
                    </span>
                    <span className="font-headline text-2xl md:text-3xl text-light-primary group-hover:text-light-secondary transition-colors">
                      {item.label}
                    </span>
                  </div>
                  <div className="flex items-center justify-between sm:justify-end gap-6 pl-14 sm:pl-0">
                    <span className="font-body text-body-sm text-light-on-surface-variant">
                      {item.note}
                    </span>
                    <ArrowRight
                      className="w-4 h-4 text-light-secondary transition-transform duration-200 group-hover:translate-x-1.5 shrink-0"
                      aria-hidden="true"
                    />
                  </div>
                </a>
              ))}
            </nav>
          </div>
        </div>
      </section>

      {/* 5. TWO-KEYWORD Q&A WITH INTERNAL LINKS, OUTBOUND LINKS & DESCRIPTIVE ANCHOR TEXT */}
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
