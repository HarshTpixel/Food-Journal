import { useMemo } from 'react';
import {
  CUISINE_GUIDES,
  EDITORIAL_INTRO_MAIN_IMAGE,
  RECIPES,
  RESTAURANTS,
  type CuisineGuide,
  type Recipe,
  type Restaurant,
} from '../data/journalData';
import { DishOrbitCarousel, type Dish } from './ui/dish-orbit-carousel';

interface DishOrbitSectionProps {
  id?: string;
  onReserve: (restaurantLabel?: string) => void;
  onOpenRestaurant: (restaurant: Restaurant) => void;
  onOpenRecipe: (recipe: Recipe) => void;
  onOpenCuisine: (cuisine: CuisineGuide) => void;
  onOpenSaved: () => void;
}

type LinkedSource =
  | { kind: 'restaurant'; item: Restaurant }
  | { kind: 'recipe'; item: Recipe }
  | { kind: 'cuisine'; item: CuisineGuide };

export function DishOrbitSection({
  id = 'dish-orbit',
  onReserve,
  onOpenRestaurant,
  onOpenRecipe,
  onOpenCuisine,
  onOpenSaved,
}: DishOrbitSectionProps) {
  const { dishes, sources } = useMemo(() => {
    const atelier = RESTAURANTS[0];
    const saffron = RESTAURANTS[1];
    const osteria = RESTAURANTS[2];
    const risotto = RECIPES[1];
    const japanese = CUISINE_GUIDES[2];

    const list: Dish[] = [
      {
        eyebrow: '#1 Seasonal Tasting · Paris',
        title: 'Brittany',
        subtitle: 'Scallop',
        label: 'Brittany Scallop',
        image: atelier.image,
        alt: atelier.alt,
        rating: Number.parseFloat(atelier.rating),
        chef: `Chef ${atelier.chef}`,
        kitchen: `${atelier.name} · ${atelier.city}`,
        description: atelier.summary,
        likes: 148,
        ingredients: [
          'Hand-Dived Scallop',
          'Saffron Emulsion',
          'Sea Fennel',
          'Smoked Butter',
          'White Burgundy',
        ],
        accent: '#E8A87C',
      },
      {
        eyebrow: '#2 Live-Fire Hearth · New Delhi',
        title: 'Tellicherry',
        subtitle: 'Lamb Rack',
        label: 'Spiced Lamb Rack',
        image: saffron.image,
        alt: saffron.alt,
        rating: Number.parseFloat(saffron.rating),
        chef: `Chef ${saffron.chef}`,
        kitchen: `${saffron.name} · ${saffron.city}`,
        description: saffron.summary,
        likes: 134,
        ingredients: [
          'Tandoor Lamb Rack',
          'Tellicherry Pepper',
          'Mint Ash',
          'Black Garlic',
          'Kokum Glaze',
        ],
        accent: '#FD916E',
      },
      {
        eyebrow: '#3 Artisan Sfoglia · Florence',
        title: 'Black Truffle',
        subtitle: 'Tagliolini',
        label: 'Truffle Tagliolini',
        image: osteria.image,
        alt: osteria.alt,
        rating: Number.parseFloat(osteria.rating),
        chef: `Chef ${osteria.chef}`,
        kitchen: `${osteria.name} · ${osteria.city}`,
        description: osteria.summary,
        likes: 162,
        ingredients: [
          'Pasture-Egg Pasta',
          'Umbrian Truffle',
          'Cultured Butter',
          'Aged Parmigiano',
          'Chianti Classico',
        ],
        accent: '#D9BC8C',
      },
      {
        eyebrow: '#4 Test Kitchen · Seasonal Plate',
        title: 'Wild Porcini',
        subtitle: 'Risotto',
        label: 'Porcini Risotto',
        image: risotto.image,
        alt: risotto.alt,
        rating: 4.8,
        chef: 'Elena Vance-Moretti',
        kitchen: `Test Kitchen · ${risotto.time}`,
        description: risotto.summary,
        likes: 119,
        ingredients: [
          'Carnaroli Rice',
          'Wild Porcini',
          'Dry White Wine',
          'Crispy Sage',
          '24-Mo Parmigiano',
        ],
        accent: '#9BB89F',
      },
      {
        eyebrow: '#5 Hinoki Counter · Kyoto',
        title: 'Edomae',
        subtitle: 'Omakase',
        label: 'Kyoto Omakase',
        image: japanese.image,
        alt: japanese.alt,
        rating: 4.9,
        chef: 'Kappo Mizuki',
        kitchen: `${japanese.editorsCity} · ${japanese.tableCount}`,
        description: japanese.signatureDishes[0].note,
        likes: 176,
        ingredients: [
          'Line-Caught Toro',
          'Red-Vinegar Shari',
          'Hinoki Counter',
          'Fresh Wasabi',
          'Artisanal Sake',
        ],
        accent: '#9FCBE8',
      },
    ];

    const linked: LinkedSource[] = [
      { kind: 'restaurant', item: atelier },
      { kind: 'restaurant', item: saffron },
      { kind: 'restaurant', item: osteria },
      { kind: 'recipe', item: risotto },
      { kind: 'cuisine', item: japanese },
    ];

    return { dishes: list, sources: linked };
  }, []);

  const handleOpenSource = (_dish: Dish, index: number) => {
    const target = sources[index];
    if (!target) return;
    if (target.kind === 'restaurant') {
      onOpenRestaurant(target.item);
    } else if (target.kind === 'recipe') {
      onOpenRecipe(target.item);
    } else {
      onOpenCuisine(target.item);
    }
  };

  const handleReserveSource = (dish: Dish, index: number) => {
    const target = sources[index];
    if (target?.kind === 'restaurant') {
      onReserve(`${target.item.name} — ${dish.title} ${dish.subtitle}`);
      return;
    }
    onReserve(`${dish.kitchen ?? 'Featured Table'} — ${dish.title} ${dish.subtitle}`);
  };

  const jumpToDirectory = () => {
    document.getElementById('restaurants')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id={id}
      aria-label="Signature Dish Orbit Showcase"
      className="border-b border-light-outline-variant bg-light-surface"
    >
      <DishOrbitCarousel
        dishes={dishes}
        backdrop={EDITORIAL_INTRO_MAIN_IMAGE}
        height="calc(100svh - 76px)"
        stickyTop="76px"
        loop={false}
        playLabel="Explore Dish"
        orderLabel="Reserve Table"
        onPlay={handleOpenSource}
        onOrder={handleReserveSource}
        onSearchClick={jumpToDirectory}
        onMenuClick={onOpenSaved}
      />
    </section>
  );
}
