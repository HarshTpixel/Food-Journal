import { useEffect, useState } from 'react';
import {
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useMap,
} from '@vis.gl/react-google-maps';
import { MapPin, Star, Plus, Check, ArrowRight, ExternalLink } from 'lucide-react';
import type { Restaurant } from '../data/journalData';
import { EditorialImage } from './EditorialImage';

import type { ThemeMode } from '../lib/useTheme';

interface MumbaiDiningMapProps {
  restaurants: Restaurant[];
  selectedId: string | null;
  onSelectRestaurantId: (id: string | null) => void;
  onInspectRestaurant: (restaurant: Restaurant) => void;
  itineraryIds: string[];
  onToggleItinerary: (restaurant: Restaurant) => void;
  quotaExceeded: boolean;
  theme: ThemeMode;
}

type PresetKey = 'all' | 'south' | 'central';

interface CameraPreset {
  key: PresetKey;
  label: string;
  center: { lat: number; lng: number };
  zoom: number;
}

const CAMERA_PRESETS: CameraPreset[] = [
  {
    key: 'all',
    label: 'All Mumbai',
    center: { lat: 18.958, lng: 72.832 },
    zoom: 12.5,
  },
  {
    key: 'south',
    label: 'Colaba & Fort',
    center: { lat: 18.928, lng: 72.834 },
    zoom: 14.5,
  },
  {
    key: 'central',
    label: 'Lower Parel & Mahalaxmi',
    center: { lat: 18.996, lng: 72.827 },
    zoom: 14.5,
  },
];

function CameraController({
  presetKey,
  presetVersion,
  selectedRestaurant,
}: {
  presetKey: PresetKey;
  presetVersion: number;
  selectedRestaurant: Restaurant | null;
}) {
  const map = useMap();

  useEffect(() => {
    if (!map || presetVersion === 0) return;
    const preset = CAMERA_PRESETS.find((p) => p.key === presetKey);
    if (!preset) return;
    map.panTo(preset.center);
    map.setZoom(preset.zoom);
  }, [map, presetKey, presetVersion]);

  const selectedId = selectedRestaurant?.id ?? null;
  const selectedLat = selectedRestaurant?.coordinates.lat ?? null;
  const selectedLng = selectedRestaurant?.coordinates.lng ?? null;

  useEffect(() => {
    if (!map || !selectedId || selectedLat === null || selectedLng === null) return;
    map.panTo({ lat: selectedLat, lng: selectedLng });
    const currentZoom = map.getZoom();
    if (typeof currentZoom === 'number' && currentZoom < 14) {
      map.setZoom(14.2);
    }
  }, [map, selectedId, selectedLat, selectedLng]);

  return null;
}

interface VenueMarkerProps {
  restaurant: Restaurant;
  index: number;
  isSelected: boolean;
  inItinerary: boolean;
  onSelect: () => void;
  onCloseInfo: () => void;
  onInspect: () => void;
  onToggleItinerary: () => void;
  theme: ThemeMode;
}

function VenueMarker({
  restaurant,
  index,
  isSelected,
  inItinerary,
  onSelect,
  onCloseInfo,
  onInspect,
  onToggleItinerary,
  theme,
}: VenueMarkerProps) {
  const [markerRef, marker] = useAdvancedMarkerRef();

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={restaurant.coordinates}
        title={`${restaurant.name} — ${restaurant.area}`}
        onClick={onSelect}
        zIndex={isSelected ? 40 : 10 + index}
      >
        <Pin
          background={
            isSelected
              ? theme === 'dark'
                ? '#D4AC63'
                : '#1D4273'
              : theme === 'dark'
                ? '#1B2D4B'
                : '#0E1A30'
          }
          borderColor="#FAFBFD"
          glyphColor={isSelected && theme === 'dark' ? '#0B1324' : '#FAFBFD'}
          scale={isSelected ? 1.2 : 1}
        >
          <span className="font-label text-[11px] font-bold tabular-nums leading-none">
            {index + 1}
          </span>
        </Pin>
      </AdvancedMarker>

      {isSelected && marker && (
        <InfoWindow
          anchor={marker}
          maxWidth={280}
          onCloseClick={onCloseInfo}
          headerDisabled
        >
          <div className="bg-light-surface text-light-on-surface w-[248px] font-body">
            <div className="aspect-[16/10] w-full overflow-hidden rounded-sm bg-light-surface-container-high mb-2.5">
              <EditorialImage
                src={restaurant.image}
                alt={restaurant.alt}
                fallbackTitle={restaurant.name}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex items-start justify-between gap-2 mb-1">
              <h4 className="font-headline text-[17px] leading-snug text-light-primary font-semibold">
                {restaurant.name}
              </h4>
              <span className="inline-flex items-center gap-0.5 font-label text-xs text-light-primary tabular-nums shrink-0 pt-0.5">
                <Star className="w-3 h-3 text-light-secondary fill-current" aria-hidden="true" />
                {restaurant.rating}
              </span>
            </div>

            <p className="font-label text-[11px] uppercase tracking-wider text-light-secondary mb-1.5">
              {restaurant.area} · {restaurant.priceAvg}
            </p>

            <p className="font-body text-xs text-light-on-surface-variant leading-relaxed mb-3 line-clamp-2">
              {restaurant.tastingHighlights[0]}
            </p>

            <div className="flex items-center gap-2 pt-2 border-t border-light-outline-variant">
              <button
                type="button"
                onClick={onInspect}
                className="flex-1 inline-flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-sm bg-light-primary text-light-on-primary font-label text-[11px] uppercase tracking-wider hover:bg-light-secondary transition-colors cursor-pointer"
              >
                <span>Inspect</span>
                <ArrowRight className="w-3 h-3" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onToggleItinerary}
                aria-label={inItinerary ? `Remove ${restaurant.name} from itinerary` : `Add ${restaurant.name} to itinerary`}
                className={`inline-flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-sm border font-label text-[11px] uppercase tracking-wider transition-colors cursor-pointer whitespace-nowrap ${
                  inItinerary
                    ? 'border-light-secondary bg-light-secondary/10 text-light-secondary font-bold'
                    : 'border-light-outline-variant text-light-primary hover:border-light-secondary'
                }`}
              >
                {inItinerary ? (
                  <>
                    <Check className="w-3 h-3" aria-hidden="true" />
                    <span>Saved</span>
                  </>
                ) : (
                  <>
                    <Plus className="w-3 h-3" aria-hidden="true" />
                    <span>Trip</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </InfoWindow>
      )}
    </>
  );
}

export function MumbaiDiningMap({
  restaurants,
  selectedId,
  onSelectRestaurantId,
  onInspectRestaurant,
  itineraryIds,
  onToggleItinerary,
  quotaExceeded,
  theme,
}: MumbaiDiningMapProps) {
  const apiKey = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined)?.trim();
  const [activePreset, setActivePreset] = useState<PresetKey>('all');
  const [presetVersion, setPresetVersion] = useState(0);
  const [authError, setAuthError] = useState(false);

  useEffect(() => {
    const onAuthError = () => setAuthError(true);
    window.addEventListener('gmp-auth-error', onAuthError);
    return () => window.removeEventListener('gmp-auth-error', onAuthError);
  }, []);

  const selectedRestaurant =
    restaurants.find((r) => r.id === selectedId) ?? null;

  const handlePresetClick = (key: PresetKey) => {
    setActivePreset(key);
    setPresetVersion((v) => v + 1);
    onSelectRestaurantId(null);
  };

  const showFallback = !apiKey || quotaExceeded || authError;
  const fallbackReason: 'missing-key' | 'auth-error' | 'quota' | null = !apiKey
    ? 'missing-key'
    : authError
      ? 'auth-error'
      : quotaExceeded
        ? 'quota'
        : null;

  return (
    <div className="mb-gutter-xl border border-light-outline-variant rounded-sm bg-light-surface-container-low overflow-hidden">
      {/* Map Header & Neighborhood Focus Controls */}
      <div className="px-gutter-lg py-gutter-md border-b border-light-outline-variant flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-md bg-light-surface">
        <div className="flex items-center gap-2.5 min-w-0">
          <MapPin className="w-4 h-4 text-light-secondary shrink-0" aria-hidden="true" />
          <div className="min-w-0">
            <h3 className="font-headline text-headline-sm text-light-primary leading-tight">
              Mumbai Neighborhood Map
            </h3>
            <p className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
              {restaurants.length}{' '}
              {restaurants.length === 1 ? 'pin' : 'pins'} plotted across South &amp; Central Mumbai
            </p>
          </div>
        </div>

        <div
          role="group"
          aria-label="Neighborhood camera presets"
          className="flex flex-wrap items-center gap-1.5"
        >
          {CAMERA_PRESETS.map((preset) => {
            const isActive = activePreset === preset.key && !selectedId;
            return (
              <button
                key={preset.key}
                type="button"
                onClick={() => handlePresetClick(preset.key)}
                className={`px-3 py-1.5 rounded-sm border font-label text-label-sm uppercase tracking-wider whitespace-nowrap transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-light-primary text-light-on-primary border-light-primary'
                    : 'bg-light-surface text-light-primary border-light-outline-variant hover:border-light-secondary hover:text-light-secondary'
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Map Area */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-8 relative h-[440px] lg:h-[520px] bg-light-surface-container-high border-b lg:border-b-0 lg:border-r border-light-outline-variant">
          {showFallback ? (
            <div className="w-full h-full flex flex-col justify-center p-gutter-xl bg-light-surface-container-low overflow-y-auto">
              <div className="max-w-lg mb-gutter-md">
                <span className="font-label text-label-sm uppercase tracking-widest text-light-secondary">
                  Interactive Directory Mode
                </span>
                <p className="font-headline text-headline-sm text-light-primary mt-1">
                  Explore South &amp; Central Mumbai Venues
                </p>
                <p className="font-body text-body-sm text-light-on-surface-variant mt-1">
                  {fallbackReason === 'quota'
                    ? 'Live map tiles are temporarily paused. Select any neighborhood pin below to preview details or open it directly in Google Maps.'
                    : fallbackReason === 'auth-error'
                      ? 'The embedded map key is not authorized for this domain yet. Allow this site URL in your Google Cloud API key HTTP referrer settings, or open any venue directly in Google Maps below.'
                      : 'Add your Google Maps API key (VITE_GOOGLE_MAPS_API_KEY) to your deployment environment variables to enable the embedded map here, or open any venue directly in Google Maps below.'}
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
                {restaurants.map((rest, idx) => {
                  const isSelected = selectedId === rest.id;
                  const inItinerary = itineraryIds.includes(rest.id);
                  const externalMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${rest.name}, ${rest.neighborhood}, Mumbai, India`)}`;
                  return (
                    <div
                      key={rest.id}
                      className={`p-3 rounded-sm border bg-light-surface transition-colors ${
                        isSelected
                          ? 'border-light-secondary'
                          : 'border-light-outline-variant hover:border-light-secondary'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => onSelectRestaurantId(rest.id)}
                          className="text-left cursor-pointer min-w-0"
                        >
                          <span className="font-label text-[11px] text-light-secondary tabular-nums">
                            0{idx + 1} · {rest.area}
                          </span>
                          <p className="font-headline text-title-md text-light-primary truncate">
                            {rest.name}
                          </p>
                          <p className="font-label text-[11px] text-light-on-surface-variant tabular-nums">
                            {rest.coordinates.lat.toFixed(4)}° N, {rest.coordinates.lng.toFixed(4)}° E
                          </p>
                        </button>
                        <button
                          type="button"
                          onClick={() => onToggleItinerary(rest)}
                          aria-label={inItinerary ? `Remove ${rest.name} from itinerary` : `Add ${rest.name} to itinerary`}
                          className={`p-1.5 rounded-sm border cursor-pointer shrink-0 ${
                            inItinerary
                              ? 'border-light-secondary text-light-secondary bg-light-secondary/10'
                              : 'border-light-outline-variant text-light-primary hover:border-light-secondary'
                          }`}
                        >
                          {inItinerary ? <Check className="w-3.5 h-3.5" aria-hidden="true" /> : <Plus className="w-3.5 h-3.5" aria-hidden="true" />}
                        </button>
                      </div>
                      <a
                        href={externalMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-flex items-center gap-1 font-label text-[10px] uppercase tracking-wider text-light-secondary hover:text-light-primary transition-colors"
                      >
                        <span>Open in Google Maps</span>
                        <ExternalLink className="w-3 h-3" aria-hidden="true" />
                      </a>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <APIProvider
              apiKey={apiKey}
              libraries={['marker']}
              language="en"
              region="IN"
            >
              <GoogleMap
                key={theme}
                mapId="DEMO_MAP_ID"
                colorScheme={theme === 'dark' ? 'DARK' : 'LIGHT'}
                defaultCenter={{ lat: 18.958, lng: 72.832 }}
                defaultZoom={12.5}
                gestureHandling="greedy"
                mapTypeControl={false}
                streetViewControl={false}
                fullscreenControl={true}
                internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
                className="w-full h-full"
              >
                <CameraController
                  presetKey={activePreset}
                  presetVersion={presetVersion}
                  selectedRestaurant={selectedRestaurant}
                />
                {restaurants.map((rest, idx) => (
                  <VenueMarker
                    key={rest.id}
                    restaurant={rest}
                    index={idx}
                    isSelected={selectedId === rest.id}
                    inItinerary={itineraryIds.includes(rest.id)}
                    onSelect={() => onSelectRestaurantId(rest.id)}
                    onCloseInfo={() => onSelectRestaurantId(null)}
                    onInspect={() => onInspectRestaurant(rest)}
                    onToggleItinerary={() => onToggleItinerary(rest)}
                    theme={theme}
                  />
                ))}
              </GoogleMap>
            </APIProvider>
          )}
        </div>

        {/* Interactive Venue Rail */}
        <div className="lg:col-span-4 max-h-[300px] lg:max-h-[520px] overflow-y-auto bg-light-surface">
          {restaurants.length === 0 ? (
            <div className="p-gutter-lg text-center text-light-on-surface-variant font-body text-body-sm">
              No venues match the current filters. Reset filters to view all six Mumbai pins.
            </div>
          ) : (
            <ul className="divide-y divide-light-outline-variant">
              {restaurants.map((rest, idx) => {
                const isSelected = selectedId === rest.id;
                const inItinerary = itineraryIds.includes(rest.id);
                return (
                  <li
                    key={rest.id}
                    className={`transition-colors ${
                      isSelected
                        ? 'bg-light-surface-container-high'
                        : 'hover:bg-light-surface-container-low'
                    }`}
                  >
                    <div className="p-gutter-md flex items-start gap-3">
                      <button
                        type="button"
                        onClick={() => onSelectRestaurantId(rest.id)}
                        aria-label={`Locate ${rest.name} on map`}
                        className={`w-7 h-7 rounded-full flex items-center justify-center font-label text-xs font-bold tabular-nums shrink-0 mt-0.5 cursor-pointer transition-colors ${
                          isSelected
                            ? 'bg-light-secondary text-light-on-secondary'
                            : 'bg-light-primary text-light-on-primary hover:bg-light-secondary'
                        }`}
                      >
                        {idx + 1}
                      </button>
                      <button
                        type="button"
                        onClick={() => onSelectRestaurantId(rest.id)}
                        className="flex-1 text-left min-w-0 cursor-pointer"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-headline text-title-md text-light-primary truncate">
                            {rest.name}
                          </span>
                          <span className="inline-flex items-center gap-0.5 font-label text-label-sm text-light-primary tabular-nums shrink-0">
                            <Star className="w-3 h-3 text-light-secondary fill-current" aria-hidden="true" />
                            {rest.rating}
                          </span>
                        </div>
                        <p className="font-label text-label-sm text-light-secondary uppercase tracking-wider truncate mt-0.5">
                          {rest.area} · {rest.cuisineTag}
                        </p>
                        <p className="font-body text-xs text-light-on-surface-variant tabular-nums mt-0.5">
                          {rest.priceAvg}
                        </p>
                      </button>
                      <button
                        type="button"
                        onClick={() => onToggleItinerary(rest)}
                        aria-label={inItinerary ? `Remove ${rest.name} from itinerary` : `Add ${rest.name} to itinerary`}
                        title={inItinerary ? 'Remove from itinerary' : 'Add to itinerary'}
                        className={`inline-flex items-center justify-center w-8 h-8 rounded-sm border shrink-0 transition-colors cursor-pointer ${
                          inItinerary
                            ? 'border-light-secondary bg-light-secondary/10 text-light-secondary'
                            : 'border-light-outline-variant text-light-primary hover:border-light-secondary hover:text-light-secondary'
                        }`}
                      >
                        {inItinerary ? (
                          <Check className="w-4 h-4" aria-hidden="true" />
                        ) : (
                          <Plus className="w-4 h-4" aria-hidden="true" />
                        )}
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
