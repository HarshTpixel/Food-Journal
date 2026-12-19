import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Check, ShoppingBag, Trash2, X } from 'lucide-react';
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
  const [trayItems, setTrayItems] = useState<ConveyorDish[]>([]);
  const [trayOpen, setTrayOpen] = useState(false);
  const [addedFlash, setAddedFlash] = useState(false);
  const flashTimer = useRef<number | null>(null);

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

  useEffect(() => {
    return () => {
      if (flashTimer.current) {
        window.clearTimeout(flashTimer.current);
      }
    };
  }, []);

  const handleAddDish = (dish: ConveyorDish) => {
    setTrayItems((prev) => [...prev, dish]);
    setAddedFlash(true);
    if (flashTimer.current) {
      window.clearTimeout(flashTimer.current);
    }
    flashTimer.current = window.setTimeout(() => setAddedFlash(false), 1800);
    onNotify?.(`Added "${dish.name}" to your tasting tray.`);
  };

  const handleRemoveAt = (index: number) => {
    setTrayItems((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleReserveTasting = () => {
    setTrayOpen(false);
    const label =
      trayItems.length > 0
        ? `Tasting Selection (${trayItems.map((d) => d.name).slice(0, 2).join(', ')}${
            trayItems.length > 2 ? ` +${trayItems.length - 2}` : ''
          })`
        : undefined;
    onReserve(label);
  };

  const totalEstimate = useMemo(() => {
    return trayItems.reduce((sum, item) => {
      const numeric = Number.parseInt(item.price.replace(/[^\d]/g, ''), 10);
      return sum + (Number.isFinite(numeric) ? numeric : 0);
    }, 0);
  }, [trayItems]);

  return (
    <div
      id={id}
      className="relative bg-light-surface border-b border-light-outline-variant"
    >
      {/* Interactive Tasting Tray Counter */}
      <div className="max-w-[1360px] mx-auto px-gutter-md md:px-page-margin relative">
        <div className="flex items-center justify-end pt-6 sm:pt-8 relative z-20">
          <div className="relative">
            <button
              type="button"
              onClick={() => setTrayOpen((prev) => !prev)}
              aria-expanded={trayOpen}
              aria-label={`Tasting tray (${trayItems.length} plates)`}
              className="inline-flex items-center gap-2 rounded-full border border-light-outline-variant bg-light-surface-container-lowest px-4 py-2 text-light-primary shadow-sm hover:border-light-secondary transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4 text-light-secondary" aria-hidden="true" />
              <span className="font-label text-label-sm uppercase tracking-wider">
                Tasting Tray
              </span>
              <span
                data-order-total=""
                className="inline-flex items-center justify-center min-w-[1.5rem] h-6 px-1.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm tabular-nums"
              >
                {trayItems.length}
              </span>
              {addedFlash && (
                <span className="inline-flex items-center gap-1 text-light-secondary font-label text-label-sm uppercase tracking-wider">
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  Added
                </span>
              )}
            </button>

            {trayOpen && (
              <div className="absolute right-0 mt-2 w-80 max-w-[calc(100vw-2rem)] rounded-sm border border-light-outline-variant bg-light-surface-container-lowest p-gutter-md shadow-xl z-30">
                <div className="flex items-center justify-between pb-gutter-sm border-b border-light-outline-variant">
                  <span className="font-label text-label-sm uppercase tracking-widest text-light-secondary">
                    Your Curated Tasting ({trayItems.length})
                  </span>
                  <button
                    type="button"
                    onClick={() => setTrayOpen(false)}
                    aria-label="Close tasting tray"
                    className="p-1 text-light-on-surface-variant hover:text-light-primary cursor-pointer"
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>

                {trayItems.length === 0 ? (
                  <p className="py-gutter-md font-body text-body-sm text-light-on-surface-variant">
                    Select any rotating porcelain plate from the belt and click “Add to tasting tray” to compose your evening flight.
                  </p>
                ) : (
                  <>
                    <ul className="max-h-56 overflow-y-auto divide-y divide-light-outline-variant my-gutter-xs">
                      {trayItems.map((dish, idx) => (
                        <li
                          key={`${dish.id}-${idx}`}
                          className="py-2 flex items-center justify-between gap-2"
                        >
                          <div className="min-w-0">
                            <p className="font-body text-body-sm font-medium text-light-primary truncate">
                              {dish.name}
                            </p>
                            <p className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                              {dish.price}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleRemoveAt(idx)}
                            aria-label={`Remove ${dish.name}`}
                            className="p-1 text-light-on-surface-variant hover:text-light-secondary cursor-pointer shrink-0"
                          >
                            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </li>
                      ))}
                    </ul>

                    <div className="pt-gutter-sm border-t border-light-outline-variant flex flex-col gap-gutter-sm">
                      <div className="flex items-center justify-between">
                        <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                          Flight Estimate
                        </span>
                        <span className="font-headline text-title-md text-light-primary tabular-nums">
                          €{totalEstimate}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={handleReserveTasting}
                        className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-light-primary text-light-on-primary rounded-sm font-body text-label-md uppercase tracking-widest hover:bg-light-secondary transition-colors cursor-pointer"
                      >
                        <span>Reserve Table</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      <SushiConveyorMenu
        items={dishes}
        eyebrow="Interactive Tasting Belt · Issue 14"
        heading="Savour the Revolving Counter"
        caption="Drag or flick the belt to browse signature plates from our featured dining rooms, global cuisine dossiers, and test kitchen recipes."
        legend={TIER_LEGEND}
        autoplay
        speed={30}
        onAdd={handleAddDish}
        className="-mt-6"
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
