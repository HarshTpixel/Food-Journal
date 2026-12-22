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
    const masque = RESTAURANTS[0];
    const canteen = RESTAURANTS[1];
    const table = RESTAURANTS[2];
    const wasabi = RESTAURANTS[3];
    const trishna = RESTAURANTS[4];
    const britannia = RESTAURANTS[5];
    const pasta = RECIPES[0];
    const risotto = RECIPES[1];
    const lavaCake = RECIPES[2];
    const butterChicken = RECIPES[3];
    const asian = CUISINE_GUIDES[3];
    const mediterranean = CUISINE_GUIDES[4];

    return [
      {
        id: 'card-masque-shellfish',
        category: 'tasting',
        imageUrl: masque.image,
        imageAlt: masque.alt,
        name: 'Coastal Shellfish & Kokum',
        description: `${masque.tastingHighlights[1]} — ${masque.name}, ${masque.neighborhood}.`,
        price: '₹2,400',
        priceNumeric: 2400,
        discount: 'TASTING',
        prepTime: '18 mins · Tasting Course',
        dietary: 'non-veg',
        source: { kind: 'restaurant', data: masque },
      },
      {
        id: 'card-canteen-plates',
        category: 'tasting',
        imageUrl: canteen.image,
        imageAlt: canteen.alt,
        name: 'Regional Sharing Plates',
        description: `${canteen.tastingHighlights[0]} — ${canteen.name}, Lower Parel.`,
        price: '₹1,450',
        priceNumeric: 1450,
        discount: 'MUMBAI PICK',
        prepTime: '20 mins · Small Plates',
        dietary: 'non-veg',
        source: { kind: 'restaurant', data: canteen },
      },
      {
        id: 'card-table-zucchini',
        category: 'tasting',
        imageUrl: table.image,
        imageAlt: table.alt,
        name: 'Zucchini Spaghetti',
        description: `${table.tastingHighlights[0]} — ${table.name}, ${table.neighborhood}.`,
        price: '₹1,250',
        priceNumeric: 1250,
        prepTime: '15 mins · Farm-to-Table',
        dietary: 'veg',
        source: { kind: 'restaurant', data: table },
      },
      {
        id: 'card-wasabi-cod',
        category: 'tasting',
        imageUrl: wasabi.image,
        imageAlt: wasabi.alt,
        name: 'Black Cod Miso',
        description: `${wasabi.tastingHighlights[0]} — ${wasabi.name}, Colaba.`,
        price: '₹3,600',
        priceNumeric: 3600,
        discount: 'ICONIC',
        prepTime: '22 mins · Taj Mahal Palace',
        dietary: 'non-veg',
        source: { kind: 'restaurant', data: wasabi },
      },
      {
        id: 'card-trishna-crab',
        category: 'tasting',
        imageUrl: trishna.image,
        imageAlt: trishna.alt,
        name: 'Butter Pepper Garlic Crab',
        description: `${trishna.tastingHighlights[0]} — ${trishna.name}, Kala Ghoda.`,
        price: '₹2,100',
        priceNumeric: 2100,
        prepTime: '25 mins · Coastal Kitchen',
        dietary: 'non-veg',
        source: { kind: 'restaurant', data: trishna },
      },
      {
        id: 'card-britannia-pulao',
        category: 'tasting',
        imageUrl: britannia.image,
        imageAlt: britannia.alt,
        name: 'Parsi Berry Pulao',
        description: `${britannia.tastingHighlights[0]} — ${britannia.name}, Ballard Estate.`,
        price: '₹950',
        priceNumeric: 950,
        prepTime: '15 mins · Heritage Café',
        dietary: 'non-veg',
        source: { kind: 'restaurant', data: britannia },
      },
      {
        id: 'card-porcini-risotto',
        category: 'kitchen',
        imageUrl: risotto.image,
        imageAlt: risotto.alt,
        name: risotto.title,
        description: risotto.summary,
        price: '₹1,100',
        priceNumeric: 1100,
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
        price: '₹920',
        priceNumeric: 920,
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
        price: '₹680',
        priceNumeric: 680,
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
        price: '₹1,250',
        priceNumeric: 1250,
        prepTime: butterChicken.time,
        dietary: 'non-veg',
        source: { kind: 'recipe', data: butterChicken },
      },
      {
        id: 'card-bamboo-dim-sum',
        category: 'global',
        imageUrl: asian.image,
        imageAlt: asian.alt,
        name: 'Bamboo Dim Sum & Chili Noodles',
        description: asian.signatureDishes[0].note,
        price: '₹1,150',
        priceNumeric: 1150,
        prepTime: '14 mins · Steamed Bamboo',
        dietary: 'non-veg',
        source: { kind: 'cuisine', data: asian },
      },
      {
        id: 'card-aegean-octopus',
        category: 'global',
        imageUrl: mediterranean.image,
        imageAlt: mediterranean.alt,
        name: 'Grilled Aegean Octopus',
        description: mediterranean.signatureDishes[0].note,
        price: '₹1,850',
        priceNumeric: 1850,
        prepTime: '20 mins · Wood-Fired',
        dietary: 'non-veg',
        source: { kind: 'cuisine', data: mediterranean },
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
                À La Carte Selection · Mumbai &amp; Classics
              </span>
              <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-primary text-balance">
                CURATED PLATES TO ORDER OR SAVOUR.
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant max-w-xl">
                Compose a personal tasting flight from our partner kitchens and test-kitchen classics, or inspect any plate for full chef notes.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-6">
              {/* Sleek Editorial Underline Tabs */}
              <div
                role="tablist"
                aria-label="Filter curated menu plates"
                className="flex flex-wrap items-center gap-6 border-b border-light-outline-variant"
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
                      className={`relative pb-2.5 font-body text-body-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'text-light-secondary font-bold'
                          : 'text-light-on-surface-variant hover:text-light-primary'
                      }`}
                    >
                      {tab.label}
                      {active && (
                        <span
                          aria-hidden="true"
                          className="absolute inset-x-0 -bottom-px h-[2px] bg-light-secondary"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Live Order Summary Action */}
              <button
                type="button"
                onClick={handleReserveSelections}
                aria-label={`Reserve table with ${totalCount} selected dishes`}
                className="inline-flex items-center gap-2.5 px-5 py-3 bg-light-primary text-light-on-primary font-body text-label-md uppercase tracking-[0.16em] hover:bg-light-secondary hover:text-light-on-secondary transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <ShoppingBag className="w-4 h-4 opacity-85" aria-hidden="true" />
                <span data-menu-cart-count="" className="tabular-nums">
                  {totalCount > 0 ? `${totalCount} Selected · ₹${subtotal.toLocaleString('en-IN')}` : 'Book Tasting Table'}
                </span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12 items-start">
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
