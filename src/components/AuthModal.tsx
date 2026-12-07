import React, { useEffect, useState } from 'react';
import { signInWithPopup } from 'firebase/auth';
import { KeyRound, Loader2, Lock, MapPin, Phone, ShieldCheck, User, UserPlus, X } from 'lucide-react';
import type { TranslationDict } from '../i18n/translations';
import { auth, googleAuthProvider } from '../lib/firebase';
import type { Language, UserProfile } from '../types';
import { GoogleMapsLocationPicker, type SelectedMapLocation } from './GoogleMapsLocationPicker';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTab?: 'login' | 'register' | 'admin';
  language: Language;
  t: TranslationDict;
  onAuthenticated: (token: string, user: UserProfile) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  initialTab = 'login',
  language,
  t,
  onAuthenticated,
}) => {
  const [tab, setTab] = useState<'login' | 'register' | 'admin'>(initialTab);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Farmer login
  const [loginMobile, setLoginMobile] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  // Farmer register
  const [regName, setRegName] = useState('');
  const [regMobile, setRegMobile] = useState('');
  const [regVillage, setRegVillage] = useState('');
  const [regDistrict, setRegDistrict] = useState('');
  const [regState, setRegState] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [selectedMapLocation, setSelectedMapLocation] = useState<SelectedMapLocation | null>(null);
  const [mapPickerOpen, setMapPickerOpen] = useState(false);

  // Admin login / claim
  const [adminStatus, setAdminStatus] = useState<{ envConfigured: boolean; claimed: boolean } | null>(null);
  const [adminIdentifier, setAdminIdentifier] = useState('admin');
  const [adminPasscode, setAdminPasscode] = useState('');
  const [adminName, setAdminName] = useState('Gramvikas Admin');

  useEffect(() => {
    setTab(initialTab);
    setError('');
  }, [initialTab, isOpen]);

  useEffect(() => {
    if (!isOpen || tab !== 'admin') return;
    fetch('/api/auth/admin-status')
      .then((r) => r.json())
      .then((data) => setAdminStatus(data))
      .catch(() => setAdminStatus({ envConfigured: false, claimed: true }));
  }, [isOpen, tab]);

  if (!isOpen) return null;

  async function handleFarmerLogin(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mobile: loginMobile,
          password: loginPassword,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Login failed');
      onAuthenticated(data.token, data.user);
      onClose();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Login failed');
    } finally {
      setLoading(false);
    }
  }

  async function handleFarmerRegister(e: React.FormEvent) {
    e.preventDefault();
    setError('');

    if (!selectedMapLocation) {
      setError(t.locationRequiredError);
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: regName,
          mobile: regMobile,
          village: regVillage,
          district: regDistrict,
          state: regState,
          latitude: selectedMapLocation.latitude,
          longitude: selectedMapLocation.longitude,
          password: regPassword,
          preferredLanguage: language,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Registration failed');
      onAuthenticated(data.token, data.user);
      onClose();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Registration failed');
    } finally {
      setLoading(false);
    }
  }

  async function handleGoogleSignIn() {
    setError('');
    setLoading(true);
    try {
      const credential = await signInWithPopup(auth, googleAuthProvider);
      const idToken = await credential.user.getIdToken();
      const res = await fetch('/api/auth/google', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idToken, preferredLanguage: language }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Google sign-in failed');
      onAuthenticated(data.token, data.user);
      onClose();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Google sign-in failed');
    } finally {
      setLoading(false);
    }
  }

  async function handleAdminLogin(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch('/api/auth/admin-login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          identifier: adminIdentifier,
          passcode: adminPasscode,
          preferredLanguage: language,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Admin login failed');
      onAuthenticated(data.token, data.user);
      onClose();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Admin login failed');
    } finally {
      setLoading(false);
    }
  }

  async function handleAdminClaim(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch('/api/auth/admin-claim', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: adminName,
          passcode: adminPasscode,
          preferredLanguage: language,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Admin setup failed');
      onAuthenticated(data.token, data.user);
      onClose();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Admin setup failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white border border-emerald-200 rounded-2xl w-full max-w-lg shadow-xl overflow-hidden my-auto">
        <div className="flex items-center justify-between px-6 py-4 bg-emerald-50/70 border-b border-emerald-100">
          <h2 className="text-lg font-bold text-slate-900">{t.authModalTitle}</h2>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl text-slate-600 hover:bg-emerald-100 hover:text-slate-900 transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Role / Mode Tabs */}
        <div className="grid grid-cols-3 gap-1 p-2 bg-emerald-50/50 border-b border-emerald-100">
          <button
            type="button"
            onClick={() => {
              setTab('login');
              setError('');
            }}
            className={`min-h-[44px] px-3 py-2 text-xs sm:text-sm font-semibold rounded-xl transition-colors flex items-center justify-center gap-1.5 whitespace-nowrap ${
              tab === 'login'
                ? 'bg-emerald-700 text-white shadow-xs'
                : 'text-slate-700 hover:bg-emerald-100/70'
            }`}
          >
            <User className="w-4 h-4 shrink-0" />
            <span className="truncate">{t.tabFarmerLogin}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setTab('register');
              setError('');
            }}
            className={`min-h-[44px] px-3 py-2 text-xs sm:text-sm font-semibold rounded-xl transition-colors flex items-center justify-center gap-1.5 whitespace-nowrap ${
              tab === 'register'
                ? 'bg-emerald-700 text-white shadow-xs'
                : 'text-slate-700 hover:bg-emerald-100/70'
            }`}
          >
            <UserPlus className="w-4 h-4 shrink-0" />
            <span className="truncate">{t.tabFarmerRegister}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setTab('admin');
              setError('');
            }}
            className={`min-h-[44px] px-3 py-2 text-xs sm:text-sm font-semibold rounded-xl transition-colors flex items-center justify-center gap-1.5 whitespace-nowrap ${
              tab === 'admin'
                ? 'bg-slate-900 text-white shadow-xs'
                : 'text-slate-700 hover:bg-emerald-100/70'
            }`}
          >
            <ShieldCheck className="w-4 h-4 shrink-0" />
            <span className="truncate">{t.tabAdminLogin}</span>
          </button>
        </div>

        <div className="p-6">
          {error && (
            <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-red-800 text-sm font-medium">
              {error}
            </div>
          )}

          {/* TAB 1: FARMER LOGIN */}
          {tab === 'login' && (
            <form onSubmit={handleFarmerLogin} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                  {t.mobileLabel}
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="tel"
                    inputMode="numeric"
                    required
                    value={loginMobile}
                    onChange={(e) => setLoginMobile(e.target.value)}
                    placeholder="9876543210"
                    className="w-full min-h-[46px] pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-200 outline-none text-base font-mono-nums"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                  {t.passwordLabel}
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    required
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    className="w-full min-h-[46px] pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-200 outline-none text-base"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full min-h-[48px] bg-emerald-700 hover:bg-emerald-800 text-white font-semibold rounded-xl text-base transition-colors inline-flex items-center justify-center gap-2 disabled:opacity-60"
              >
                {loading && <Loader2 className="w-4 h-4 animate-spin" />}
                <span>{loading ? t.loadingText : t.signInBtn}</span>
              </button>

              <div className="relative py-2 flex items-center">
                <div className="grow border-t border-slate-200" />
                <span className="px-3 text-xs text-slate-500">{t.orContinueGoogle}</span>
                <div className="grow border-t border-slate-200" />
              </div>

              <button
                type="button"
                disabled={loading}
                onClick={handleGoogleSignIn}
                className="w-full min-h-[46px] border border-slate-300 hover:bg-slate-50 text-slate-800 font-semibold rounded-xl text-sm transition-colors"
              >
                {t.googleSignInBtn}
              </button>
            </form>
          )}

          {/* TAB 2: FARMER REGISTRATION */}
          {tab === 'register' && (
            <form onSubmit={handleFarmerRegister} className="space-y-3.5">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">
                  {t.fullNameLabel}
                </label>
                <input
                  type="text"
                  required
                  minLength={2}
                  value={regName}
                  onChange={(e) => setRegName(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-300 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-200 outline-none text-base"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">
                  {t.mobileLabel}
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="tel"
                    inputMode="numeric"
                    required
                    value={regMobile}
                    onChange={(e) => setRegMobile(e.target.value)}
                    placeholder="9876543210"
                    className="w-full min-h-[44px] pl-10 pr-4 py-2 rounded-xl border border-slate-300 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-200 outline-none text-base font-mono-nums"
                  />
                </div>
              </div>

              {/* Compulsory Google Maps Location Selection */}
              <div className="p-3.5 rounded-xl border border-emerald-200 bg-emerald-50/50 space-y-2.5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="text-xs font-semibold text-slate-800 flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-emerald-700 shrink-0" />
                    <span>
                      {selectedMapLocation ? t.locationConfirmedLabel : t.selectLocationOnMapsBtn}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setError('');
                      setMapPickerOpen(true);
                    }}
                    className="min-h-[40px] px-3.5 py-1.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 transition-colors"
                  >
                    <MapPin className="w-3.5 h-3.5" />
                    <span>
                      {selectedMapLocation ? t.changeLocationOnMapsBtn : t.selectLocationOnMapsBtn}
                    </span>
                  </button>
                </div>

                {selectedMapLocation ? (
                  <div className="text-xs text-emerald-950 bg-white border border-emerald-200 rounded-lg px-3 py-2 flex flex-wrap items-center justify-between gap-2">
                    <span className="font-semibold">
                      {regVillage}, {regDistrict}, {regState}
                    </span>
                    <span className="font-mono text-slate-600 tabular-nums">
                      {selectedMapLocation.latitude.toFixed(5)},{' '}
                      {selectedMapLocation.longitude.toFixed(5)}
                    </span>
                  </div>
                ) : (
                  <p className="text-xs text-slate-600">{t.locationRequiredError}</p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">
                    {t.villageLabel}
                  </label>
                  <input
                    type="text"
                    required
                    value={regVillage}
                    onChange={(e) => setRegVillage(e.target.value)}
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-300 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-200 outline-none text-base"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">
                    {t.districtLabel}
                  </label>
                  <input
                    type="text"
                    required
                    value={regDistrict}
                    onChange={(e) => setRegDistrict(e.target.value)}
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-300 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-200 outline-none text-base"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">
                    {t.stateLabel}
                  </label>
                  <input
                    type="text"
                    required
                    value={regState}
                    onChange={(e) => setRegState(e.target.value)}
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-300 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-200 outline-none text-base"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">
                  {t.passwordLabel}
                </label>
                <input
                  type="password"
                  required
                  minLength={6}
                  value={regPassword}
                  onChange={(e) => setRegPassword(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-300 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-200 outline-none text-base"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full min-h-[48px] bg-emerald-700 hover:bg-emerald-800 text-white font-semibold rounded-xl text-base transition-colors inline-flex items-center justify-center gap-2 disabled:opacity-60"
              >
                {loading && <Loader2 className="w-4 h-4 animate-spin" />}
                <span>{loading ? t.loadingText : t.createAccountBtn}</span>
              </button>
            </form>
          )}

          {/* TAB 3: ADMIN LOGIN / CLAIM */}
          {tab === 'admin' && (
            <div className="space-y-4">
              {adminStatus && !adminStatus.envConfigured && !adminStatus.claimed ? (
                <form onSubmit={handleAdminClaim} className="space-y-4">
                  <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-sm">
                    <p className="font-semibold mb-1">{t.adminClaimTitle}</p>
                    <p className="text-xs text-amber-800">{t.adminClaimDesc}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                      {t.fullNameLabel}
                    </label>
                    <input
                      type="text"
                      required
                      value={adminName}
                      onChange={(e) => setAdminName(e.target.value)}
                      className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-300 focus:border-emerald-600 outline-none text-base"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                      {t.adminPasscodeLabel}
                    </label>
                    <input
                      type="password"
                      required
                      minLength={8}
                      value={adminPasscode}
                      onChange={(e) => setAdminPasscode(e.target.value)}
                      placeholder="Min 8 characters"
                      className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-300 focus:border-emerald-600 outline-none text-base"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full min-h-[48px] bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-xl text-base transition-colors"
                  >
                    {loading ? t.loadingText : t.adminClaimBtn}
                  </button>
                </form>
              ) : (
                <form onSubmit={handleAdminLogin} className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                      {t.adminIdentifierLabel}
                    </label>
                    <div className="relative">
                      <KeyRound className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        required
                        value={adminIdentifier}
                        onChange={(e) => setAdminIdentifier(e.target.value)}
                        className="w-full min-h-[46px] pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 focus:border-emerald-600 outline-none text-base"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                      {t.adminPasscodeLabel}
                    </label>
                    <div className="relative">
                      <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="password"
                        required
                        value={adminPasscode}
                        onChange={(e) => setAdminPasscode(e.target.value)}
                        className="w-full min-h-[46px] pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 focus:border-emerald-600 outline-none text-base"
                      />
                    </div>
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full min-h-[48px] bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-xl text-base transition-colors"
                  >
                    {loading ? t.loadingText : t.adminLoginBtn}
                  </button>
                </form>
              )}

              <div className="relative py-2 flex items-center">
                <div className="grow border-t border-slate-200" />
                <span className="px-3 text-xs text-slate-500">{t.adminNoteGoogle}</span>
                <div className="grow border-t border-slate-200" />
              </div>

              <button
                type="button"
                disabled={loading}
                onClick={handleGoogleSignIn}
                className="w-full min-h-[46px] border border-slate-300 hover:bg-slate-50 text-slate-800 font-semibold rounded-xl text-sm transition-colors"
              >
                {t.googleSignInBtn}
              </button>
            </div>
          )}
        </div>
      </div>

      <GoogleMapsLocationPicker
        isOpen={mapPickerOpen}
        onClose={() => setMapPickerOpen(false)}
        initialLocation={selectedMapLocation}
        language={language}
        t={t}
        onConfirm={(loc) => {
          setSelectedMapLocation(loc);
          setRegVillage(loc.village);
          setRegDistrict(loc.district);
          setRegState(loc.state);
          setError('');
        }}
      />
    </div>
  );
};

interface ProfileCompleteModalProps {
  user: UserProfile;
  token: string;
  language: Language;
  t: TranslationDict;
  onUpdated: (user: UserProfile) => void;
  onClose?: () => void;
}

export const ProfileCompleteModal: React.FC<ProfileCompleteModalProps> = ({
  user,
  token,
  language,
  t,
  onUpdated,
  onClose,
}) => {
  const [name, setName] = useState(user.name);
  const [village, setVillage] = useState(user.village);
  const [district, setDistrict] = useState(user.district);
  const [state, setState] = useState(user.state);
  const [selectedMapLocation, setSelectedMapLocation] = useState<SelectedMapLocation | null>(
    typeof user.latitude === 'number' &&
      Number.isFinite(user.latitude) &&
      typeof user.longitude === 'number' &&
      Number.isFinite(user.longitude)
      ? {
          latitude: user.latitude,
          longitude: user.longitude,
          village: user.village,
          district: user.district,
          state: user.state,
        }
      : null
  );
  const [mapPickerOpen, setMapPickerOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setSaving(true);
    try {
      const res = await fetch('/api/auth/profile', {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          name,
          village,
          district,
          state,
          preferredLanguage: language,
          ...(selectedMapLocation
            ? {
                latitude: selectedMapLocation.latitude,
                longitude: selectedMapLocation.longitude,
              }
            : {}),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Could not update profile');
      onUpdated(data.user);
      onClose?.();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Save failed');
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white border border-emerald-200 rounded-2xl w-full max-w-md shadow-xl p-6 max-h-[90vh] overflow-y-auto">
        <div className="flex items-start justify-between gap-4 mb-2">
          <h2 className="text-lg font-bold text-slate-900">{t.completeProfileTitle}</h2>
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>
        <p className="text-sm text-slate-600 mb-4">{t.completeProfileDesc}</p>

        {error && (
          <div className="mb-3 p-3 rounded-xl bg-red-50 border border-red-200 text-red-800 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSave} className="space-y-3.5">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">{t.fullNameLabel}</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-300 focus:border-emerald-600 outline-none"
            />
          </div>

          {/* Update Village Location on Google Maps */}
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-3.5 space-y-2">
            <button
              type="button"
              onClick={() => setMapPickerOpen(true)}
              className="w-full min-h-[44px] px-4 py-2 bg-white hover:bg-emerald-50 border border-emerald-600 text-emerald-900 font-semibold rounded-xl text-sm inline-flex items-center justify-center gap-2 transition-colors"
            >
              <MapPin className="w-4 h-4 text-emerald-700 shrink-0" />
              <span>
                {selectedMapLocation ? t.changeLocationOnMapsBtn : t.selectLocationOnMapsBtn}
              </span>
            </button>

            {selectedMapLocation && (
              <div className="text-xs text-emerald-900 bg-white border border-emerald-200 rounded-lg px-3 py-2 flex items-center justify-between gap-2">
                <span className="font-semibold">{t.locationConfirmedLabel}</span>
                <span className="font-mono text-[11px] text-slate-600">
                  {selectedMapLocation.latitude.toFixed(5)}, {selectedMapLocation.longitude.toFixed(5)}
                </span>
              </div>
            )}
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">{t.villageLabel}</label>
            <input
              type="text"
              required
              value={village}
              onChange={(e) => setVillage(e.target.value)}
              className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-300 focus:border-emerald-600 outline-none"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">{t.districtLabel}</label>
              <input
                type="text"
                required
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-300 focus:border-emerald-600 outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">{t.stateLabel}</label>
              <input
                type="text"
                required
                value={state}
                onChange={(e) => setState(e.target.value)}
                className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-300 focus:border-emerald-600 outline-none"
              />
            </div>
          </div>
          <button
            type="submit"
            disabled={saving}
            className="w-full min-h-[48px] bg-emerald-700 hover:bg-emerald-800 text-white font-semibold rounded-xl text-base transition-colors"
          >
            {saving ? t.loadingText : t.saveProfileBtn}
          </button>
        </form>
      </div>

      <GoogleMapsLocationPicker
        isOpen={mapPickerOpen}
        onClose={() => setMapPickerOpen(false)}
        initialLocation={selectedMapLocation}
        language={language}
        t={t}
        onConfirm={(loc) => {
          setSelectedMapLocation(loc);
          setVillage(loc.village);
          setDistrict(loc.district);
          setState(loc.state);
          setError('');
        }}
      />
    </div>
  );
};
