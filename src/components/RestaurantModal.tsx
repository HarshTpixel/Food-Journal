import { useEffect, useState, type FormEvent } from 'react';
import { X, Star, MapPin, Clock, Plus, Check, Trash2, ExternalLink } from 'lucide-react';
import type { Restaurant } from '../data/journalData';
import { RESTAURANT_OFFICIAL_SITES } from '../data/externalLinks';
import { getAverageUserRating, type UserReview } from '../lib/diningStore';
import { EditorialImage } from './EditorialImage';

interface RestaurantModalProps {
  restaurant: Restaurant | null;
  onClose: () => void;
  onReserve: (restaurantLabel: string) => void;
  inItinerary: boolean;
  onToggleItinerary: (restaurant: Restaurant) => void;
  userReviews: UserReview[];
  onAddReview: (restaurantId: string, rating: number, author: string, comment: string) => void;
  onDeleteReview: (restaurantId: string, reviewId: string) => void;
}

export function RestaurantModal({
  restaurant,
  onClose,
  onReserve,
  inItinerary,
  onToggleItinerary,
  userReviews,
  onAddReview,
  onDeleteReview,
}: RestaurantModalProps) {
  const [rating, setRating] = useState(5);
  const [author, setAuthor] = useState('');
  const [comment, setComment] = useState('');
  const [formError, setFormError] = useState<string | null>(null);

  const restaurantId = restaurant?.id ?? null;

  useEffect(() => {
    if (!restaurantId) return;
    setRating(5);
    setAuthor('');
    setComment('');
    setFormError(null);
  }, [restaurantId]);

  useEffect(() => {
    if (!restaurantId) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [restaurantId, onClose]);

  if (!restaurant) return null;

  const avgUserRating = getAverageUserRating(userReviews);

  const handleReviewSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!comment.trim()) {
      setFormError('Please add a brief note about your meal or favorite dish.');
      return;
    }
    setFormError(null);
    onAddReview(restaurant.id, rating, author.trim() || 'Reader Diner', comment.trim());
    setRating(5);
    setAuthor('');
    setComment('');
  };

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

            {/* Action Buttons & Official Outbound Link */}
            <div className="flex flex-wrap items-center justify-between gap-gutter-sm pt-gutter-xs pb-gutter-md border-b border-light-outline-variant">
              <div>
                {RESTAURANT_OFFICIAL_SITES[restaurant.id] && (
                  <a
                    href={RESTAURANT_OFFICIAL_SITES[restaurant.id].url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-label text-label-sm uppercase tracking-wider text-light-secondary border-b border-light-secondary/45 pb-0.5 hover:text-light-primary hover:border-light-primary transition-colors"
                  >
                    <span>{RESTAURANT_OFFICIAL_SITES[restaurant.id].label}</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span className="sr-only"> (opens external website)</span>
                  </a>
                )}
              </div>
              <div className="flex flex-wrap items-center justify-end gap-gutter-sm">
              <button
                type="button"
                onClick={() => onToggleItinerary(restaurant)}
                className={`inline-flex items-center gap-1.5 px-gutter-lg py-3 rounded-sm border font-body text-label-lg uppercase tracking-widest transition-colors cursor-pointer ${
                  inItinerary
                    ? 'border-light-secondary bg-light-secondary/10 text-light-secondary font-bold hover:bg-light-secondary/20'
                    : 'border-light-outline-variant text-light-primary hover:border-light-secondary hover:text-light-secondary'
                }`}
              >
                {inItinerary ? (
                  <>
                    <Check className="w-4 h-4" aria-hidden="true" />
                    <span>In Itinerary</span>
                  </>
                ) : (
                  <>
                    <Plus className="w-4 h-4" aria-hidden="true" />
                    <span>Add to Itinerary</span>
                  </>
                )}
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

            {/* Browser-Saved Reader Reviews & Ratings */}
            <div className="flex flex-col gap-gutter-md">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="font-label text-label-sm uppercase tracking-widest text-light-secondary">
                  Your Reader Notes
                </span>
                {avgUserRating !== null && (
                  <span className="inline-flex items-center gap-1 font-label text-label-sm text-light-primary tabular-nums">
                    <Star className="w-3.5 h-3.5 text-light-secondary fill-current" aria-hidden="true" />
                    {avgUserRating.toFixed(1)} avg · {userReviews.length}{' '}
                    {userReviews.length === 1 ? 'note' : 'notes'} saved
                  </span>
                )}
              </div>

              <form
                onSubmit={handleReviewSubmit}
                className="bg-light-surface-container-low border border-light-outline-variant rounded-sm p-gutter-md flex flex-col gap-gutter-sm"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <span className="font-label text-label-sm uppercase tracking-wider text-light-on-surface-variant">
                    Rate this table
                  </span>
                  <div className="flex items-center gap-1" role="radiogroup" aria-label="Star rating">
                    {[1, 2, 3, 4, 5].map((value) => {
                      const active = value <= rating;
                      return (
                        <button
                          key={value}
                          type="button"
                          role="radio"
                          aria-checked={rating === value}
                          aria-label={`${value} ${value === 1 ? 'star' : 'stars'}`}
                          onClick={() => setRating(value)}
                          className="p-1 text-light-secondary hover:scale-110 transition-transform cursor-pointer"
                        >
                          <Star
                            className={`w-5 h-5 ${active ? 'fill-current' : 'opacity-30'}`}
                            aria-hidden="true"
                          />
                        </button>
                      );
                    })}
                    <span className="ml-1.5 font-label text-label-sm text-light-primary tabular-nums">
                      {rating}/5
                    </span>
                  </div>
                </div>

                <input
                  type="text"
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  placeholder="Your name (optional)"
                  className="w-full px-3 py-2 bg-light-surface border border-light-outline-variant rounded-sm font-body text-body-sm text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-secondary focus:outline-none"
                />

                <textarea
                  value={comment}
                  onChange={(e) => {
                    setComment(e.target.value);
                    if (formError) setFormError(null);
                  }}
                  rows={2}
                  placeholder="Note a standout dish, seating tip, or memory from your visit..."
                  className="w-full px-3 py-2 bg-light-surface border border-light-outline-variant rounded-sm font-body text-body-sm text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-secondary focus:outline-none resize-none"
                />

                {formError && (
                  <p role="alert" className="font-body text-body-sm text-light-error">
                    {formError}
                  </p>
                )}

                <div className="flex items-center justify-between gap-2 pt-1">
                  <span className="font-label text-[11px] text-light-on-surface-variant">
                    Saved in this browser
                  </span>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-sm bg-light-primary text-light-on-primary font-label text-label-sm uppercase tracking-widest hover:bg-light-secondary transition-colors cursor-pointer"
                  >
                    Save Review
                  </button>
                </div>
              </form>

              {userReviews.length > 0 && (
                <ul className="divide-y divide-light-outline-variant border-y border-light-outline-variant">
                  {userReviews.map((review) => (
                    <li key={review.id} className="py-3 flex flex-col gap-1">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="font-body text-body-sm font-semibold text-light-primary">
                            {review.author}
                          </span>
                          <span className="inline-flex items-center gap-0.5 font-label text-label-sm text-light-secondary tabular-nums">
                            <Star className="w-3 h-3 fill-current" aria-hidden="true" />
                            {review.rating}/5
                          </span>
                          <span className="font-label text-[11px] text-light-on-surface-variant tabular-nums">
                            {review.createdAt}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => onDeleteReview(restaurant.id, review.id)}
                          aria-label={`Delete review by ${review.author}`}
                          className="text-light-outline hover:text-light-error transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                      <p className="font-body text-body-sm text-light-on-surface-variant leading-relaxed">
                        {review.comment}
                      </p>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

