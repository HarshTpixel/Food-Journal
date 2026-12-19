import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  CHEF_SPOTLIGHT,
  CUISINE_GUIDES,
  EXPERIENCE_MOODS,
  JOURNAL_ARTICLES,
  RECIPES,
  RESTAURANTS,
  type CuisineGuide,
  type JournalArticle,
  type Recipe,
  type Restaurant,
} from '../data/journalData';
import type { PageId } from '../lib/router';
import { CulinaryConveyorSection } from './CulinaryConveyorSection';
import { DishOrbitSection } from './DishOrbitSection';
import { MenuCardsSection } from './MenuCardsSection';
import { EveningCurator } from './EveningCurator';
import { EditorialImage } from './EditorialImage';
import { ScrollReveal } from './ScrollReveal';

type ShowcaseTab = 'orbit' | 'menus' | 'curator';

interface HomeShowcaseProps {
  onNavigate: (page: PageId) => void;
  onReserve: (restaurantLabel?: string) => void;
  onOpenRestaurant: (restaurant: Restaurant) => void;
  onOpenRecipe: (recipe: Recipe) => void;
  onOpenCuisine: (cuisine: CuisineGuide) => void;
  onOpenArticle: (article: JournalArticle) => void;
  onOpenSaved: () => void;
  onNotify: (message: string) => void;
}

const SHOWCASE_TABS: {
  id: ShowcaseTab;
  label: string;
  caption: string;
  targetPage: PageId;
  targetLabel: string;
}[] = [
  {
    id: 'orbit',
    label: 'Dish Orbit',
    caption: 'Rotate through five headline plates with live chef notes and ingredients.',
    targetPage: 'dish-orbit',
    targetLabel: 'Open Dish Orbit',
  },
  {
    id: 'menus',
    label: 'À La Carte Plates',
    caption: 'Filter partner kitchen dishes, build your flight, and track the subtotal.',
    targetPage: 'menus',
    targetLabel: 'Open Full Menu',
  },
  {
    id: 'curator',
    label: 'Evening Curator',
    caption: 'Match your mood, city, and palate to a tailored dining recommendation.',
    targetPage: 'restaurants',
    targetLabel: 'Open Restaurants',
  },
];

interface ChapterCard {
  page: PageId;
  kicker: string;
  title: string;
  summary: string;
  image: string;
  alt: string;
  featured?: boolean;
}

const CHAPTER_CARDS: ChapterCard[] = [
  {
    page: 'restaurants',
    kicker: 'Curated Dining Guide',
    title: 'Tables Worth the Journey',
    summary: 'Paris, New Delhi, Florence, and Singapore — vetted rooms across four moods.',
    image: RESTAURANTS[0].image,
    alt: RESTAURANTS[0].alt,
    featured: true,
  },
  {
    page: 'chef-stories',
    kicker: 'Behind the Apron',
    title: CHEF_SPOTLIGHT.name,
    summary: 'Live fire, coastal fermentation, and quiet restraint inside Saffron & Ember.',
    image: CHEF_SPOTLIGHT.image,
    alt: CHEF_SPOTLIGHT.alt,
    featured: true,
  },
  {
    page: 'flavours',
    kicker: 'Global Palate',
    title: 'World of Flavours',
    summary: 'Six regional dossiers from hinoki omakase counters to Tuscan trattorias.',
    image: CUISINE_GUIDES[2].image,
    alt: CUISINE_GUIDES[2].alt,
  },
  {
    page: 'journal',
    kicker: 'Cover Story · Issue 14',
    title: JOURNAL_ARTICLES[0].title,
    summary: 'Long-form essays tracing markets, rituals, and dining rooms after dark.',
    image: JOURNAL_ARTICLES[0].image,
    alt: JOURNAL_ARTICLES[0].alt,
  },
  {
    page: 'recipes',
    kicker: 'Test Kitchen',
    title: 'Cook from the Issue',
    summary: 'Scaleable pasta, wild porcini risotto, and molten chocolate fondant.',
    image: RECIPES[1].image,
    alt: RECIPES[1].alt,
  },
  {
    page: 'experiences',
    kicker: 'Curated Moods',
    title: 'Dining Experiences',
    summary: 'Twilight rooftop terraces, dawn night markets, and unlisted cellar bars.',
    image: EXPERIENCE_MOODS[2].image,
    alt: EXPERIENCE_MOODS[2].alt,
  },
];

export function HomeShowcase({
  onNavigate,
  onReserve,
  onOpenRestaurant,
  onOpenRecipe,
  onOpenCuisine,
  onOpenArticle,
  onOpenSaved,
  onNotify,
}: HomeShowcaseProps) {
  const [activeTab, setActiveTab] = useState<ShowcaseTab>('orbit');
  const currentTab =
    SHOWCASE_TABS.find((t) => t.id === activeTab) ?? SHOWCASE_TABS[0];

  return (
    <>
      {/* 1. LIVE REVOLVING CONVEYOR BELT PREVIEW ON FRONT PAGE */}
      <CulinaryConveyorSection
        id="home-tasting-belt"
        onReserve={onReserve}
        onNotify={onNotify}
      />

      {/* 2. INTERACTIVE FEATURE STAGE (SINGLE AIRY TABBED SHOWCASE) */}
      <section className="bg-light-surface border-b border-light-outline-variant py-section">
        <div className="max-w-[1360px] mx-auto px-gutter-md md:px-page-margin">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg pb-gutter-lg border-b border-light-outline-variant">
            <div className="flex flex-col gap-gutter-xs max-w-2xl">
              <span className="font-label text-label-md uppercase tracking-widest text-light-secondary">
                Live Issue Previews · Interactive
              </span>
              <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-primary text-balance">
                TASTE THE FEATURES RIGHT HERE.
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                {currentTab.caption}
              </p>
            </div>

            <a
              href={`#/${currentTab.targetPage}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(currentTab.targetPage);
              }}
              className="self-start lg:self-auto inline-flex items-center gap-2 font-body text-label-lg uppercase tracking-widest text-light-secondary hover:text-light-primary transition-colors cursor-pointer shrink-0 group"
            >
              <span>{currentTab.targetLabel}</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
          </div>

          {/* Clean Underline Switcher */}
          <div
            role="tablist"
            aria-label="Front page interactive features"
            className="flex items-center gap-gutter-xl overflow-x-auto no-scrollbar border-b border-light-outline-variant"
          >
            {SHOWCASE_TABS.map((tab) => {
              const isSelected = tab.id === activeTab;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative py-4 font-body text-body-md whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isSelected
                      ? 'text-light-primary font-bold'
                      : 'text-light-on-surface-variant hover:text-light-primary'
                  }`}
                >
                  {tab.label}
                  {isSelected && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-[2px] bg-light-secondary"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Feature Stage */}
        <div className="mt-2">
          {activeTab === 'orbit' && (
            <DishOrbitSection
              id="home-dish-orbit"
              onReserve={onReserve}
              onOpenRestaurant={onOpenRestaurant}
              onOpenRecipe={onOpenRecipe}
              onOpenCuisine={onOpenCuisine}
              onOpenSaved={onOpenSaved}
            />
          )}

          {activeTab === 'menus' && (
            <MenuCardsSection
              id="home-menu-cards"
              onReserve={onReserve}
              onOpenRestaurant={onOpenRestaurant}
              onOpenRecipe={onOpenRecipe}
              onOpenCuisine={onOpenCuisine}
              onNotify={onNotify}
            />
          )}

          {activeTab === 'curator' && (
            <EveningCurator
              onSelectRestaurant={onOpenRestaurant}
              onReserve={onReserve}
              onSelectArticle={onOpenArticle}
              onSelectRecipe={onOpenRecipe}
            />
          )}
        </div>
      </section>

      {/* 3. VISUAL CHAPTER GALLERY (PHOTO-BACKED EDITION INDEX) */}
      <section className="max-w-[1360px] mx-auto px-gutter-md md:px-page-margin py-section">
        <ScrollReveal variant="fade-up">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg pb-gutter-xl border-b border-light-outline-variant mb-gutter-xl">
            <div className="flex flex-col gap-gutter-xs max-w-2xl">
              <span className="font-label text-label-md uppercase tracking-widest text-light-secondary">
                Dedicated Pages · Issue 14
              </span>
              <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-primary text-balance">
                OPEN ANY CHAPTER IN FULL.
              </h2>
            </div>
            <a
              href="#/about"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('about');
              }}
              className="self-start md:self-auto inline-flex items-center gap-2 font-body text-label-lg uppercase tracking-widest text-light-secondary hover:text-light-primary transition-colors group"
            >
              <span>Editor&apos;s Note &amp; Dispatch</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
          </div>
        </ScrollReveal>

        {/* Featured 2-Column Top Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg mb-gutter-lg">
          {CHAPTER_CARDS.filter((c) => c.featured).map((card, idx) => (
            <ScrollReveal key={card.page} variant="mask-up" delay={idx * 90}>
              <a
                href={`#/${card.page}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(card.page);
                }}
                className="group relative block aspect-[16/10] overflow-hidden rounded-sm border border-light-outline-variant hover:border-light-secondary transition-colors"
              >
                <EditorialImage
                  src={card.image}
                  alt={card.alt}
                  fallbackTitle={card.title}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-image-zoom"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0E0603]/95 via-[#0E0603]/45 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-gutter-xl flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm uppercase tracking-widest text-[#D98A56]">
                    {card.kicker}
                  </span>
                  <h3 className="font-headline text-headline-lg-mobile md:text-headline-lg text-[#F1E4CF]">
                    {card.title}
                  </h3>
                  <p className="font-body text-body-md text-[#EECFAF] max-w-lg">
                    {card.summary}
                  </p>
                  <span className="mt-2 inline-flex items-center gap-1.5 font-label text-label-sm uppercase tracking-widest text-[#F1E4CF] group-hover:text-[#D98A56] transition-colors">
                    <span>Explore Chapter</span>
                    <ArrowRight
                      className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </a>
            </ScrollReveal>
          ))}
        </div>

        {/* Balanced 4-Column Bottom Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
          {CHAPTER_CARDS.filter((c) => !c.featured).map((card, idx) => (
            <ScrollReveal key={card.page} variant="fade-up" delay={idx * 70}>
              <a
                href={`#/${card.page}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(card.page);
                }}
                className="group relative block aspect-[4/5] overflow-hidden rounded-sm border border-light-outline-variant hover:border-light-secondary transition-colors"
              >
                <EditorialImage
                  src={card.image}
                  alt={card.alt}
                  fallbackTitle={card.title}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-image-zoom"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0E0603]/95 via-[#0E0603]/50 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-gutter-lg flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm uppercase tracking-widest text-[#D98A56]">
                    {card.kicker}
                  </span>
                  <h3 className="font-headline text-headline-sm text-[#F1E4CF]">
                    {card.title}
                  </h3>
                  <p className="font-body text-body-sm text-[#EECFAF]">
                    {card.summary}
                  </p>
                  <span className="mt-1 inline-flex items-center gap-1 font-label text-label-sm uppercase tracking-widest text-[#F1E4CF] group-hover:text-[#D98A56] transition-colors">
                    <span>Open Page</span>
                    <ArrowRight
                      className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </a>
            </ScrollReveal>
          ))}
        </div>
      </section>
    </>
  );
}
