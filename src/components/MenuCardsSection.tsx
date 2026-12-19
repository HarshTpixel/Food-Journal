import { useMemo, useState } from 'react';
import { ArrowRight, ShoppingBag } from 'lucide-react';
import {
  CUISINE_GUIDES,
  RECIPES,
  RESTAURANTS,
  type CuisineGuide,
  type Recipe,
  type Restaurant,
} from '../data/journalData';
import { MenuItemCard } from './ui/menu-item-card';
import { ScrollReveal } from './ScrollReveal';

interface MenuCardsSectionProps {
  id?: string;
  onReserve: (restaurantLabel?: string) => void;
  onOpenRestaurant: (restaurant: Restaurant) => void;
  onOpenRecipe: (recipe: Recipe) => void;
  onOpenCuisine: (cuisine: CuisineGuide) => void;
  onNotify?: (message: string) => void;
}

type FilterCategory = 'all' | 'tasting' | 'kitchen' | 'global';

interface CuratedMenuItem {
  id: string;
  category: Exclude<FilterCategory, 'all'>;
  imageUrl: string;
  imageAlt: string;
  name: string;
  description: string;
  price: string;
  priceNumeric: number;
  originalPrice?: string;
  discount?: string;
  prepTime: string;
  dietary: 'veg' | 'non-veg';
  source:
    | { kind: 'restaurant'; data: Restaurant }
    | { kind: 'recipe'; data: Recipe }
    | { kind: 'cuisine'; data: CuisineGuide };
}

const FILTERS: { id: FilterCategory; label: string }[] = [
  { id: 'all', label: 'All Plates' },
  { id: 'tasting', label: 'Tasting Rooms' },
  { id: 'kitchen', label: 'Test Kitchen' },
  { id: 'global', label: 'World Editions' },
];

export function MenuCardsSection({
  id = 'menu-cards',
  onReserve,
  onOpenRestaurant,
  onOpenRecipe,
  onOpenCuisine,
  onNotify,
}: MenuCardsSectionProps) {
  const [filter, setFilter] = useState<FilterCategory>('all');
  const [quantities, setQuantities] = useState<Record<string, number>>({});

  const items = useMemo<CuratedMenuItem[]>(() => {
    const atelier = RESTAURANTS[0];
    const saffron = RESTAURANTS[1];
    const osteria = RESTAURANTS[2];
    const aura = RESTAURANTS[3];
    const pasta = RECIPES[0];
    const risotto = RECIPES[1];
    const lavaCake = RECIPES[2];
    const butterChicken = RECIPES[3];
    const japanese = CUISINE_GUIDES[2];
    const asian = CUISINE_GUIDES[3];

    return [
      {
        id: 'card-brittany-scallop',
        category: 'tasting',
        imageUrl: atelier.image,
        imageAlt: atelier.alt,
        name: 'Seared Brittany Scallop',
        description: `${atelier.tastingHighlights[0]} — ${atelier.name}, ${atelier.city}.`,
        price: '€38',
        priceNumeric: 38,
        originalPrice: '€46',
        discount: 'SAVE €8',
        prepTime: '18 mins · Tasting Course',
        dietary: 'non-veg',
        source: { kind: 'restaurant', data: atelier },
      },
      {
        id: 'card-tellicherry-lamb',
        category: 'tasting',
        imageUrl: saffron.image,
        imageAlt: saffron.alt,
        name: 'Tellicherry Spiced Lamb Rack',
        description: `${saffron.tastingHighlights[1]} — ${saffron.name}, ${saffron.city}.`,
        price: '€42',
        priceNumeric: 42,
        originalPrice: '€50',
        discount: 'CHEF PICK',
        prepTime: '25 mins · Live Fire',
        dietary: 'non-veg',
        source: { kind: 'restaurant', data: saffron },
      },
      {
        id: 'card-truffle-tagliolini',
        category: 'tasting',
        imageUrl: osteria.image,
        imageAlt: osteria.alt,
        name: 'Black Truffle Tagliolini',
        description: `${osteria.tastingHighlights[0]} — ${osteria.name}, ${osteria.city}.`,
        price: '€28',
        priceNumeric: 28,
        originalPrice: '€34',
        discount: 'SAVE €6',
        prepTime: '15 mins · Handmade Pasta',
        dietary: 'veg',
        source: { kind: 'restaurant', data: osteria },
      },
      {
        id: 'card-aegean-octopus',
        category: 'tasting',
        imageUrl: aura.image,
        imageAlt: aura.alt,
        name: 'Charred Aegean Octopus',
        description: `${aura.tastingHighlights[0]} — ${aura.name}, ${aura.city}.`,
        price: '€32',
        priceNumeric: 32,
        prepTime: '20 mins · Rooftop Grill',
        dietary: 'non-veg',
        source: { kind: 'restaurant', data: aura },
      },
      {
        id: 'card-porcini-risotto',
        category: 'kitchen',
        imageUrl: risotto.image,
        imageAlt: risotto.alt,
        name: risotto.title,
        description: risotto.summary,
        price: '€24',
        priceNumeric: 24,
        originalPrice: '€30',
        discount: 'ISSUE 14',
        prepTime: risotto.time,
        dietary: 'veg',
        source: { kind: 'recipe', data: risotto },
      },
      {
        id: 'card-san-marzano-pasta',
        category: 'kitchen',
        imageUrl: pasta.image,
        imageAlt: pasta.alt,
        name: pasta.title,
        description: pasta.summary,
        price: '€22',
        priceNumeric: 22,
        prepTime: pasta.time,
        dietary: 'veg',
        source: { kind: 'recipe', data: pasta },
      },
      {
        id: 'card-chocolate-fondant',
        category: 'kitchen',
        imageUrl: lavaCake.image,
        imageAlt: lavaCake.alt,
        name: lavaCake.title,
        description: lavaCake.summary,
        price: '€18',
        priceNumeric: 18,
        originalPrice: '€22',
        discount: 'SAVE €4',
        prepTime: lavaCake.time,
        dietary: 'veg',
        source: { kind: 'recipe', data: lavaCake },
      },
      {
        id: 'card-butter-chicken',
        category: 'kitchen',
        imageUrl: butterChicken.image,
        imageAlt: butterChicken.alt,
        name: butterChicken.title,
        description: butterChicken.summary,
        price: '€29',
        priceNumeric: 29,
        prepTime: butterChicken.time,
        dietary: 'non-veg',
        source: { kind: 'recipe', data: butterChicken },
      },
      {
        id: 'card-edomae-omakase',
        category: 'global',
        imageUrl: japanese.image,
        imageAlt: japanese.alt,
        name: 'Edomae Omakase Flight',
        description: japanese.signatureDishes[0].note,
        price: '€48',
        priceNumeric: 48,
        discount: 'KYOTO EDIT',
        prepTime: '22 mins · Hinoki Bar',
        dietary: 'non-veg',
        source: { kind: 'cuisine', data: japanese },
      },
      {
        id: 'card-bamboo-dim-sum',
        category: 'global',
        imageUrl: asian.image,
        imageAlt: asian.alt,
        name: 'Bamboo Dim Sum & Chili Noodles',
        description: asian.signatureDishes[0].note,
        price: '€24',
        priceNumeric: 24,
        originalPrice: '€29',
        discount: 'SAVE €5',
        prepTime: '14 mins · Steamed Bamboo',
        dietary: 'non-veg',
        source: { kind: 'cuisine', data: asian },
      },
    ];
  }, []);

  const visibleItems = useMemo(() => {
    if (filter === 'all') return items.slice(0, 8);
    return items.filter((item) => item.category === filter);
  }, [filter, items]);

  const { totalCount, subtotal, selectedNames } = useMemo(() => {
    let count = 0;
    let sum = 0;
    const names: string[] = [];
    for (const item of items) {
      const qty = quantities[item.id] ?? 0;
      if (qty > 0) {
        count += qty;
        sum += qty * item.priceNumeric;
        names.push(qty > 1 ? `${qty}x ${item.name}` : item.name);
      }
    }
    return { totalCount: count, subtotal: sum, selectedNames: names };
  }, [items, quantities]);

  const handleAdd = (item: CuratedMenuItem) => {
    setQuantities((prev) => ({
      ...prev,
      [item.id]: (prev[item.id] ?? 0) + 1,
    }));
    onNotify?.(`Added "${item.name}" (${item.price}) to your table selection.`);
  };

  const handleDecrement = (item: CuratedMenuItem) => {
    setQuantities((prev) => {
      const nextQty = Math.max(0, (prev[item.id] ?? 0) - 1);
      if (nextQty === 0) {
        const copy = { ...prev };
        delete copy[item.id];
        return copy;
      }
      return { ...prev, [item.id]: nextQty };
    });
  };

  const handleInspect = (item: CuratedMenuItem) => {
    if (item.source.kind === 'restaurant') {
      onOpenRestaurant(item.source.data);
    } else if (item.source.kind === 'recipe') {
      onOpenRecipe(item.source.data);
    } else {
      onOpenCuisine(item.source.data);
    }
  };

  const handleReserveSelections = () => {
    const label =
      selectedNames.length > 0
        ? `Curated Menu (${selectedNames.slice(0, 2).join(', ')}${
            selectedNames.length > 2 ? ` +${selectedNames.length - 2}` : ''
          })`
        : undefined;
    onReserve(label);
  };

  return (
    <section
      id={id}
      className="bg-light-surface-container-low border-b border-light-outline-variant py-section"
    >
      <div className="max-w-[1360px] mx-auto px-gutter-md md:px-page-margin">
        <ScrollReveal variant="fade-up">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg pb-gutter-xl border-b border-light-outline-variant mb-gutter-xl">
            <div className="flex flex-col gap-gutter-sm max-w-2xl">
              <span className="font-label text-label-md uppercase tracking-widest text-light-secondary">
                À La Carte Selection · Issue 14
              </span>
              <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-primary text-balance">
                CURATED PLATES TO ORDER OR SAVOUR.
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant max-w-xl">
                Compose a personal tasting flight from our partner kitchens and test-kitchen classics, or inspect any plate for full chef notes.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-gutter-md">
              {/* Category Filter Segmented Bar */}
              <div
                role="tablist"
                aria-label="Filter curated menu plates"
                className="inline-flex flex-wrap items-center gap-1 p-1 rounded-sm bg-light-surface-container border border-light-outline-variant"
              >
                {FILTERS.map((tab) => {
                  const active = filter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setFilter(tab.id)}
                      className={`px-3 py-1.5 rounded-xs font-body text-label-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-light-primary text-light-on-primary font-bold'
                          : 'text-light-on-surface-variant hover:text-light-primary'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {/* Live Order Summary Action */}
              <button
                type="button"
                onClick={handleReserveSelections}
                aria-label={`Reserve table with ${totalCount} selected dishes`}
                className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-sm bg-light-primary text-light-on-primary border border-light-primary font-body text-label-md uppercase tracking-wider hover:bg-light-secondary hover:border-light-secondary transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <ShoppingBag className="w-4 h-4 text-light-secondary-container" aria-hidden="true" />
                <span data-menu-cart-count="" className="tabular-nums">
                  {totalCount > 0 ? `${totalCount} Selected · €${subtotal}` : 'Book Tasting Table'}
                </span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
          {visibleItems.map((item) => (
            <MenuItemCard
              key={item.id}
              imageUrl={item.imageUrl}
              imageAlt={item.imageAlt}
              name={item.name}
              description={item.description}
              price={item.price}
              originalPrice={item.originalPrice}
              discount={item.discount}
              prepTime={item.prepTime}
              dietary={item.dietary}
              quantity={quantities[item.id] ?? 0}
              onAddClick={() => handleAdd(item)}
              onDecrementClick={() => handleDecrement(item)}
              onInspectClick={() => handleInspect(item)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
