import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  APIProvider,
  APILoadingStatus,
  AdvancedMarker,
  Map as GoogleMap,
  type MapCameraChangedEvent,
  type MapCameraProps,
  type MapMouseEvent,
  Pin,
  useApiLoadingStatus,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { Check, LocateFixed, MapPin, Search, X } from 'lucide-react';
import type { TranslationDict } from '../i18n/translations';
import type { Language } from '../types';

export interface SelectedMapLocation {
  latitude: number;
  longitude: number;
  village: string;
  district: string;
  state: string;
  formattedAddress?: string;
}

interface GoogleMapsLocationPickerProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (location: SelectedMapLocation) => void;
  initialLocation?: SelectedMapLocation | null;
  language: Language;
  t: TranslationDict;
}

const DEFAULT_CENTER: google.maps.LatLngLiteral = { lat: 19.7515, lng: 75.7139 }; // Maharashtra, India
const MAPS_API_KEY = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined) || '';

function isQuotaError(err: unknown): boolean {
  const msg = err instanceof Error ? err.message : String(err || '');
  return (
    msg.includes('RESOURCE_EXHAUSTED') ||
    msg.includes('OVER_QUERY_LIMIT') ||
    msg.includes('OverQuota') ||
    msg.includes('QuotaExceeded') ||
    msg.includes('429')
  );
}

function extractPartsFromPlaceComponents(
  components: google.maps.places.AddressComponent[] | undefined
): { village: string; district: string; state: string } {
  if (!components || !Array.isArray(components)) {
    return { village: '', district: '', state: '' };
  }

  const pick = (candidateTypes: string[]) => {
    for (const type of candidateTypes) {
      const match = components.find((c) => Array.isArray(c.types) && c.types.includes(type));
      const val = (match?.longText || match?.shortText || '').trim();
      if (val) return val;
    }
    return '';
  };

  const village = pick([
    'sublocality_level_2',
    'sublocality_level_1',
    'sublocality',
    'locality',
    'administrative_area_level_3',
    'neighborhood',
  ]);
  const district = pick(['administrative_area_level_2', 'locality', 'administrative_area_level_3']);
  const state = pick(['administrative_area_level_1']);
  return { village, district, state };
}

interface InnerPickerProps {
  onClose: () => void;
  onConfirm: (location: SelectedMapLocation) => void;
  initialLocation?: SelectedMapLocation | null;
  language: Language;
  t: TranslationDict;
}

const LocationPickerContent: React.FC<InnerPickerProps> = ({
  onClose,
  onConfirm,
  initialLocation,
  language,
  t,
}) => {
  const apiStatus = useApiLoadingStatus();
  const placesLib = useMapsLibrary('places');

  const startPoint: google.maps.LatLngLiteral =
    initialLocation && Number.isFinite(initialLocation.latitude) && Number.isFinite(initialLocation.longitude)
      ? { lat: initialLocation.latitude, lng: initialLocation.longitude }
      : DEFAULT_CENTER;

  const [cameraProps, setCameraProps] = useState<MapCameraProps>({
    center: startPoint,
    zoom: initialLocation ? 13 : 6,
  });
  const [markerPos, setMarkerPos] = useState<google.maps.LatLngLiteral>(startPoint);
  const [hasPickedPoint, setHasPickedPoint] = useState<boolean>(Boolean(initialLocation));

  const [village, setVillage] = useState(initialLocation?.village || '');
  const [district, setDistrict] = useState(initialLocation?.district || '');
  const [stateName, setStateName] = useState(initialLocation?.state || '');
  const [formattedAddress, setFormattedAddress] = useState(initialLocation?.formattedAddress || '');

  // Places API (New) Autocomplete state
  const [searchInput, setSearchInput] = useState('');
  const [suggestions, setSuggestions] = useState<google.maps.places.AutocompleteSuggestion[]>([]);
  const [searching, setSearching] = useState(false);
  const [reverseLoading, setReverseLoading] = useState(false);
  const [locatingGps, setLocatingGps] = useState(false);
  const [pickerError, setPickerError] = useState('');

  const sessionTokenRef = useRef<google.maps.places.AutocompleteSessionToken | null>(null);

  useEffect(() => {
    if (apiStatus === APILoadingStatus.AUTH_FAILURE) {
      window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
    }
  }, [apiStatus]);

  const reverseGeocodePoint = useCallback(
    async (lat: number, lng: number, preserveFilled = false) => {
      setReverseLoading(true);
      try {
        const res = await fetch(
          `/api/maps/reverse-geocode?lat=${encodeURIComponent(lat)}&lng=${encodeURIComponent(lng)}&lang=${encodeURIComponent(language)}`
        );
        if (res.status === 429) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
          return;
        }
        const data = (await res.json()) as {
          formattedAddress?: string;
          village?: string;
          district?: string;
          state?: string;
          quotaExceeded?: boolean;
        };
        if (data.quotaExceeded) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
          return;
        }
        if (data.formattedAddress) setFormattedAddress(data.formattedAddress);
        if (!preserveFilled || !village) {
          if (data.village) setVillage(data.village);
        }
        if (!preserveFilled || !district) {
          if (data.district) setDistrict(data.district);
        }
        if (!preserveFilled || !stateName) {
          if (data.state) setStateName(data.state);
        }
      } catch {
        // Keep current values cleanly if offline or reverse geocode unavailable
      } finally {
        setReverseLoading(false);
      }
    },
    [language, village, district, stateName]
  );

  // Places API (New): AutocompleteSuggestion.fetchAutocompleteSuggestions with session tokens
  useEffect(() => {
    if (!placesLib) return;
    const trimmed = searchInput.trim();
    if (trimmed.length < 2) {
      setSuggestions([]);
      setSearching(false);
      return;
    }

    const timer = window.setTimeout(async () => {
      setSearching(true);
      try {
        const { AutocompleteSessionToken, AutocompleteSuggestion } = placesLib;
        if (!sessionTokenRef.current) {
          sessionTokenRef.current = new AutocompleteSessionToken();
        }
        const response = await AutocompleteSuggestion.fetchAutocompleteSuggestions({
          input: trimmed,
          sessionToken: sessionTokenRef.current,
          includedRegionCodes: ['in'],
        });
        setSuggestions(response.suggestions || []);
      } catch (err: unknown) {
        if (isQuotaError(err)) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        setSuggestions([]);
      } finally {
        setSearching(false);
      }
    }, 260);

    return () => window.clearTimeout(timer);
  }, [placesLib, searchInput]);

  const handleSelectSuggestion = useCallback(
    async (suggestion: google.maps.places.AutocompleteSuggestion) => {
      if (!placesLib || !suggestion.placePrediction) return;
      setPickerError('');
      try {
        const place = suggestion.placePrediction.toPlace();
        await place.fetchFields({
          fields: ['displayName', 'formattedAddress', 'location', 'viewport', 'addressComponents'],
        });
        sessionTokenRef.current = null;
        setSuggestions([]);

        const loc = place.location;
        if (!loc) return;

        const nextPos = { lat: loc.lat(), lng: loc.lng() };
        setMarkerPos(nextPos);
        setHasPickedPoint(true);
        setCameraProps({ center: nextPos, zoom: 14 });

        const addr = place.formattedAddress || place.displayName || '';
        setFormattedAddress(addr);
        setSearchInput(addr);

        const extracted = extractPartsFromPlaceComponents(place.addressComponents);
        const fallbackVillage = extracted.village || place.displayName || '';
        setVillage(fallbackVillage);
        setDistrict(extracted.district);
        setStateName(extracted.state);

        if (!fallbackVillage || !extracted.district || !extracted.state) {
          void reverseGeocodePoint(nextPos.lat, nextPos.lng, true);
        }
      } catch (err: unknown) {
        if (isQuotaError(err)) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        setPickerError('Unable to load selected place details. Please click directly on the map.');
      }
    },
    [placesLib, reverseGeocodePoint]
  );

  const handleCameraChange = useCallback((ev: MapCameraChangedEvent) => {
    setCameraProps(ev.detail);
  }, []);

  const handleMapClick = useCallback(
    (ev: MapMouseEvent) => {
      const latLng = ev.detail.latLng;
      if (!latLng) return;
      const nextPos = { lat: latLng.lat, lng: latLng.lng };
      setPickerError('');
      setMarkerPos(nextPos);
      setHasPickedPoint(true);
      void reverseGeocodePoint(nextPos.lat, nextPos.lng);
    },
    [reverseGeocodePoint]
  );

  const handleMarkerDragEnd = useCallback(
    (ev: google.maps.MapMouseEvent) => {
      const latLng = ev.latLng;
      if (!latLng) return;
      const nextPos = { lat: latLng.lat(), lng: latLng.lng() };
      setPickerError('');
      setMarkerPos(nextPos);
      setHasPickedPoint(true);
      void reverseGeocodePoint(nextPos.lat, nextPos.lng);
    },
    [reverseGeocodePoint]
  );

  const handleUseCurrentGps = useCallback(() => {
    setPickerError('');
    if (!navigator.geolocation) {
      setPickerError('GPS location is not supported by your browser.');
      return;
    }
    setLocatingGps(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const nextPos = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        setMarkerPos(nextPos);
        setHasPickedPoint(true);
        setCameraProps({ center: nextPos, zoom: 15 });
        setLocatingGps(false);
        void reverseGeocodePoint(nextPos.lat, nextPos.lng);
      },
      () => {
        setLocatingGps(false);
        setPickerError('Unable to access GPS. Please search or tap on the map.');
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  }, [reverseGeocodePoint]);

  function handleConfirmLocation() {
    if (!hasPickedPoint) {
      setPickerError(t.locationRequiredError);
      return;
    }
    if (village.trim().length < 2 || district.trim().length < 2 || stateName.trim().length < 2) {
      setPickerError('Please confirm village, district, and state names.');
      return;
    }
    onConfirm({
      latitude: Number(markerPos.lat.toFixed(6)),
      longitude: Number(markerPos.lng.toFixed(6)),
      village: village.trim(),
      district: district.trim(),
      state: stateName.trim(),
      formattedAddress: formattedAddress.trim() || undefined,
    });
    onClose();
  }

  return (
    <div className="fixed inset-0 z-[60] bg-slate-950/70 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4 overflow-y-auto">
      <div className="bg-white border border-emerald-200 rounded-t-2xl sm:rounded-2xl w-full max-w-2xl shadow-2xl overflow-hidden max-h-[95dvh] flex flex-col">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 px-4 sm:px-6 py-4 bg-emerald-50/80 border-b border-emerald-100 shrink-0">
          <div>
            <h3 className="text-base sm:text-lg font-bold text-slate-900 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-emerald-700 shrink-0" />
              <span>{t.mapPickerTitle}</span>
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 mt-0.5">{t.mapPickerSubtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl text-slate-600 hover:bg-emerald-100 hover:text-slate-900 shrink-0"
            aria-label="Close map picker"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-4 sm:p-5 space-y-3.5 overflow-y-auto">
          {pickerError && (
            <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-800 text-xs sm:text-sm font-medium">
              {pickerError}
            </div>
          )}

          {/* Search & GPS Controls */}
          <div className="flex flex-col sm:flex-row gap-2">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder={t.mapSearchPlaceholder}
                className="w-full min-h-[44px] pl-10 pr-4 py-2 rounded-xl border border-slate-300 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-200 outline-none text-sm"
              />
              {(suggestions.length > 0 || searching) && (
                <div className="absolute left-0 right-0 top-full mt-1 bg-white border border-emerald-200 rounded-xl shadow-lg z-30 max-h-56 overflow-y-auto divide-y divide-slate-100">
                  {searching && suggestions.length === 0 ? (
                    <div className="px-4 py-2.5 text-xs text-slate-500">{t.loadingText}</div>
                  ) : (
                    suggestions.map((s, idx) => (
                      <button
                        key={s.placePrediction?.placeId || idx}
                        type="button"
                        onClick={() => void handleSelectSuggestion(s)}
                        className="w-full text-left px-4 py-2.5 text-xs sm:text-sm hover:bg-emerald-50 text-slate-800 flex items-start gap-2"
                      >
                        <MapPin className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                        <span>{s.placePrediction?.text.text}</span>
                      </button>
                    ))
                  )}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={handleUseCurrentGps}
              disabled={locatingGps}
              className="min-h-[44px] px-4 py-2 rounded-xl border border-emerald-300 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 disabled:opacity-60"
            >
              <LocateFixed className="w-4 h-4 shrink-0" />
              <span>{locatingGps ? t.loadingText : t.useCurrentLocationBtn}</span>
            </button>
          </div>

          {/* Interactive Google Map (explicit height per CF2) */}
          <div className="w-full h-[250px] sm:h-[310px] rounded-xl overflow-hidden border border-emerald-200 relative bg-emerald-50">
            {!MAPS_API_KEY || apiStatus === APILoadingStatus.FAILED || apiStatus === APILoadingStatus.AUTH_FAILURE ? (
              <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-sm text-slate-700">
                <MapPin className="w-8 h-8 text-emerald-700 mb-2" />
                <p className="font-semibold">Unable to load interactive Google Map.</p>
                <p className="text-xs text-slate-500 mt-1">
                  Please check your Google Maps API key configuration or quota.
                </p>
              </div>
            ) : (
              <GoogleMap
                {...cameraProps}
                mapId="DEMO_MAP_ID"
                gestureHandling="greedy"
                onCameraChanged={handleCameraChange}
                onClick={handleMapClick}
                internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
                style={{ width: '100%', height: '100%' }}
              >
                {hasPickedPoint && (
                  <AdvancedMarker
                    position={markerPos}
                    draggable={true}
                    onDragEnd={handleMarkerDragEnd}
                    title={village || 'Selected Farmer Location'}
                  >
                    <Pin background="#047857" borderColor="#064e3b" glyphColor="#ffffff" scale={1.15} />
                  </AdvancedMarker>
                )}
              </GoogleMap>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
            <span>{reverseLoading ? t.detectingAddressLabel : t.tapMapHint}</span>
            {hasPickedPoint && (
              <span className="font-mono font-semibold text-emerald-900 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-lg tabular-nums">
                {markerPos.lat.toFixed(5)}, {markerPos.lng.toFixed(5)}
              </span>
            )}
          </div>

          {formattedAddress && (
            <div className="text-xs text-slate-700 bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2">
              {formattedAddress}
            </div>
          )}

          {/* Auto-populated & verifiable location details */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {t.villageLabel}
              </label>
              <input
                type="text"
                value={village}
                onChange={(e) => setVillage(e.target.value)}
                className="w-full min-h-[42px] px-3 py-1.5 rounded-xl border border-slate-300 focus:border-emerald-600 outline-none text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {t.districtLabel}
              </label>
              <input
                type="text"
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                className="w-full min-h-[42px] px-3 py-1.5 rounded-xl border border-slate-300 focus:border-emerald-600 outline-none text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {t.stateLabel}
              </label>
              <input
                type="text"
                value={stateName}
                onChange={(e) => setStateName(e.target.value)}
                className="w-full min-h-[42px] px-3 py-1.5 rounded-xl border border-slate-300 focus:border-emerald-600 outline-none text-sm"
              />
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="px-4 sm:px-6 py-3.5 bg-slate-50 border-t border-slate-200 flex items-center justify-end gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-100 text-sm font-semibold"
          >
            {t.cancelBtn}
          </button>
          <button
            type="button"
            onClick={handleConfirmLocation}
            className="min-h-[44px] px-5 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold inline-flex items-center gap-1.5"
          >
            <Check className="w-4 h-4" />
            <span>{t.confirmLocationBtn}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export const GoogleMapsLocationPicker: React.FC<GoogleMapsLocationPickerProps> = (props) => {
  if (!props.isOpen) return null;

  return (
    <APIProvider
      apiKey={MAPS_API_KEY}
      language={props.language}
      region="IN"
      libraries={['places', 'marker']}
    >
      <LocationPickerContent
        onClose={props.onClose}
        onConfirm={props.onConfirm}
        initialLocation={props.initialLocation}
        language={props.language}
        t={props.t}
      />
    </APIProvider>
  );
};
