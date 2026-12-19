import * as React from 'react';
import {
  CHEF_SPOTLIGHT,
  CUISINE_GUIDES,
  HERO_IMAGE,
  JOURNAL_ARTICLES,
  RECIPES,
  RESTAURANTS,
  type CuisineGuide,
  type JournalArticle,
  type Recipe,
  type Restaurant,
} from '../data/journalData';
import {
  OrbitCardsHero,
  type OrbitTileItem,
} from './ui/orbit-cards-hero';

import type { PageId } from '../lib/router';

interface HomeOrbitHeroProps {
  id?: string;
  onOpenRestaurant: (restaurant: Restaurant) => void;
  onOpenRecipe: (recipe: Recipe) => void;
  onOpenCuisine: (cuisine: CuisineGuide) => void;
  onOpenArticle: (article: JournalArticle) => void;
  onNavigate?: (page: PageId) => void;
  parallaxStyle?: React.CSSProperties;
}

export const HomeOrbitHero = React.forwardRef<HTMLElement, HomeOrbitHeroProps>(
  function HomeOrbitHero(
    {
      id = 'home',
      onOpenRestaurant,
      onOpenRecipe,
      onOpenCuisine,
      onOpenArticle,
      onNavigate,
      parallaxStyle,
    },
    ref
  ) {
    const tiles = React.useMemo<OrbitTileItem[]>(() => {
      const atelier = RESTAURANTS[0];
      const saffron = RESTAURANTS[1];
      const osteria = RESTAURANTS[2];
      const aura = RESTAURANTS[3];
      const risotto = RECIPES[1];
      const fondant = RECIPES[2];
      const japanese = CUISINE_GUIDES[2];
      const streetFoodArticle = JOURNAL_ARTICLES[0];

      return [
        {
          id: 'orbit-atelier',
          kind: 'photo',
          kicker: atelier.city,
          title: atelier.name,
          meta: `${atelier.rating} ★`,
          image: atelier.image,
          alt: atelier.alt,
          onSelect: () => onOpenRestaurant(atelier),
        },
        {
          id: 'orbit-saffron',
          kind: 'glass',
          kicker: saffron.cuisine,
          title: saffron.name,
          meta: `Chef ${saffron.chef}`,
          onSelect: () => onOpenRestaurant(saffron),
        },
        {
          id: 'orbit-osteria',
          kind: 'photo',
          kicker: osteria.city,
          title: osteria.name,
          meta: osteria.cuisine,
          image: osteria.image,
          alt: osteria.alt,
          onSelect: () => onOpenRestaurant(osteria),
        },
        {
          id: 'orbit-risotto',
          kind: 'glass',
          kicker: 'Test Kitchen',
          title: risotto.title,
          meta: risotto.time,
          onSelect: () => onOpenRecipe(risotto),
        },
        {
          id: 'orbit-omakase',
          kind: 'photo',
          kicker: japanese.editorsCity,
          title: japanese.editorsPick,
          meta: japanese.tableCount,
          image: japanese.image,
          alt: japanese.alt,
          onSelect: () => onOpenCuisine(japanese),
        },
        {
          id: 'orbit-journal',
          kind: 'glass',
          kicker: streetFoodArticle.kicker,
          title: streetFoodArticle.title,
          meta: streetFoodArticle.readTime,
          onSelect: () => onOpenArticle(streetFoodArticle),
        },
        {
          id: 'orbit-aura',
          kind: 'photo',
          kicker: aura.city,
          title: aura.name,
          meta: aura.category,
          image: aura.image,
          alt: aura.alt,
          onSelect: () => onOpenRestaurant(aura),
        },
        {
          id: 'orbit-fondant',
          kind: 'glass',
          kicker: 'Dessert Plate',
          title: fondant.title,
          meta: fondant.time,
          onSelect: () => onOpenRecipe(fondant),
        },
      ];
    }, [onOpenArticle, onOpenCuisine, onOpenRecipe, onOpenRestaurant]);

    return (
      <OrbitCardsHero
        ref={ref}
        id={id}
        eyebrow="Issue 14 · Interactive Culinary Edition"
        headlineLead="Savour Every Table."
        headlineAccent="Spin Every Course."
        headlineTail="Read Every Story."
        subtitle="An interactive tasting table featuring a revolving conveyor belt, 3D dish orbit, curated menus, and dedicated editorial chapters from Paris, Florence, Kyoto, and New Delhi."
        primaryCtaLabel="Explore Restaurants"
        primaryCtaHref="#/restaurants"
        secondaryCtaLabel="Browse Full Menus"
        secondaryCtaHref="#/menus"
        portraitImage={HERO_IMAGE}
        portraitAlt="Artisanal gourmet table spread with handmade pasta, roasted figs, saffron broth, and warm candlelight"
        portraitCaption="Issue 14 · Paris · Florence · Kyoto"
        badgeText="THE FOOD JOURNAL • ISSUE 14 • GLOBAL TABLE GUIDE • "
        tiles={tiles}
        leftNote={{
          kicker: 'Curated Dining Guide',
          title: 'Four Signature Atmospheres',
          detail: 'From limestone courtyards in Paris to live-fire dining in New Delhi.',
          onClick: () => {
            if (onNavigate) onNavigate('restaurants');
            else window.location.hash = '#/restaurants';
          },
        }}
        rightNote={{
          kicker: 'Behind the Apron',
          title: CHEF_SPOTLIGHT.name,
          detail: 'Smoke, sea breeze, and patience inside Saffron & Ember.',
          onClick: () => onOpenArticle(CHEF_SPOTLIGHT.interview),
        }}
        ringSpeed={38}
        parallaxStyle={parallaxStyle}
      />
    );
  }
);
