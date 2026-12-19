import { useState } from 'react';
import { ArrowRight, RotateCcw, Star } from 'lucide-react';
import {
  JOURNAL_ARTICLES,
  RECIPES,
  RESTAURANTS,
  type JournalArticle,
  type Recipe,
  type Restaurant,
} from '../data/journalData';
import { EditorialImage } from './EditorialImage';

interface EveningCuratorProps {
  onSelectRestaurant: (restaurant: Restaurant) => void;
  onReserve: (restaurantLabel: string) => void;
  onSelectArticle: (article: JournalArticle) => void;
  onSelectRecipe: (recipe: Recipe) => void;
}

const MOODS = [
  { id: 'tasting', label: 'Progressive Tasting Room', target: 'masque-mumbai' },
  { id: 'brasserie', label: 'Lively Indian Brasserie', target: 'the-bombay-canteen' },
  { id: 'omakase', label: 'Luxury Omakase Counter', target: 'wasabi-by-morimoto' },
  { id: 'heritage', label: 'Heritage Coastal or Café', target: 'trishna-kala-ghoda' },
] as const;

const FLAVORS = [
  { id: 'foraged', label: 'Seasonal & Foraged', target: 'masque-mumbai' },
  { id: 'regional', label: 'Bold Regional Spice', target: 'the-bombay-canteen' },
  { id: 'farm', label: 'Bright Farm-to-Table', target: 'the-table-colaba' },
  { id: 'coastal', label: 'Garlic Butter Seafood', target: 'trishna-kala-ghoda' },
] as const;

const PAIRINGS = [
  { id: 'botanical', label: 'Zero-Proof Botanicals & Lab Ferments' },
  { id: 'cocktail', label: 'Spiced Kokum & Craft Cocktails' },
  { id: 'sake', label: 'Rare Sake & Crisp Coastal Whites' },
  { id: 'classic', label: 'Chilled Lager or Pallonji’s Soda' },
] as const;

const STORY_MAP: Record<string, string> = {
  'masque-mumbai': 'art-of-fine-dining',
  'the-bombay-canteen': 'indias-street-food-diaries',
  'the-table-colaba': 'taste-of-italy',
  'wasabi-by-morimoto': 'art-of-fine-dining',
  'trishna-kala-ghoda': 'indias-street-food-diaries',
  'britannia-and-co': 'rise-of-cafe-culture',
};

const RECIPE_MAP: Record<string, string> = {
  'masque-mumbai': 'chocolate-lava-cake',
  'the-bombay-canteen': 'authentic-butter-chicken',
  'the-table-colaba': 'classic-italian-pasta',
  'wasabi-by-morimoto': 'creamy-mushroom-risotto',
  'trishna-kala-ghoda': 'authentic-butter-chicken',
  'britannia-and-co': 'creamy-mushroom-risotto',
};

export function EveningCurator({
  onSelectRestaurant,
  onReserve,
  onSelectArticle,
  onSelectRecipe,
}: EveningCuratorProps) {
  const [mood, setMood] = useState<string>(MOODS[0].id);
  const [flavor, setFlavor] = useState<string>(FLAVORS[0].id);
  const [pairing, setPairing] = useState<string>(PAIRINGS[0].id);

  // Determine matched Mumbai restaurant based on weighted selections
  const moodTarget = MOODS.find((m) => m.id === mood)?.target || RESTAURANTS[0].id;
  const flavorTarget = FLAVORS.find((f) => f.id === flavor)?.target || RESTAURANTS[0].id;
  const matchedId =
    moodTarget === flavorTarget
      ? moodTarget
      : pairing === 'cocktail'
      ? 'the-bombay-canteen'
      : pairing === 'sake'
      ? 'wasabi-by-morimoto'
      : pairing === 'classic'
      ? flavor === 'farm'
        ? 'britannia-and-co'
        : 'trishna-kala-ghoda'
      : flavor === 'farm'
      ? 'the-table-colaba'
      : moodTarget;

  const matchedRestaurant =
    RESTAURANTS.find((r) => r.id === matchedId) || RESTAURANTS[0];
  const matchedArticle =
    JOURNAL_ARTICLES.find((a) => a.id === STORY_MAP[matchedRestaurant.id]) ||
    JOURNAL_ARTICLES[0];
  const matchedRecipe =
    RECIPES.find((r) => r.id === RECIPE_MAP[matchedRestaurant.id]) || RECIPES[0];

  const handleReset = () => {
    setMood(MOODS[0].id);
    setFlavor(FLAVORS[0].id);
    setPairing(PAIRINGS[0].id);
  };

  return (
    <section
      id="evening-curator"
      className="bg-light-primary text-light-on-primary py-section border-y border-light-primary-container"
    >
      <div className="max-w-[1360px] mx-auto px-gutter-md md:px-page-margin">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg mb-gutter-xl pb-gutter-lg border-b border-light-on-primary-container/30">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <span className="font-label text-label-md uppercase tracking-widest text-light-secondary-container">
              Interactive Concierge
            </span>
            <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-on-primary text-balance">
              CURATE YOUR EVENING
            </h2>
          </div>
          <button
            type="button"
            onClick={handleReset}
            className="self-start md:self-auto inline-flex items-center gap-2 font-label text-label-sm uppercase tracking-widest text-light-inverse-on-surface hover:text-light-secondary-container transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Reset Selections</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-stretch">
          {/* Interactive Preference Controls */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-gutter-xl">
            {/* Step 1: Atmosphere */}
            <div className="flex flex-col gap-gutter-sm">
              <div className="flex items-baseline gap-2">
                <span className="font-label text-label-sm text-light-secondary-container tabular-nums">
                  01
                </span>
                <span className="font-headline text-headline-sm text-light-on-primary">
                  Choose Your Setting
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
                {MOODS.map((item) => {
                  const active = mood === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setMood(item.id)}
                      className={`px-gutter-md py-3 rounded-sm border text-left font-body text-body-sm transition-colors duration-200 cursor-pointer ${
                        active
                          ? 'bg-light-secondary border-light-secondary text-light-on-secondary font-bold'
                          : 'bg-light-primary-container border-light-on-primary-container/30 text-light-inverse-on-surface hover:border-light-secondary-container'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Flavor */}
            <div className="flex flex-col gap-gutter-sm">
              <div className="flex items-baseline gap-2">
                <span className="font-label text-label-sm text-light-secondary-container tabular-nums">
                  02
                </span>
                <span className="font-headline text-headline-sm text-light-on-primary">
                  Select a Flavor Profile
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
                {FLAVORS.map((item) => {
                  const active = flavor === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setFlavor(item.id)}
                      className={`px-gutter-md py-3 rounded-sm border text-left font-body text-body-sm transition-colors duration-200 cursor-pointer ${
                        active
                          ? 'bg-light-secondary border-light-secondary text-light-on-secondary font-bold'
                          : 'bg-light-primary-container border-light-on-primary-container/30 text-light-inverse-on-surface hover:border-light-secondary-container'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Pairing */}
            <div className="flex flex-col gap-gutter-sm">
              <div className="flex items-baseline gap-2">
                <span className="font-label text-label-sm text-light-secondary-container tabular-nums">
                  03
                </span>
                <span className="font-headline text-headline-sm text-light-on-primary">
                  Preferred Pour
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
                {PAIRINGS.map((item) => {
                  const active = pairing === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setPairing(item.id)}
                      className={`px-gutter-md py-3 rounded-sm border text-left font-body text-body-sm transition-colors duration-200 cursor-pointer ${
                        active
                          ? 'bg-light-secondary border-light-secondary text-light-on-secondary font-bold'
                          : 'bg-light-primary-container border-light-on-primary-container/30 text-light-inverse-on-surface hover:border-light-secondary-container'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Live Matched Dossier Card */}
          <div className="lg:col-span-6 bg-light-surface text-light-on-surface rounded-sm border border-light-outline-variant overflow-hidden flex flex-col">
            <div className="relative aspect-[16/9] overflow-hidden bg-light-surface-container-high">
              <EditorialImage
                key={matchedRestaurant.id}
                src={matchedRestaurant.image}
                alt={matchedRestaurant.alt}
                fallbackTitle={matchedRestaurant.name}
                className="w-full h-full object-cover transition-transform duration-700 ease-image-zoom hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-light-primary via-light-primary/35 to-transparent" />
              <div className="absolute bottom-0 inset-x-0 p-gutter-lg flex items-end justify-between gap-gutter-md">
                <div>
                  <span className="font-label text-label-sm uppercase tracking-widest text-light-secondary-container block">
                    Your Curated Match
                  </span>
                  <h3 className="font-headline text-headline-lg-mobile md:text-headline-md text-light-on-primary">
                    {matchedRestaurant.name}
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1 font-label text-label-md text-light-on-primary tabular-nums shrink-0">
                  <Star className="w-4 h-4 text-light-secondary-container fill-current" aria-hidden="true" />
                  {matchedRestaurant.rating}
                </span>
              </div>
            </div>

            <div className="p-gutter-lg md:p-gutter-xl flex-1 flex flex-col justify-between gap-gutter-lg">
              <div className="flex flex-col gap-gutter-sm">
                <p className="font-label text-label-sm text-light-secondary uppercase tracking-wider">
                  {matchedRestaurant.cuisine} · {matchedRestaurant.city} · {matchedRestaurant.priceAvg}
                </p>
                <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed">
                  {matchedRestaurant.editorialNote}
                </p>
              </div>

              {/* Paired Reading & Home Recipe */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md pt-gutter-md border-t border-light-outline-variant">
                <button
                  type="button"
                  onClick={() => onSelectArticle(matchedArticle)}
                  className="text-left group flex flex-col gap-0.5 cursor-pointer"
                >
                  <span className="font-label text-label-sm uppercase tracking-widest text-light-on-surface-variant">
                    Paired Reading
                  </span>
                  <span className="font-headline text-headline-sm text-light-primary group-hover:text-light-secondary transition-colors">
                    {matchedArticle.title}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => onSelectRecipe(matchedRecipe)}
                  className="text-left group flex flex-col gap-0.5 cursor-pointer"
                >
                  <span className="font-label text-label-sm uppercase tracking-widest text-light-on-surface-variant">
                    Cook at Home
                  </span>
                  <span className="font-headline text-headline-sm text-light-primary group-hover:text-light-secondary transition-colors">
                    {matchedRecipe.title}
                  </span>
                </button>
              </div>

              {/* Actions */}
              <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
                <button
                  type="button"
                  onClick={() =>
                    onReserve(
                      `${matchedRestaurant.name} — ${matchedRestaurant.city.split(',')[0]}`
                    )
                  }
                  className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-gutter-xl py-3 bg-light-primary text-light-on-primary rounded-sm font-body text-label-lg uppercase tracking-widest hover:bg-light-secondary transition-colors cursor-pointer"
                >
                  <span>Reserve Table</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onSelectRestaurant(matchedRestaurant)}
                  className="flex-1 sm:flex-none inline-flex items-center justify-center px-gutter-lg py-3 border border-light-outline-variant text-light-primary rounded-sm font-body text-label-lg uppercase tracking-widest hover:border-light-primary transition-colors cursor-pointer"
                >
                  View Menu
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
