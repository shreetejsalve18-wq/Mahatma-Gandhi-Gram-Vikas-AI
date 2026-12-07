import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  APIProvider,
  APILoadingStatus,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  useMap,
} from '@vis.gl/react-google-maps';
import { ExternalLink, Filter, MapPin, Users } from 'lucide-react';
import type { TranslationDict } from '../i18n/translations';
import type { Language, UserProfile } from '../types';

interface AdminUserLocationsMapProps {
  users: UserProfile[];
  language: Language;
  t: TranslationDict;
}

const DEFAULT_CENTER: google.maps.LatLngLiteral = { lat: 19.7515, lng: 75.7139 };
const MAPS_API_KEY = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined) || '';

function hasValidCoordinates(
  user: UserProfile
): user is UserProfile & { latitude: number; longitude: number } {
  return (
    typeof user.latitude === 'number' &&
    Number.isFinite(user.latitude) &&
    typeof user.longitude === 'number' &&
    Number.isFinite(user.longitude)
  );
}

interface UserLocationMarkerProps {
  user: UserProfile & { latitude: number; longitude: number };
  isSelected: boolean;
  onSelect: (userId: string) => void;
  onClose: () => void;
  t: TranslationDict;
}

const UserLocationMarker: React.FC<UserLocationMarkerProps> = ({
  user,
  isSelected,
  onSelect,
  onClose,
  t,
}) => {
  const [markerRef, marker] = useAdvancedMarkerRef();

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={{ lat: user.latitude, lng: user.longitude }}
        onClick={() => onSelect(user.id)}
        title={`${user.name} — ${user.village}, ${user.district}`}
      >
        <Pin background="#047857" borderColor="#064e3b" glyphColor="#ffffff" scale={1.1} />
      </AdvancedMarker>

      {isSelected && marker && (
        <InfoWindow anchor={marker} maxWidth={280} onCloseClick={onClose}>
          <div className="p-1 space-y-1.5 text-slate-900 min-w-[200px]">
            <div className="font-bold text-sm text-emerald-900">{user.name}</div>
            <div className="text-xs text-slate-700 space-y-0.5">
              <div>
                <span className="font-semibold">{t.villageLabel}:</span> {user.village || '—'}
              </div>
              <div>
                <span className="font-semibold">{t.districtLabel}:</span> {user.district || '—'}
              </div>
              <div>
                <span className="font-semibold">{t.stateLabel}:</span> {user.state || '—'}
              </div>
              <div>
                <span className="font-semibold">{t.mobileLabel}:</span> {user.mobile}
              </div>
              <div className="font-mono text-[11px] text-slate-500 pt-0.5">
                {user.latitude.toFixed(5)}, {user.longitude.toFixed(5)}
              </div>
            </div>
            <a
              href={`https://www.google.com/maps?q=${encodeURIComponent(`${user.latitude},${user.longitude}`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 hover:text-emerald-900 underline pt-1"
            >
              <span>{t.navGoogleMaps}</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </InfoWindow>
      )}
    </>
  );
};

const MapViewportController: React.FC<{
  points: Array<{ lat: number; lng: number }>;
}> = ({ points }) => {
  const map = useMap();

  useEffect(() => {
    if (!map) return;
    if (points.length === 0) {
      map.setCenter(DEFAULT_CENTER);
      map.setZoom(6);
      return;
    }
    if (points.length === 1) {
      map.setCenter(points[0]);
      map.setZoom(12);
      return;
    }
    const bounds = new google.maps.LatLngBounds();
    for (const p of points) {
      bounds.extend(p);
    }
    map.fitBounds(bounds, 48);
  }, [map, points]);

  return null;
};

const AdminLocationsMapInner: React.FC<{
  users: UserProfile[];
  t: TranslationDict;
}> = ({ users, t }) => {
  const apiStatus = useApiLoadingStatus();
  const [districtFilter, setDistrictFilter] = useState<string>('all');
  const [villageFilter, setVillageFilter] = useState<string>('all');
  const [selectedUserId, setSelectedUserId] = useState<string | null>(null);

  useEffect(() => {
    if (apiStatus === APILoadingStatus.AUTH_FAILURE) {
      window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
    }
  }, [apiStatus]);

  const districts = useMemo(() => {
    const set = new Set<string>();
    for (const u of users) {
      if (u.district && u.district.trim()) set.add(u.district.trim());
    }
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [users]);

  const villages = useMemo(() => {
    const set = new Set<string>();
    for (const u of users) {
      if (districtFilter !== 'all' && u.district.trim() !== districtFilter) continue;
      if (u.village && u.village.trim()) set.add(u.village.trim());
    }
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [users, districtFilter]);

  const filteredUsers = useMemo(() => {
    return users.filter((u) => {
      if (districtFilter !== 'all' && u.district.trim() !== districtFilter) return false;
      if (villageFilter !== 'all' && u.village.trim() !== villageFilter) return false;
      return true;
    });
  }, [users, districtFilter, villageFilter]);

  const mappedUsers = useMemo(() => filteredUsers.filter(hasValidCoordinates), [filteredUsers]);

  const mapPoints = useMemo(
    () => mappedUsers.map((u) => ({ lat: u.latitude, lng: u.longitude })),
    [mappedUsers]
  );

  // Village-level user distribution (grouped by village + district + state using Record to avoid JS Map shadowing)
  const villageDistribution = useMemo(() => {
    const grouped: Record<
      string,
      {
        village: string;
        district: string;
        state: string;
        totalUsers: number;
        mappedUsers: number;
      }
    > = {};

    for (const u of filteredUsers) {
      const v = u.village?.trim() || '—';
      const d = u.district?.trim() || '—';
      const s = u.state?.trim() || '—';
      const key = `${v}__${d}__${s}`;
      if (!grouped[key]) {
        grouped[key] = { village: v, district: d, state: s, totalUsers: 0, mappedUsers: 0 };
      }
      grouped[key].totalUsers += 1;
      if (hasValidCoordinates(u)) {
        grouped[key].mappedUsers += 1;
      }
    }

    return Object.values(grouped).sort((a, b) => b.totalUsers - a.totalUsers);
  }, [filteredUsers]);

  const handleDistrictChange = useCallback((nextDistrict: string) => {
    setDistrictFilter(nextDistrict);
    setVillageFilter('all');
    setSelectedUserId(null);
  }, []);

  const handleVillageChange = useCallback((nextVillage: string) => {
    setVillageFilter(nextVillage);
    setSelectedUserId(null);
  }, []);

  return (
    <div className="space-y-6">
      {/* Header & Filters */}
      <div className="bg-white border border-emerald-200 rounded-2xl p-5 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-emerald-700" />
              <span>{t.allUsersLocationsTitle}</span>
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 mt-0.5">{t.allUsersLocationsDesc}</p>
          </div>

          <div className="flex flex-col sm:flex-row gap-2.5 shrink-0">
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-slate-500 shrink-0" />
              <select
                value={districtFilter}
                onChange={(e) => handleDistrictChange(e.target.value)}
                aria-label={t.filterByDistrictLabel}
                className="min-h-[42px] px-3 py-1.5 rounded-xl border border-slate-300 bg-white text-sm font-medium text-slate-800"
              >
                <option value="all">{t.allDistrictsOption}</option>
                {districts.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>

            <select
              value={villageFilter}
              onChange={(e) => handleVillageChange(e.target.value)}
              aria-label={t.filterByVillageLabel}
              className="min-h-[42px] px-3 py-1.5 rounded-xl border border-slate-300 bg-white text-sm font-medium text-slate-800"
            >
              <option value="all">{t.allVillagesOption}</option>
              {villages.map((v) => (
                <option key={v} value={v}>
                  {v}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Summary KPI line */}
        <div className="flex flex-wrap gap-3 text-xs font-semibold text-slate-700">
          <span className="px-3 py-1.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-900">
            {t.mappedLocationsCountLabel}: {mappedUsers.length} / {filteredUsers.length}
          </span>
          <span className="px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-slate-800">
            {t.villageDistributionTitle}: {villageDistribution.length}
          </span>
        </div>

        {/* Interactive Google Map */}
        <div className="w-full h-[340px] sm:h-[420px] rounded-xl overflow-hidden border border-emerald-200 relative bg-emerald-50">
          {!MAPS_API_KEY || apiStatus === APILoadingStatus.FAILED || apiStatus === APILoadingStatus.AUTH_FAILURE ? (
            <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-sm text-slate-700">
              <MapPin className="w-8 h-8 text-emerald-700 mb-2" />
              <p className="font-semibold">Unable to load Google Maps view.</p>
              <p className="text-xs text-slate-500 mt-1">
                Please verify the configured Google Maps API key or quota.
              </p>
            </div>
          ) : (
            <GoogleMap
              defaultCenter={DEFAULT_CENTER}
              defaultZoom={6}
              mapId="DEMO_MAP_ID"
              gestureHandling="greedy"
              internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
              onClick={() => setSelectedUserId(null)}
              style={{ width: '100%', height: '100%' }}
            >
              <MapViewportController points={mapPoints} />
              {mappedUsers.map((u) => (
                <UserLocationMarker
                  key={u.id}
                  user={u}
                  isSelected={selectedUserId === u.id}
                  onSelect={(id) => setSelectedUserId(id)}
                  onClose={() => setSelectedUserId(null)}
                  t={t}
                />
              ))}
            </GoogleMap>
          )}
        </div>

        {mappedUsers.length === 0 && (
          <div className="text-xs sm:text-sm text-slate-600 bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-center">
            {t.noMappedUsersMessage}
          </div>
        )}
      </div>

      {/* Village-Level User Distribution */}
      <div className="bg-white border border-emerald-200 rounded-2xl overflow-hidden">
        <div className="px-5 py-4 border-b border-emerald-100 flex items-center gap-2">
          <Users className="w-5 h-5 text-emerald-700" />
          <h4 className="text-base sm:text-lg font-bold text-slate-900">
            {t.villageDistributionTitle}
          </h4>
        </div>
        {villageDistribution.length === 0 ? (
          <div className="p-6 text-center text-sm text-slate-600">{t.noMappedUsersMessage}</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-emerald-50/70 text-slate-700 font-semibold border-b border-emerald-100">
                <tr>
                  <th className="px-5 py-3">{t.villageLabel}</th>
                  <th className="px-5 py-3">{t.districtLabel}</th>
                  <th className="px-5 py-3">{t.stateLabel}</th>
                  <th className="px-5 py-3 text-right">{t.statFarmers}</th>
                  <th className="px-5 py-3 text-right">{t.mappedLocationsCountLabel}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {villageDistribution.map((row) => (
                  <tr
                    key={`${row.village}-${row.district}-${row.state}`}
                    className="hover:bg-emerald-50/30"
                  >
                    <td className="px-5 py-3 font-semibold text-slate-900">{row.village}</td>
                    <td className="px-5 py-3 text-slate-700">{row.district}</td>
                    <td className="px-5 py-3 text-slate-700">{row.state}</td>
                    <td className="px-5 py-3 text-right font-mono tabular-nums font-semibold text-emerald-900">
                      {row.totalUsers}
                    </td>
                    <td className="px-5 py-3 text-right font-mono tabular-nums text-slate-700">
                      {row.mappedUsers}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export const AdminUserLocationsMap: React.FC<AdminUserLocationsMapProps> = ({
  users,
  language,
  t,
}) => {
  return (
    <APIProvider
      apiKey={MAPS_API_KEY}
      language={language}
      region="IN"
      libraries={['marker']}
    >
      <AdminLocationsMapInner users={users} t={t} />
    </APIProvider>
  );
};
