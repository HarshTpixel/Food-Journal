import { useMemo } from 'react';
import { ArrowRight } from 'lucide-react';
import { RECIPES, RESTAURANTS } from '../data/journalData';
import { SushiConveyorMenu, type ConveyorDish } from './ui/sushi-conveyor-menu';

interface CulinaryConveyorSectionProps {
  id?: string;
  onReserve: (restaurantLabel?: string) => void;
  onNotify?: (message: string) => void;
}

const TIER_LEGEND: { [tier: number]: string } = {
  1: '₹650',
  2: '₹950',
  3: '₹1,400',
  4: '₹2,100',
  5: '₹3,200',
};

export function CulinaryConveyorSection({
  id = 'tasting-belt',
  onReserve,
  onNotify,
}: CulinaryConveyorSectionProps) {
  const dishes = useMemo<ConveyorDish[]>(() => {
    const masque = RESTAURANTS[0];
    const canteen = RESTAURANTS[1];
    const table = RESTAURANTS[2];
    const wasabi = RESTAURANTS[3];
    const trishna = RESTAURANTS[4];
    const britannia = RESTAURANTS[5];
    const risotto = RECIPES[1];
    const lavaCake = RECIPES[2];

    return [
      {
        id: 'journal-wasabi-black-cod',
        name: 'Black Cod Miso & Toro Nigiri',
        description: `${wasabi.tastingHighlights[0]} — from ${wasabi.name} at The Taj Mahal Palace, Colaba.`,
        price: '₹3,200',
        tier: 5,
        image: wasabi.image,
        details: [wasabi.neighborhood, wasabi.name, 'Japanese Omakase'],
      },
      {
        id: 'journal-masque-tasting',
        name: 'Coastal Shellfish & Kokum Jus',
        description: `${masque.tastingHighlights[1]} — from Chef ${masque.chef}'s tasting menu at ${masque.name}.`,
        price: '₹2,100',
        tier: 4,
        image: masque.image,
        details: [masque.neighborhood, `Chef ${masque.chef}`, 'Tasting Course'],
      },
      {
        id: 'journal-trishna-crab',
        name: 'Butter Pepper Garlic Crab',
        description: `${trishna.tastingHighlights[0]} — served with lacy neer dosa at ${trishna.name}.`,
        price: '₹2,100',
        tier: 4,
        image: trishna.image,
        details: [trishna.neighborhood, trishna.name, 'Coastal Classic'],
      },
      {
        id: 'journal-canteen-plates',
        name: 'Regional Small Plates & Bar',
        description: `${canteen.tastingHighlights[0]} — led by Chef ${canteen.chef} at ${canteen.name}.`,
        price: '₹1,400',
        tier: 3,
        image: canteen.image,
        details: ['Lower Parel', canteen.name, 'Sharing Plates'],
      },
      {
        id: 'journal-table-zucchini',
        name: 'Signature Zucchini Spaghetti',
        description: `${table.tastingHighlights[0]} — farm-sourced produce served at ${table.name}, ${table.neighborhood}.`,
        price: '₹1,400',
        tier: 3,
        image: table.image,
        details: [table.neighborhood, table.name, 'Farm-to-Table'],
      },
      {
        id: 'journal-britannia-pulao',
        name: 'Parsi Berry Pulao',
        description: `${britannia.tastingHighlights[0]} — iconic since 1923 at ${britannia.name}.`,
        price: '₹950',
        tier: 2,
        image: britannia.image,
        details: ['Ballard Estate', britannia.name, 'Heritage Café'],
      },
      {
        id: 'journal-mushroom-risotto',
        name: 'Porcini Mushroom Risotto',
        description: `${risotto.summary} From our Test Kitchen — finished tableside with cold butter and aged Parmigiano.`,
        price: '₹950',
        tier: 2,
        image: risotto.image,
        details: ['Test Kitchen', risotto.time, risotto.difficulty],
      },
      {
        id: 'journal-chocolate-fondant',
        name: 'Molten Dark Chocolate Fondant',
        description: `${lavaCake.summary} Tested in our kitchen for home and pastry cooks alike.`,
        price: '₹650',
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
        eyebrow="Interactive Tasting Belt · Signature Plates"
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
