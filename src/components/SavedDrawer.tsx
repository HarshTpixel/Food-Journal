import { useEffect, useState } from 'react';
import {
  X,
  Bookmark,
  Calendar,
  Trash2,
  ArrowRight,
  ArrowUp,
  ArrowDown,
  MapPin,
  Copy,
} from 'lucide-react';
import {
  CHEF_SPOTLIGHT,
  JOURNAL_ARTICLES,
  RECIPES,
  RESTAURANTS,
  type JournalArticle,
  type Recipe,
  type Restaurant,
} from '../data/journalData';
import { BLOG_POSTS } from '../data/blogData';
import { ITINERARY_SLOTS, type ItineraryStop } from '../lib/diningStore';

interface SavedReservation {
  id: number;
  restaurant: string;
  guests: number;
  date: string;
  timeSlot: string;
  guestName: string;
}

export type DrawerTab = 'itinerary' | 'stories' | 'recipes' | 'reservations';

interface SavedDrawerProps {
  isOpen: boolean;
  initialTab?: DrawerTab;
  bookmarkedArticles: string[];
  bookmarkedRecipes: string[];
  itinerary: ItineraryStop[];
  onClose: () => void;
  onSelectArticle: (article: JournalArticle) => void;
  onSelectRecipe: (recipe: Recipe) => void;
  onSelectRestaurant: (restaurant: Restaurant) => void;
  onRemoveArticle: (id: string) => void;
  onRemoveRecipe: (id: string) => void;
  onMoveItineraryStop: (index: number, direction: -1 | 1) => void;
  onRemoveItineraryStop: (restaurantId: string) => void;
  onUpdateItineraryStop: (
    restaurantId: string,
    patch: Partial<Pick<ItineraryStop, 'slotLabel' | 'note'>>
  ) => void;
  onCopyItinerary: () => void;
}

const ALL_ARTICLES: JournalArticle[] = [
  ...JOURNAL_ARTICLES,
  ...BLOG_POSTS,
  CHEF_SPOTLIGHT.interview,
];

export function SavedDrawer({
  isOpen,
  initialTab = 'itinerary',
  bookmarkedArticles,
  bookmarkedRecipes,
  itinerary,
  onClose,
  onSelectArticle,
  onSelectRecipe,
  onSelectRestaurant,
  onRemoveArticle,
  onRemoveRecipe,
  onMoveItineraryStop,
  onRemoveItineraryStop,
  onUpdateItineraryStop,
  onCopyItinerary,
}: SavedDrawerProps) {
  const [tab, setTab] = useState<DrawerTab>(initialTab);
  const [reservations, setReservations] = useState<SavedReservation[]>([]);

  useEffect(() => {
    if (!isOpen) return;
    setTab(initialTab);
    try {
      setReservations(
        JSON.parse(localStorage.getItem('tfj_reservations') || '[]')
      );
    } catch {
      setReservations([]);
    }
  }, [isOpen, initialTab]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const savedStories = ALL_ARTICLES.filter((a) =>
    bookmarkedArticles.includes(a.id)
  );
  const savedRecipes = RECIPES.filter((r) => bookmarkedRecipes.includes(r.id));

  const itineraryWithVenues = itinerary
    .map((stop) => ({
      stop,
      venue: RESTAURANTS.find((r) => r.id === stop.restaurantId),
    }))
    .filter((item): item is { stop: ItineraryStop; venue: Restaurant } => Boolean(item.venue));

  const totalForTwo = itineraryWithVenues.reduce(
    (sum, item) => sum + item.venue.priceForTwo,
    0
  );

  const removeReservation = (id: number) => {
    const next = reservations.filter((r) => r.id !== id);
    setReservations(next);
    try {
      localStorage.setItem('tfj_reservations', JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Saved Itinerary, Reading Box, and Reservations"
      className="fixed inset-0 z-50 bg-light-primary/65 backdrop-blur-[2px] flex justify-end"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-light-surface border-l border-light-outline-variant w-full max-w-md h-full flex flex-col">
        {/* Header */}
        <div className="p-gutter-lg md:p-gutter-xl border-b border-light-outline-variant flex items-start justify-between gap-4">
          <div>
            <span className="font-label text-label-sm uppercase tracking-widest text-light-secondary block">
              Your Collection
            </span>
            <h2 className="font-headline text-headline-md text-light-primary">
              Saved &amp; Itinerary
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close saved drawer"
            className="inline-flex items-center justify-center w-10 h-10 rounded-sm border border-light-outline-variant text-light-primary hover:bg-light-primary hover:text-light-on-primary transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Tabs */}
        <div className="px-gutter-md pt-gutter-md flex items-center gap-0.5 border-b border-light-outline-variant overflow-x-auto">
          {(
            [
              { id: 'itinerary', label: `Trip (${itineraryWithVenues.length})` },
              { id: 'stories', label: `Stories (${savedStories.length})` },
              { id: 'recipes', label: `Recipes (${savedRecipes.length})` },
              { id: 'reservations', label: `Tables (${reservations.length})` },
            ] as const
          ).map((item) => {
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`px-2.5 py-2.5 font-label text-[11px] uppercase tracking-wider border-b-2 transition-colors cursor-pointer whitespace-nowrap tabular-nums ${
                  active
                    ? 'border-light-secondary text-light-primary font-bold'
                    : 'border-transparent text-light-on-surface-variant hover:text-light-primary'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-gutter-lg">
          {tab === 'itinerary' && (
            itineraryWithVenues.length === 0 ? (
              <div className="py-12 text-center flex flex-col items-center gap-2 text-light-on-surface-variant">
                <MapPin className="w-6 h-6 text-light-outline" aria-hidden="true" />
                <p className="font-body text-body-md">Your Mumbai itinerary is empty.</p>
                <p className="font-body text-body-sm">
                  Tap Add to Itinerary on any restaurant card, map pin, or dossier to build your day.
                </p>
              </div>
            ) : (
              <ul className="divide-y divide-light-outline-variant">
                {itineraryWithVenues.map(({ stop, venue }, idx) => (
                  <li key={venue.id} className="py-gutter-md flex flex-col gap-2.5">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <span className="font-label text-[11px] uppercase tracking-wider text-light-secondary tabular-nums block">
                          Stop 0{idx + 1} · {venue.area} · {venue.priceAvg}
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            onClose();
                            onSelectRestaurant(venue);
                          }}
                          className="text-left font-headline text-headline-sm text-light-primary hover:text-light-secondary transition-colors cursor-pointer"
                        >
                          {venue.name}
                        </button>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          disabled={idx === 0}
                          onClick={() => onMoveItineraryStop(idx, -1)}
                          aria-label={`Move ${venue.name} up`}
                          className="w-7 h-7 inline-flex items-center justify-center rounded-sm border border-light-outline-variant text-light-primary hover:border-light-secondary disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
                        >
                          <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          disabled={idx === itineraryWithVenues.length - 1}
                          onClick={() => onMoveItineraryStop(idx, 1)}
                          aria-label={`Move ${venue.name} down`}
                          className="w-7 h-7 inline-flex items-center justify-center rounded-sm border border-light-outline-variant text-light-primary hover:border-light-secondary disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
                        >
                          <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onRemoveItineraryStop(venue.id)}
                          aria-label={`Remove ${venue.name} from itinerary`}
                          className="w-7 h-7 inline-flex items-center justify-center rounded-sm text-light-outline hover:text-light-error transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>

                    <label className="flex items-center gap-2">
                      <span className="font-label text-[11px] uppercase tracking-wider text-light-on-surface-variant shrink-0">
                        Slot
                      </span>
                      <select
                        value={stop.slotLabel}
                        onChange={(e) =>
                          onUpdateItineraryStop(venue.id, { slotLabel: e.target.value })
                        }
                        className="flex-1 px-2.5 py-1.5 bg-light-surface-container-low border border-light-outline-variant rounded-sm font-label text-label-sm text-light-primary focus:border-light-secondary focus:outline-none cursor-pointer"
                      >
                        {ITINERARY_SLOTS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </label>

                    <input
                      type="text"
                      value={stop.note}
                      onChange={(e) =>
                        onUpdateItineraryStop(venue.id, { note: e.target.value })
                      }
                      placeholder="Add dish reminder or seating note..."
                      aria-label={`Note for ${venue.name}`}
                      className="w-full px-2.5 py-1.5 bg-light-surface-container-low border border-light-outline-variant rounded-sm font-body text-xs text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-secondary focus:outline-none"
                    />
                  </li>
                ))}
              </ul>
            )
          )}

          {tab === 'stories' && (
            savedStories.length === 0 ? (
              <div className="py-12 text-center flex flex-col items-center gap-2 text-light-on-surface-variant">
                <Bookmark className="w-6 h-6 text-light-outline" aria-hidden="true" />
                <p className="font-body text-body-md">No saved stories yet.</p>
                <p className="font-body text-body-sm">
                  Open any journal dispatch and tap Save to keep it here.
                </p>
              </div>
            ) : (
              <ul className="divide-y divide-light-outline-variant">
                {savedStories.map((story) => (
                  <li key={story.id} className="py-gutter-md flex flex-col gap-1.5">
                    <span className="font-label text-label-sm uppercase text-light-secondary">
                      {story.kicker} · {story.readTime}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onSelectArticle(story);
                      }}
                      className="text-left font-headline text-headline-sm text-light-primary hover:text-light-secondary transition-colors cursor-pointer"
                    >
                      {story.title}
                    </button>
                    <div className="flex items-center justify-between pt-1">
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onSelectArticle(story);
                        }}
                        className="inline-flex items-center gap-1 font-label text-label-sm uppercase text-light-primary hover:text-light-secondary cursor-pointer"
                      >
                        Read <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onRemoveArticle(story.id)}
                        aria-label={`Remove ${story.title}`}
                        className="text-light-outline hover:text-light-error transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )
          )}

          {tab === 'recipes' && (
            savedRecipes.length === 0 ? (
              <div className="py-12 text-center flex flex-col items-center gap-2 text-light-on-surface-variant">
                <Bookmark className="w-6 h-6 text-light-outline" aria-hidden="true" />
                <p className="font-body text-body-md">No saved recipes yet.</p>
                <p className="font-body text-body-sm">
                  Tap Save inside any test kitchen recipe to build your box.
                </p>
              </div>
            ) : (
              <ul className="divide-y divide-light-outline-variant">
                {savedRecipes.map((recipe) => (
                  <li key={recipe.id} className="py-gutter-md flex flex-col gap-1.5">
                    <span className="font-label text-label-sm uppercase text-light-secondary tabular-nums">
                      {recipe.time} · {recipe.difficulty}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onSelectRecipe(recipe);
                      }}
                      className="text-left font-headline text-headline-sm text-light-primary hover:text-light-secondary transition-colors cursor-pointer"
                    >
                      {recipe.title}
                    </button>
                    <div className="flex items-center justify-between pt-1">
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onSelectRecipe(recipe);
                        }}
                        className="inline-flex items-center gap-1 font-label text-label-sm uppercase text-light-primary hover:text-light-secondary cursor-pointer"
                      >
                        Cook <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onRemoveRecipe(recipe.id)}
                        aria-label={`Remove ${recipe.title}`}
                        className="text-light-outline hover:text-light-error transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )
          )}

          {tab === 'reservations' && (
            reservations.length === 0 ? (
              <div className="py-12 text-center flex flex-col items-center gap-2 text-light-on-surface-variant">
                <Calendar className="w-6 h-6 text-light-outline" aria-hidden="true" />
                <p className="font-body text-body-md">No table requests yet.</p>
                <p className="font-body text-body-sm">
                  Use Reserve a Table anywhere on the site to log a request.
                </p>
              </div>
            ) : (
              <ul className="divide-y divide-light-outline-variant">
                {reservations.map((res) => (
                  <li key={res.id} className="py-gutter-md flex flex-col gap-1">
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-headline text-headline-sm text-light-primary">
                        {res.restaurant}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeReservation(res.id)}
                        aria-label={`Cancel request for ${res.restaurant}`}
                        className="text-light-outline hover:text-light-error transition-colors cursor-pointer shrink-0"
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                    <p className="font-label text-label-sm text-light-secondary tabular-nums">
                      {res.date} · {res.timeSlot} · {res.guests}{' '}
                      {res.guests === 1 ? 'Guest' : 'Guests'}
                    </p>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      Guest: {res.guestName}
                    </p>
                  </li>
                ))}
              </ul>
            )
          )}
        </div>

        {/* Sticky Itinerary Footer Summary */}
        {tab === 'itinerary' && itineraryWithVenues.length > 0 && (
          <div className="p-gutter-lg border-t border-light-outline-variant bg-light-surface-container-low flex flex-col gap-3">
            <div className="flex items-baseline justify-between gap-2">
              <span className="font-label text-label-sm uppercase tracking-wider text-light-on-surface-variant">
                Estimated Total for Two
              </span>
              <span className="font-headline text-headline-sm text-light-primary tabular-nums">
                ₹{totalForTwo.toLocaleString('en-IN')}
              </span>
            </div>
            <button
              type="button"
              onClick={onCopyItinerary}
              className="w-full inline-flex items-center justify-center gap-2 px-gutter-lg py-3 rounded-sm bg-light-primary text-light-on-primary font-body text-label-lg uppercase tracking-widest hover:bg-light-secondary transition-colors cursor-pointer"
            >
              <Copy className="w-4 h-4" aria-hidden="true" />
              <span>Copy Itinerary</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

