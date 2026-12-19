import { useEffect } from 'react';
import { X, Star, MapPin, Clock } from 'lucide-react';
import type { Restaurant } from '../data/journalData';
import { EditorialImage } from './EditorialImage';

interface RestaurantModalProps {
  restaurant: Restaurant | null;
  onClose: () => void;
  onReserve: (restaurantLabel: string) => void;
}

export function RestaurantModal({
  restaurant,
  onClose,
  onReserve,
}: RestaurantModalProps) {
  useEffect(() => {
    if (!restaurant) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [restaurant, onClose]);

  if (!restaurant) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="restaurant-modal-title"
      className="fixed inset-0 z-50 bg-light-primary/75 backdrop-blur-[2px] flex items-center justify-center p-gutter-md"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative bg-light-surface border border-light-outline-variant rounded-sm max-w-2xl w-full max-h-[92vh] flex flex-col overflow-hidden">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close restaurant details"
          className="absolute top-4 right-4 z-20 inline-flex items-center justify-center w-10 h-10 rounded-sm bg-light-surface/90 text-light-primary border border-light-outline-variant hover:bg-light-primary hover:text-light-on-primary transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>

        {/* Scrollable Content (Image + Details) */}
        <div className="overflow-y-auto flex-1">
          {/* Image Header */}
          <div className="relative aspect-[16/9] bg-light-primary overflow-hidden">
            <EditorialImage
              src={restaurant.image}
              alt={restaurant.alt}
              fallbackTitle={restaurant.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-light-primary via-light-primary/40 to-transparent" />
            <div className="absolute bottom-0 inset-x-0 p-gutter-lg md:p-gutter-xl flex flex-col gap-1">
              <span className="font-label text-label-sm uppercase tracking-widest text-light-secondary-container">
                {restaurant.category} · {restaurant.cuisine}
              </span>
              <h2
                id="restaurant-modal-title"
                className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-primary"
              >
                {restaurant.name}
              </h2>
            </div>
          </div>

          {/* Details Body */}
          <div className="p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-lg">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md pb-gutter-md border-b border-light-outline-variant font-label text-label-sm text-light-on-surface-variant">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-light-secondary shrink-0" aria-hidden="true" />
              <span>
                {restaurant.neighborhood}, {restaurant.city.split(',')[0]}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-light-secondary shrink-0" aria-hidden="true" />
              <span className="tabular-nums">{restaurant.hours}</span>
            </div>
            <div className="flex items-center gap-2 sm:justify-end">
              <Star className="w-4 h-4 text-light-secondary fill-current shrink-0" aria-hidden="true" />
              <span className="text-light-primary tabular-nums">
                {restaurant.rating} · {restaurant.priceAvg}
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm uppercase tracking-widest text-light-secondary">
              Editor's Review
            </span>
            <p className="font-body text-body-md text-light-on-surface leading-relaxed">
              {restaurant.editorialNote}
            </p>
            <p className="font-label text-label-sm text-light-on-surface-variant pt-1">
              Chef: <span className="text-light-primary">{restaurant.chef}</span> · Dress Code: {restaurant.dressCode}
            </p>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            <span className="font-label text-label-sm uppercase tracking-widest text-light-secondary">
              Tasting Menu Highlights
            </span>
            <ul className="divide-y divide-light-outline-variant border-y border-light-outline-variant">
              {restaurant.tastingHighlights.map((dish, idx) => (
                <li
                  key={idx}
                  className="py-2.5 flex items-baseline gap-gutter-md font-body text-body-sm text-light-on-surface"
                >
                  <span className="font-label text-label-sm text-light-secondary tabular-nums">
                    0{idx + 1}
                  </span>
                  <span>{dish}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-light-surface-container-low border border-light-outline-variant rounded-sm p-gutter-md">
            <span className="font-label text-label-sm uppercase tracking-widest text-light-secondary block mb-1">
              Cellar &amp; Pairings
            </span>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              {restaurant.pairingNote}
            </p>
          </div>

          <div className="flex items-center justify-end gap-gutter-md pt-gutter-xs">
            <button
              type="button"
              onClick={onClose}
              className="px-gutter-lg py-3 rounded-sm border border-light-outline-variant font-body text-label-lg uppercase tracking-widest text-light-primary hover:bg-light-surface-container-high transition-colors cursor-pointer"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => {
                const label = `${restaurant.name} — ${restaurant.city.split(',')[0]}`;
                onClose();
                onReserve(label);
              }}
              className="px-gutter-xl py-3 rounded-sm bg-light-primary text-light-on-primary font-body text-label-lg uppercase tracking-widest hover:bg-light-secondary transition-colors cursor-pointer"
            >
              Reserve a Table
            </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
