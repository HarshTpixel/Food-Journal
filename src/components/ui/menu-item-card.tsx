import * as React from 'react';
import { Clock, Minus, Plus, Utensils } from 'lucide-react';

export interface MenuItemCardProps {
  /** Image URL for the dish or beverage. */
  imageUrl: string;
  /** Descriptive alt text for accessibility. */
  imageAlt?: string;
  /** Dish or beverage title. */
  name: string;
  /** Formatted selling price (e.g. "€32"). */
  price: string;
  /** Optional crossed-out regular price (e.g. "€40"). */
  originalPrice?: string;
  /** Optional savings or edition callout (e.g. "SAVE €8"). */
  discount?: string;
  /** Estimated prep or service time (e.g. "25 mins"). */
  prepTime?: string;
  /** Short editorial tasting note or kitchen origin. */
  description?: string;
  /** Subtle dietary indicator ("veg" | "non-veg"). */
  dietary?: 'veg' | 'non-veg';
  /** Controlled quantity in selection tray; 0 renders the ADD button. */
  quantity?: number;
  /** Called when ADD or + is pressed. */
  onAddClick?: () => void;
  /** Called when - is pressed while quantity > 0. */
  onDecrementClick?: () => void;
  /** Optional callback when clicking the card media/title to inspect dish story. */
  onInspectClick?: () => void;
  className?: string;
}

export const MenuItemCard: React.FC<MenuItemCardProps> = ({
  imageUrl,
  imageAlt,
  name,
  price,
  originalPrice,
  discount,
  prepTime,
  description,
  dietary,
  quantity = 0,
  onAddClick,
  onDecrementClick,
  onInspectClick,
  className = '',
}) => {
  const [imgError, setImgError] = React.useState(false);

  return (
    <article
      className={`group relative flex flex-col bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-light-secondary hover:shadow-md ${className}`}
    >
      {/* Food Media Container with Overlapping Interactive ADD Control */}
      <div className="relative">
        <div
          onClick={onInspectClick}
          className={`relative aspect-[4/3] w-full overflow-hidden bg-light-surface-container-high ${
            onInspectClick ? 'cursor-pointer' : ''
          }`}
        >
          {!imgError ? (
            <img
              src={imageUrl}
              alt={imageAlt ?? name}
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover transition-transform duration-500 ease-image-zoom group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center gap-2 p-4 text-center bg-gradient-to-br from-light-surface-container-low via-light-surface-variant to-light-surface-container">
              <Utensils className="w-5 h-5 text-light-secondary" aria-hidden="true" />
              <span className="font-headline text-title-md text-light-primary leading-tight">
                {name}
              </span>
            </div>
          )}
          <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/35 to-transparent pointer-events-none" />
        </div>

        {/* Crisp Discount / Edition Tag (Single tag max, un-cluttered) */}
        {discount && (
          <div className="absolute top-3 left-3 px-2.5 py-1 rounded-sm bg-light-primary/90 text-light-on-primary font-label text-label-sm uppercase tracking-wider shadow-xs">
            {discount}
          </div>
        )}

        {/* Dietary Stamp */}
        {dietary && (
          <span
            aria-label={dietary === 'veg' ? 'Vegetarian dish' : 'Chef protein selection'}
            className="absolute top-3 right-3 w-5 h-5 rounded-xs bg-light-surface-container-lowest/95 border border-light-outline-variant flex items-center justify-center shadow-xs"
          >
            <span
              className={`w-2.5 h-2.5 rounded-full ${
                dietary === 'veg' ? 'bg-emerald-700' : 'bg-light-secondary'
              }`}
            />
          </span>
        )}

        {/* Floating ADD / Quantity Stepper anchored to bottom-right of image */}
        <div className="absolute -bottom-4 right-3 z-10">
          {quantity <= 0 ? (
            <button
              type="button"
              onClick={onAddClick}
              aria-label={`Add ${name}`}
              className="inline-flex items-center justify-center gap-1.5 min-w-[88px] h-9 px-4 rounded-sm bg-light-surface-container-lowest text-light-secondary border border-light-secondary font-body text-label-md font-bold uppercase tracking-widest shadow-sm hover:bg-light-secondary hover:text-light-on-secondary transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary"
            >
              <span>ADD</span>
              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          ) : (
            <div
              role="group"
              aria-label={`${name} quantity controls`}
              className="inline-flex items-center h-9 rounded-sm bg-light-secondary text-light-on-secondary border border-light-secondary shadow-sm overflow-hidden"
            >
              <button
                type="button"
                onClick={onDecrementClick}
                aria-label={`Decrease ${name} quantity`}
                className="inline-flex items-center justify-center w-8 h-full hover:bg-black/15 transition-colors cursor-pointer"
              >
                <Minus className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              <span
                data-item-qty=""
                className="px-2.5 font-label text-label-md font-bold tabular-nums select-none"
              >
                {quantity}
              </span>
              <button
                type="button"
                onClick={onAddClick}
                aria-label={`Increase ${name} quantity`}
                className="inline-flex items-center justify-center w-8 h-full hover:bg-black/15 transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Card Body: Metadata -> Title -> Description -> Pricing */}
      <div className="pt-6 px-4 pb-4 flex flex-col flex-1 justify-between gap-3">
        <div className="flex flex-col gap-1.5">
          {prepTime && (
            <div className="inline-flex items-center gap-1.5 text-light-on-surface-variant font-label text-label-sm">
              <Clock className="w-3.5 h-3.5 text-light-secondary shrink-0" aria-hidden="true" />
              <span className="tabular-nums">{prepTime}</span>
            </div>
          )}

          <h3
            onClick={onInspectClick}
            className={`font-headline text-headline-sm text-light-primary leading-snug ${
              onInspectClick ? 'cursor-pointer hover:text-light-secondary transition-colors' : ''
            }`}
          >
            {name}
          </h3>

          {description && (
            <p className="font-body text-body-sm text-light-on-surface-variant line-clamp-2">
              {description}
            </p>
          )}
        </div>

        <div className="pt-3 border-t border-light-outline-variant flex items-baseline justify-between gap-2">
          <div className="flex items-baseline gap-2">
            <span className="font-headline text-title-lg font-bold text-light-primary tabular-nums">
              {price}
            </span>
            {originalPrice && (
              <span className="font-body text-body-sm text-light-on-surface-variant line-through tabular-nums">
                {originalPrice}
              </span>
            )}
          </div>

          {onInspectClick && (
            <button
              type="button"
              onClick={onInspectClick}
              className="font-label text-label-sm uppercase tracking-wider text-light-secondary hover:text-light-primary transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Details
            </button>
          )}
        </div>
      </div>
    </article>
  );
};

export default MenuItemCard;
