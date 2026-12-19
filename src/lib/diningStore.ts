import type { Restaurant } from '../data/journalData';

export interface UserReview {
  id: string;
  author: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface ItineraryStop {
  restaurantId: string;
  slotLabel: string;
  note: string;
}

export const ITINERARY_SLOTS = [
  'Morning · 11:30',
  'Lunch · 13:00',
  'Evening · 18:00',
  'Dinner · 20:30',
] as const;

const REVIEWS_KEY = 'tfj_user_reviews';
const ITINERARY_KEY = 'tfj_itinerary';

export function loadUserReviews(): Record<string, UserReview[]> {
  try {
    const raw = localStorage.getItem(REVIEWS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function saveUserReviews(reviews: Record<string, UserReview[]>): void {
  try {
    localStorage.setItem(REVIEWS_KEY, JSON.stringify(reviews));
  } catch {
    // Ignore storage quota errors
  }
}

export function getAverageUserRating(reviews: UserReview[] | undefined): number | null {
  if (!reviews || reviews.length === 0) return null;
  const total = reviews.reduce((sum, r) => sum + r.rating, 0);
  return Math.round((total / reviews.length) * 10) / 10;
}

export function loadItinerary(): ItineraryStop[] {
  try {
    const raw = localStorage.getItem(ITINERARY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveItinerary(stops: ItineraryStop[]): void {
  try {
    localStorage.setItem(ITINERARY_KEY, JSON.stringify(stops));
  } catch {
    // Ignore storage quota errors
  }
}

export function formatItineraryText(
  stops: ItineraryStop[],
  restaurants: Restaurant[]
): string {
  const byId: Record<string, Restaurant> = {};
  for (const r of restaurants) {
    byId[r.id] = r;
  }
  const lines = ['My Mumbai Dining Itinerary — The Food Journal', ''];
  let totalForTwo = 0;

  stops.forEach((stop, index) => {
    const venue = byId[stop.restaurantId];
    if (!venue) return;
    totalForTwo += venue.priceForTwo;
    lines.push(
      `${index + 1}. ${venue.name} (${venue.area}) — ${stop.slotLabel} · ${venue.priceAvg}`
    );
    if (stop.note.trim()) {
      lines.push(`   Note: ${stop.note.trim()}`);
    }
  });

  lines.push('');
  lines.push(`Estimated total for two: ₹${totalForTwo.toLocaleString('en-IN')}`);
  return lines.join('\n');
}
