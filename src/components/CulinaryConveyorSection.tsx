import { useMemo } from 'react';
import { ArrowRight } from 'lucide-react';
import { CUISINE_GUIDES, RECIPES, RESTAURANTS } from '../data/journalData';
import { SushiConveyorMenu, type ConveyorDish } from './ui/sushi-conveyor-menu';

interface CulinaryConveyorSectionProps {
  id?: string;
  onReserve: (restaurantLabel?: string) => void;
  onNotify?: (message: string) => void;
}

const TIER_LEGEND: { [tier: number]: string } = {
  1: '€18',
  2: '€24',
  3: '€28',
  4: '€38',
  5: '€44',
};

export function CulinaryConveyorSection({
  id = 'tasting-belt',
  onReserve,
  onNotify,
}: CulinaryConveyorSectionProps) {
  const dishes = useMemo<ConveyorDish[]>(() => {
    const french = RESTAURANTS[0];
    const indian = RESTAURANTS[1];
    const italian = RESTAURANTS[2];
    const japanese = CUISINE_GUIDES[2];
    const asian = CUISINE_GUIDES[3];
    const mediterranean = CUISINE_GUIDES[4];
    const risotto = RECIPES[1];
    const lavaCake = RECIPES[2];

    return [
      {
        id: 'journal-omakase-nigiri',
        name: 'Edomae Omakase Nigiri',
        description: `${japanese.signatureDishes[0].note} Featured in our ${japanese.name} guide (${japanese.editorsPick}, ${japanese.editorsCity}).`,
        price: '€44',
        tier: 5,
        image: japanese.image,
        details: [japanese.editorsCity, japanese.editorsPick, 'Hinoki Counter'],
      },
      {
        id: 'journal-brittany-scallop',
        name: 'Seared Brittany Scallop',
        description: `${french.tastingHighlights[0]} — from Chef ${french.chef}'s seasonal tasting menu at ${french.name}.`,
        price: '€38',
        tier: 4,
        image: french.image,
        details: [french.city, `Chef ${french.chef}`, french.category],
      },
      {
        id: 'journal-tandoor-lamb',
        name: 'Tellicherry Spiced Lamb Rack',
        description: `${indian.tastingHighlights[1]} — roasted over live embers at ${indian.name}.`,
        price: '€38',
        tier: 4,
        image: indian.image,
        details: [indian.city, `Chef ${indian.chef}`, indian.category],
      },
      {
        id: 'journal-truffle-tagliolini',
        name: 'Black Truffle Tagliolini',
        description: `${italian.tastingHighlights[0]} — prepared daily in ${italian.neighborhood} at ${italian.name}.`,
        price: '€28',
        tier: 3,
        image: italian.image,
        details: [italian.city, `Chef ${italian.chef}`, 'Hand-Cut Pasta'],
      },
      {
        id: 'journal-bamboo-dim-sum',
        name: 'Bamboo Dim Sum & Chili Noodles',
        description: `${asian.signatureDishes[0].note} Curated from our ${asian.name} culinary dossier.`,
        price: '€24',
        tier: 2,
        image: asian.image,
        details: [asian.editorsCity, asian.editorsPick, 'Steamed Bamboo'],
      },
      {
        id: 'journal-aegean-octopus',
        name: 'Charred Aegean Octopus',
        description: `${mediterranean.signatureDishes[0].note} Spotlighted in our ${mediterranean.name} coastline trail.`,
        price: '€28',
        tier: 3,
        image: mediterranean.image,
        details: ['Cyclades Coast', mediterranean.editorsPick, 'Wood-Fired'],
      },
      {
        id: 'journal-mushroom-risotto',
        name: 'Porcini Mushroom Risotto',
        description: `${risotto.summary} From our Test Kitchen — finished tableside with cold butter and aged Parmigiano.`,
        price: '€24',
        tier: 2,
        image: risotto.image,
        details: ['Test Kitchen', risotto.time, risotto.difficulty],
      },
      {
        id: 'journal-chocolate-fondant',
        name: 'Molten Dark Chocolate Fondant',
        description: `${lavaCake.summary} Tested for home and pastry kitchens alike in Issue 14.`,
        price: '€18',
        tier: 1,
        image: lavaCake.image,
        details: ['Test Kitchen', lavaCake.time, 'Dessert Plate'],
      },
    ];
  }, []);

  const handleAddDish = (dish: ConveyorDish) => {
    onNotify?.(`Added "${dish.name}" to your tasting tray.`);
  };

  const handleReserveTasting = () => {
    onReserve();
  };

  return (
    <div
      id={id}
      className="relative bg-light-surface border-b border-light-outline-variant"
    >
      <SushiConveyorMenu
        items={dishes}
        eyebrow="Interactive Tasting Belt · Issue 14"
        heading="Savour the Revolving Counter"
        caption="Drag or flick the belt to browse signature plates from our featured dining rooms, global cuisine dossiers, and test kitchen recipes."
        legend={TIER_LEGEND}
        autoplay
        speed={30}
        onAdd={handleAddDish}
        action={
          <button
            type="button"
            onClick={handleReserveTasting}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-sm bg-light-primary text-light-on-primary border border-light-primary font-body text-label-md uppercase tracking-widest hover:bg-light-secondary hover:border-light-secondary transition-colors duration-200 cursor-pointer group"
          >
            <span>Reserve Tasting Table</span>
            <ArrowRight
              className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </button>
        }
      />
    </div>
  );
}
