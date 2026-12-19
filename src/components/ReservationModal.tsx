import { useState, useEffect, FormEvent } from 'react';
import { X, Check } from 'lucide-react';
import { RESTAURANTS } from '../data/journalData';

interface ReservationModalProps {
  isOpen: boolean;
  initialRestaurant?: string;
  onClose: () => void;
  onConfirm: (message: string) => void;
}

const TIME_SLOTS = ['18:30', '19:15', '20:00', '20:45', '21:30'];

export function ReservationModal({
  isOpen,
  initialRestaurant,
  onClose,
  onConfirm,
}: ReservationModalProps) {
  const defaultRestaurant = initialRestaurant
    ? `${initialRestaurant}`
    : `${RESTAURANTS[0].name} — ${RESTAURANTS[0].city.split(',')[0]}`;

  const [restaurant, setRestaurant] = useState(defaultRestaurant);
  const [guests, setGuests] = useState(2);
  const [date, setDate] = useState('2026-12-20');
  const [timeSlot, setTimeSlot] = useState('20:00');
  const [guestName, setGuestName] = useState('');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setRestaurant(defaultRestaurant);
      setSubmitted(false);
    }
  }, [isOpen, defaultRestaurant]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    try {
      const existing = JSON.parse(localStorage.getItem('tfj_reservations') || '[]');
      existing.unshift({
        id: Date.now(),
        restaurant,
        guests,
        date,
        timeSlot,
        guestName: guestName || 'Valued Guest',
        notes,
      });
      localStorage.setItem('tfj_reservations', JSON.stringify(existing.slice(0, 10)));
    } catch {
      // Ignore storage quota errors
    }
    setSubmitted(true);
    onConfirm(`Reservation requested at ${restaurant} for ${guests} guests on ${date} at ${timeSlot}.`);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="reservation-modal-title"
      className="fixed inset-0 z-50 bg-light-primary/70 backdrop-blur-[2px] flex items-center justify-center p-gutter-md"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-light-surface border border-light-outline-variant rounded-sm max-w-lg w-full p-gutter-xl flex flex-col gap-gutter-lg max-h-[92vh] overflow-y-auto">
        <div className="flex items-start justify-between gap-gutter-md border-b border-light-outline-variant pb-gutter-md">
          <div>
            <span className="font-label text-label-sm uppercase tracking-widest text-light-secondary">
              Concierge Desk
            </span>
            <h2
              id="reservation-modal-title"
              className="font-headline text-headline-md text-light-primary"
            >
              Reserve a Table
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close reservation dialog"
            className="inline-flex items-center justify-center w-10 h-10 rounded-sm border border-light-outline-variant text-light-primary hover:bg-light-primary hover:text-light-on-primary transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {submitted ? (
          <div className="flex flex-col items-center text-center gap-gutter-md py-gutter-lg">
            <div className="w-12 h-12 rounded-full bg-light-secondary text-light-on-secondary flex items-center justify-center">
              <Check className="w-6 h-6" aria-hidden="true" />
            </div>
            <h3 className="font-headline text-headline-md text-light-primary">
              Request Received
            </h3>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-sm">
              Our concierge has logged your table request for{' '}
              <span className="text-light-primary font-bold">{restaurant}</span> ({guests}{' '}
              {guests === 1 ? 'guest' : 'guests'} · {date} at {timeSlot}).
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-gutter-sm inline-flex items-center justify-center px-gutter-xl py-3 bg-light-primary text-light-on-primary rounded-sm uppercase tracking-widest hover:bg-light-secondary transition-colors cursor-pointer"
            >
              <span className="font-body text-label-lg">Done</span>
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md uppercase text-light-on-surface-variant">
                Restaurant
              </span>
              <select
                value={restaurant}
                onChange={(e) => setRestaurant(e.target.value)}
                className="w-full px-gutter-md py-2.5 bg-light-surface-container-lowest border border-light-outline-variant rounded-sm font-body text-body-md text-light-on-surface focus:border-light-secondary focus:outline-none"
              >
                {RESTAURANTS.map((r) => {
                  const val = `${r.name} — ${r.city.split(',')[0]}`;
                  return (
                    <option key={r.id} value={val}>
                      {val}
                    </option>
                  );
                })}
              </select>
            </label>

            <div className="grid grid-cols-2 gap-gutter-md">
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md uppercase text-light-on-surface-variant">
                  Guests
                </span>
                <input
                  type="number"
                  min={1}
                  max={12}
                  value={guests}
                  onChange={(e) => setGuests(Number(e.target.value))}
                  className="w-full px-gutter-md py-2.5 bg-light-surface-container-lowest border border-light-outline-variant rounded-sm font-body text-body-md text-light-on-surface tabular-nums focus:border-light-secondary focus:outline-none"
                />
              </label>
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md uppercase text-light-on-surface-variant">
                  Preferred Date
                </span>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full px-gutter-md py-2.5 bg-light-surface-container-lowest border border-light-outline-variant rounded-sm font-body text-body-md text-light-on-surface tabular-nums focus:border-light-secondary focus:outline-none"
                />
              </label>
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md uppercase text-light-on-surface-variant">
                Seating Time
              </span>
              <div className="flex flex-wrap gap-gutter-sm">
                {TIME_SLOTS.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setTimeSlot(slot)}
                    className={`px-3.5 py-2 rounded-sm border font-label text-label-sm tabular-nums transition-colors cursor-pointer ${
                      timeSlot === slot
                        ? 'bg-light-primary text-light-on-primary border-light-primary'
                        : 'bg-light-surface-container-lowest text-light-on-surface border-light-outline-variant hover:border-light-secondary'
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md uppercase text-light-on-surface-variant">
                Guest Name
              </span>
              <input
                type="text"
                placeholder="Your full name"
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                className="w-full px-gutter-md py-2.5 bg-light-surface-container-lowest border border-light-outline-variant rounded-sm font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-secondary focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md uppercase text-light-on-surface-variant">
                Occasion or Dietary Notes (Optional)
              </span>
              <input
                type="text"
                placeholder="Allergies, window preference, celebration..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full px-gutter-md py-2.5 bg-light-surface-container-lowest border border-light-outline-variant rounded-sm font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-secondary focus:outline-none"
              />
            </label>

            <button
              type="submit"
              className="mt-gutter-sm inline-flex items-center justify-center px-gutter-lg py-3 bg-light-primary text-light-on-primary rounded-sm uppercase tracking-widest hover:bg-light-secondary transition-colors cursor-pointer"
            >
              <span className="font-body text-label-lg">Request Table</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
