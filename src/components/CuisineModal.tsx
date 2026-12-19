import { useEffect } from 'react';
import { X, ArrowRight } from 'lucide-react';
import type { CuisineGuide, ExperienceMood } from '../data/journalData';
import { EditorialImage } from './EditorialImage';

interface CuisineModalProps {
  cuisine: CuisineGuide | null;
  experience: ExperienceMood | null;
  onClose: () => void;
  onOpenReservation: () => void;
}

export function CuisineModal({
  cuisine,
  experience,
  onClose,
  onOpenReservation,
}: CuisineModalProps) {
  const isOpen = Boolean(cuisine || experience);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const title = cuisine ? cuisine.name : experience!.title;
  const kicker = cuisine ? cuisine.tableCount : experience!.kicker;
  const description = cuisine ? cuisine.description : experience!.description;
  const image = cuisine ? cuisine.image : experience!.image;
  const alt = cuisine ? cuisine.alt : experience!.alt;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="guide-modal-title"
      className="fixed inset-0 z-50 bg-light-primary/75 backdrop-blur-[2px] flex items-center justify-center p-gutter-md"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative bg-light-surface border border-light-outline-variant rounded-sm max-w-2xl w-full max-h-[92vh] flex flex-col overflow-hidden">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close guide"
          className="absolute top-4 right-4 z-20 inline-flex items-center justify-center w-10 h-10 rounded-sm bg-light-surface/90 text-light-primary border border-light-outline-variant hover:bg-light-primary hover:text-light-on-primary transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>

        {/* Scrollable Content (Image + Details) */}
        <div className="overflow-y-auto flex-1">
          <div className="relative aspect-[16/9] bg-light-primary overflow-hidden">
            <EditorialImage
              src={image}
              alt={alt}
              fallbackTitle={title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-light-primary via-light-primary/45 to-transparent" />
            <div className="absolute bottom-0 inset-x-0 p-gutter-lg md:p-gutter-xl flex flex-col gap-1">
              <span className="font-label text-label-sm uppercase tracking-widest text-light-secondary-container">
                {kicker}
              </span>
              <h2
                id="guide-modal-title"
                className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-primary"
              >
                {title}
              </h2>
            </div>
          </div>

          <div className="p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-lg">
          <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed">
            {description}
          </p>

          {cuisine && (
            <>
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm uppercase tracking-widest text-light-secondary">
                  Key Regions
                </span>
                <p className="font-body text-body-sm text-light-primary">
                  {cuisine.regions.join(' · ')}
                </p>
              </div>

              <div className="flex flex-col gap-gutter-sm">
                <span className="font-label text-label-sm uppercase tracking-widest text-light-secondary">
                  Signature Dishes
                </span>
                <ul className="divide-y divide-light-outline-variant border-y border-light-outline-variant">
                  {cuisine.signatureDishes.map((dish) => (
                    <li key={dish.name} className="py-3 flex flex-col gap-0.5">
                      <div className="flex items-baseline justify-between gap-gutter-md">
                        <span className="font-headline text-headline-sm text-light-primary">
                          {dish.name}
                        </span>
                        <span className="font-label text-label-sm text-light-secondary shrink-0">
                          {dish.origin}
                        </span>
                      </div>
                      <p className="font-body text-body-sm text-light-on-surface-variant">
                        {dish.note}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-light-surface-container-low border border-light-outline-variant rounded-sm p-gutter-md flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
                <div>
                  <span className="font-label text-label-sm uppercase tracking-widest text-light-secondary">
                    Editor's Pick
                  </span>
                  <p className="font-headline text-headline-sm text-light-primary">
                    {cuisine.editorsPick}{' '}
                    <span className="font-label text-label-sm text-light-on-surface-variant">
                      · {cuisine.editorsCity}
                    </span>
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenReservation();
                  }}
                  className="inline-flex items-center gap-1.5 px-gutter-lg py-2.5 bg-light-primary text-light-on-primary rounded-sm font-body text-label-lg uppercase tracking-widest hover:bg-light-secondary transition-colors cursor-pointer shrink-0"
                >
                  <span>Reserve</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </>
          )}

          {experience && (
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-label text-label-sm uppercase tracking-widest text-light-secondary">
                Curated Addresses
              </span>
              <ul className="divide-y divide-light-outline-variant border-y border-light-outline-variant">
                {experience.curatedSpots.map((spot) => (
                  <li key={spot.name} className="py-3 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                    <div>
                      <span className="font-headline text-headline-sm text-light-primary">
                        {spot.name}
                      </span>
                      <p className="font-body text-body-sm text-light-on-surface-variant">
                        {spot.vibe}
                      </p>
                    </div>
                    <span className="font-label text-label-sm text-light-secondary shrink-0">
                      {spot.city}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
          </div>
        </div>
      </div>
    </div>
  );
}
