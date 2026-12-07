import React, { useCallback, useEffect, useState } from 'react';
import {
  CheckCircle2,
  Edit3,
  Eye,
  EyeOff,
  Landmark,
  Plus,
  Trash2,
  Upload,
} from 'lucide-react';
import { LANGUAGE_NAMES, type TranslationDict } from '../i18n/translations';
import type { Language, LegendLocaleContent, LegendProfile, LegendTimelineEvent } from '../types';

interface AdminLegendsManagerProps {
  token: string;
  t: TranslationDict;
  onRefreshAll: () => void;
}

function emptyLocaleContent(): LegendLocaleContent {
  return {
    name: '',
    title: '',
    eraOrLifespan: '',
    shortIntro: '',
    fullBackground: '',
    educationAndCareer: '',
    majorAchievements: [],
    agricultureContributions: [],
    ruralDevelopmentContributions: [],
    schemesAndInitiatives: [],
    timeline: [],
    legacyAndLessons: '',
    sources: [],
  };
}

function arrayToLines(arr: string[]): string {
  return arr.join('\n');
}

function linesToArray(text: string): string[] {
  return text
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);
}

export const AdminLegendsManager: React.FC<AdminLegendsManagerProps> = ({
  token,
  t,
  onRefreshAll,
}) => {
  const [legends, setLegends] = useState<LegendProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [statusMessage, setStatusMessage] = useState('');

  // Form visibility & mode
  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editLangTab, setEditLangTab] = useState<Language>('mr');

  // Shared metadata
  const [photoUrl, setPhotoUrl] = useState('');
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [isFeatured, setIsFeatured] = useState(false);
  const [isPublished, setIsPublished] = useState(true);
  const [sortOrder, setSortOrder] = useState(10);
  const [saving, setSaving] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  // Per-language data
  const [translations, setTranslations] = useState<Record<Language, LegendLocaleContent>>({
    mr: emptyLocaleContent(),
    hi: emptyLocaleContent(),
    en: emptyLocaleContent(),
  });

  const loadLegends = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/admin/legends', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to load legends');
      setLegends(Array.isArray(data.legends) ? data.legends : []);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Unable to load legends');
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    void loadLegends();
  }, [loadLegends]);

  function openCreateForm() {
    setEditingId(null);
    setPhotoUrl('');
    setIsFeatured(false);
    setIsPublished(true);
    setSortOrder(legends.length + 1);
    setTranslations({
      mr: emptyLocaleContent(),
      hi: emptyLocaleContent(),
      en: emptyLocaleContent(),
    });
    setEditLangTab('mr');
    setError('');
    setStatusMessage('');
    setFormOpen(true);
  }

  function openEditForm(legend: LegendProfile) {
    setEditingId(legend.id);
    setPhotoUrl(legend.photoUrl);
    setIsFeatured(legend.isFeatured);
    setIsPublished(legend.isPublished);
    setSortOrder(legend.sortOrder);
    setTranslations({
      mr: { ...emptyLocaleContent(), ...legend.translations.mr },
      hi: { ...emptyLocaleContent(), ...legend.translations.hi },
      en: { ...emptyLocaleContent(), ...legend.translations.en },
    });
    setEditLangTab('mr');
    setError('');
    setStatusMessage('');
    setFormOpen(true);
  }

  function updateLocaleField<K extends keyof LegendLocaleContent>(
    lang: Language,
    field: K,
    value: LegendLocaleContent[K]
  ) {
    setTranslations((prev) => ({
      ...prev,
      [lang]: {
        ...prev[lang],
        [field]: value,
      },
    }));
  }

  function addMilestone(lang: Language) {
    setTranslations((prev) => ({
      ...prev,
      [lang]: {
        ...prev[lang],
        timeline: [...prev[lang].timeline, { year: '', title: '', description: '' }],
      },
    }));
  }

  function updateMilestone(
    lang: Language,
    index: number,
    field: keyof LegendTimelineEvent,
    value: string
  ) {
    setTranslations((prev) => {
      const next = [...prev[lang].timeline];
      next[index] = { ...next[index], [field]: value };
      return {
        ...prev,
        [lang]: {
          ...prev[lang],
          timeline: next,
        },
      };
    });
  }

  function removeMilestone(lang: Language, index: number) {
    setTranslations((prev) => ({
      ...prev,
      [lang]: {
        ...prev[lang],
        timeline: prev[lang].timeline.filter((_, i) => i !== index),
      },
    }));
  }

  async function handlePhotoUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingPhoto(true);
    setError('');
    try {
      const formData = new FormData();
      formData.append('file', file);
      const res = await fetch('/api/upload', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Photo upload failed');
      setPhotoUrl(data.url);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Unable to upload photograph');
    } finally {
      setUploadingPhoto(false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setStatusMessage('');
    setSaving(true);
    try {
      const endpoint = editingId ? `/api/legends/${editingId}` : '/api/legends';
      const method = editingId ? 'PATCH' : 'POST';
      const res = await fetch(endpoint, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          photoUrl,
          isFeatured,
          isPublished,
          sortOrder,
          translations,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to save profile');
      setFormOpen(false);
      setEditingId(null);
      setStatusMessage(t.saveLegendBtn);
      await loadLegends();
      onRefreshAll();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to save legend profile');
    } finally {
      setSaving(false);
    }
  }

  async function handleTogglePublish(legend: LegendProfile) {
    setError('');
    setStatusMessage('');
    try {
      const res = await fetch(`/api/legends/${legend.id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ isPublished: !legend.isPublished }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Could not update publish status');
      await loadLegends();
      onRefreshAll();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Status update failed');
    }
  }

  async function handleDelete(id: string) {
    setError('');
    setStatusMessage('');
    try {
      const res = await fetch(`/api/legends/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Delete failed');
      setConfirmDeleteId(null);
      if (editingId === id) {
        setFormOpen(false);
        setEditingId(null);
      }
      await loadLegends();
      onRefreshAll();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Could not delete profile');
    }
  }

  const activeLocale = translations[editLangTab];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white border border-emerald-200 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h3 className="text-lg sm:text-xl font-bold text-slate-900 flex items-center gap-2">
            <Landmark className="w-5 h-5 text-emerald-700" />
            <span>{t.adminLegendsTitle}</span>
          </h3>
          <p className="text-xs sm:text-sm text-slate-600">{t.adminLegendsDesc}</p>
        </div>

        <button
          type="button"
          onClick={openCreateForm}
          className="min-h-[44px] px-5 py-2 bg-emerald-700 hover:bg-emerald-800 text-white font-semibold rounded-xl text-sm inline-flex items-center gap-2 whitespace-nowrap shrink-0 transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>{t.addNewLegendBtn}</span>
        </button>
      </div>

      {error && (
        <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-800 text-sm font-medium">
          {error}
        </div>
      )}
      {statusMessage && (
        <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-sm font-medium flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-700" />
          <span>{statusMessage}</span>
        </div>
      )}

      {/* Create / Edit Modal-Style Card */}
      {formOpen && (
        <form
          onSubmit={handleSubmit}
          className="bg-white border border-emerald-300 rounded-2xl p-6 space-y-6 shadow-sm"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-emerald-100 pb-4">
            <h4 className="text-lg font-bold text-slate-900">
              {editingId ? t.editLegendTitle : t.createLegendTitle}
            </h4>
            <button
              type="button"
              onClick={() => setFormOpen(false)}
              className="min-h-[38px] px-4 py-1.5 rounded-xl border border-slate-300 hover:bg-slate-50 text-xs font-semibold text-slate-700"
            >
              {t.cancelEditBtn}
            </button>
          </div>

          {/* Photo Upload + Display Options */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-[#FBF9F5] border border-stone-200 rounded-2xl p-4 sm:p-5">
            <div className="lg:col-span-4 flex flex-col items-center justify-center gap-3">
              <div className="w-40 h-48 rounded-xl overflow-hidden border border-stone-300 bg-white flex items-center justify-center">
                {photoUrl ? (
                  <img
                    src={photoUrl}
                    alt="Legend portrait preview"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <span className="text-xs text-slate-400 px-3 text-center">No photograph selected</span>
                )}
              </div>
            </div>

            <div className="lg:col-span-8 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  {t.uploadLegendPhotoLabel}
                </label>
                <div className="flex flex-col sm:flex-row gap-2.5">
                  <label className="min-h-[42px] px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap">
                    <Upload className="w-4 h-4" />
                    <span>{uploadingPhoto ? t.loadingText : t.uploadLegendPhotoLabel}</span>
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      onChange={handlePhotoUpload}
                      className="hidden"
                    />
                  </label>
                  <input
                    type="text"
                    required
                    value={photoUrl}
                    onChange={(e) => setPhotoUrl(e.target.value)}
                    placeholder="/api/uploads/... or /assets/aistudio/..."
                    className="flex-1 min-h-[42px] px-3.5 py-2 rounded-xl border border-slate-300 bg-white text-xs font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                <label className="flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-800 bg-white border border-stone-200 rounded-xl px-3 py-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isFeatured}
                    onChange={(e) => setIsFeatured(e.target.checked)}
                    className="rounded border-slate-300 text-emerald-700 focus:ring-emerald-600"
                  />
                  <span>{t.legendFeaturedToggleLabel}</span>
                </label>

                <label className="flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-800 bg-white border border-stone-200 rounded-xl px-3 py-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isPublished}
                    onChange={(e) => setIsPublished(e.target.checked)}
                    className="rounded border-slate-300 text-emerald-700 focus:ring-emerald-600"
                  />
                  <span>{t.legendPublishedToggleLabel}</span>
                </label>

                <div className="bg-white border border-stone-200 rounded-xl px-3 py-2 flex items-center justify-between gap-2">
                  <label className="text-xs font-semibold text-slate-700">
                    {t.legendSortOrderLabel}
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={999}
                    value={sortOrder}
                    onChange={(e) => setSortOrder(Number(e.target.value) || 0)}
                    className="w-16 px-2 py-1 rounded-lg border border-slate-300 text-xs font-mono text-right"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* 3-Language Editor Tabs */}
          <div className="space-y-4">
            <div className="flex flex-wrap gap-1.5 p-1 bg-emerald-50 border border-emerald-200 rounded-xl w-fit">
              {(['mr', 'hi', 'en'] as Language[]).map((lang) => (
                <button
                  key={lang}
                  type="button"
                  onClick={() => setEditLangTab(lang)}
                  className={`min-h-[38px] px-4 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors ${
                    editLangTab === lang
                      ? 'bg-emerald-700 text-white'
                      : 'text-slate-700 hover:bg-emerald-100/70'
                  }`}
                >
                  {LANGUAGE_NAMES[lang]}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {t.legendNameLabel} ({LANGUAGE_NAMES[editLangTab]}) *
                </label>
                <input
                  type="text"
                  required
                  value={activeLocale.name}
                  onChange={(e) => updateLocaleField(editLangTab, 'name', e.target.value)}
                  className="w-full min-h-[42px] px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {t.legendTitleLabel} ({LANGUAGE_NAMES[editLangTab]}) *
                </label>
                <input
                  type="text"
                  required
                  value={activeLocale.title}
                  onChange={(e) => updateLocaleField(editLangTab, 'title', e.target.value)}
                  className="w-full min-h-[42px] px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {t.legendEraLabel} ({LANGUAGE_NAMES[editLangTab]})
                </label>
                <input
                  type="text"
                  value={activeLocale.eraOrLifespan}
                  onChange={(e) => updateLocaleField(editLangTab, 'eraOrLifespan', e.target.value)}
                  className="w-full min-h-[42px] px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {t.legendShortIntroLabel} ({LANGUAGE_NAMES[editLangTab]})
                </label>
                <input
                  type="text"
                  value={activeLocale.shortIntro}
                  onChange={(e) => updateLocaleField(editLangTab, 'shortIntro', e.target.value)}
                  className="w-full min-h-[42px] px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {t.bioBackgroundTitle} ({LANGUAGE_NAMES[editLangTab]})
                </label>
                <textarea
                  rows={4}
                  value={activeLocale.fullBackground}
                  onChange={(e) => updateLocaleField(editLangTab, 'fullBackground', e.target.value)}
                  className="w-full p-3 rounded-xl border border-slate-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {t.bioEducationCareerTitle} ({LANGUAGE_NAMES[editLangTab]})
                </label>
                <textarea
                  rows={4}
                  value={activeLocale.educationAndCareer}
                  onChange={(e) =>
                    updateLocaleField(editLangTab, 'educationAndCareer', e.target.value)
                  }
                  className="w-full p-3 rounded-xl border border-slate-300 text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {t.bioMajorAchievementsTitle} —{' '}
                  <span className="font-normal text-slate-500">{t.legendAchievementsHint}</span>
                </label>
                <textarea
                  rows={4}
                  value={arrayToLines(activeLocale.majorAchievements)}
                  onChange={(e) =>
                    updateLocaleField(
                      editLangTab,
                      'majorAchievements',
                      linesToArray(e.target.value)
                    )
                  }
                  className="w-full p-3 rounded-xl border border-slate-300 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {t.bioAgricultureContribTitle} —{' '}
                  <span className="font-normal text-slate-500">{t.legendAchievementsHint}</span>
                </label>
                <textarea
                  rows={4}
                  value={arrayToLines(activeLocale.agricultureContributions)}
                  onChange={(e) =>
                    updateLocaleField(
                      editLangTab,
                      'agricultureContributions',
                      linesToArray(e.target.value)
                    )
                  }
                  className="w-full p-3 rounded-xl border border-slate-300 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {t.bioRuralDevContribTitle} —{' '}
                  <span className="font-normal text-slate-500">{t.legendAchievementsHint}</span>
                </label>
                <textarea
                  rows={4}
                  value={arrayToLines(activeLocale.ruralDevelopmentContributions)}
                  onChange={(e) =>
                    updateLocaleField(
                      editLangTab,
                      'ruralDevelopmentContributions',
                      linesToArray(e.target.value)
                    )
                  }
                  className="w-full p-3 rounded-xl border border-slate-300 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {t.bioSchemesInitiativesTitle} —{' '}
                  <span className="font-normal text-slate-500">{t.legendAchievementsHint}</span>
                </label>
                <textarea
                  rows={4}
                  value={arrayToLines(activeLocale.schemesAndInitiatives)}
                  onChange={(e) =>
                    updateLocaleField(
                      editLangTab,
                      'schemesAndInitiatives',
                      linesToArray(e.target.value)
                    )
                  }
                  className="w-full p-3 rounded-xl border border-slate-300 text-sm"
                />
              </div>
            </div>

            {/* Historical Events Timeline Builder */}
            <div className="bg-[#FBF9F5] border border-stone-200 rounded-xl p-4 space-y-3">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <div className="text-sm font-bold text-slate-900">
                    {t.bioTimelineTitle} ({LANGUAGE_NAMES[editLangTab]})
                  </div>
                  <div className="text-xs text-slate-500">{t.legendTimelineHint}</div>
                </div>
                <button
                  type="button"
                  onClick={() => addMilestone(editLangTab)}
                  className="min-h-[38px] px-3.5 py-1.5 rounded-xl bg-white border border-emerald-300 hover:bg-emerald-50 text-emerald-900 text-xs font-semibold inline-flex items-center gap-1.5"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>{t.addMilestoneBtn}</span>
                </button>
              </div>

              {activeLocale.timeline.map((ev, idx) => (
                <div
                  key={idx}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 bg-white border border-stone-200 rounded-xl p-3"
                >
                  <input
                    type="text"
                    value={ev.year}
                    onChange={(e) => updateMilestone(editLangTab, idx, 'year', e.target.value)}
                    placeholder={t.milestoneYearLabel}
                    className="sm:col-span-2 min-h-[38px] px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs font-mono"
                  />
                  <input
                    type="text"
                    value={ev.title}
                    onChange={(e) => updateMilestone(editLangTab, idx, 'title', e.target.value)}
                    placeholder={t.milestoneTitleLabel}
                    className="sm:col-span-4 min-h-[38px] px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs"
                  />
                  <input
                    type="text"
                    value={ev.description}
                    onChange={(e) =>
                      updateMilestone(editLangTab, idx, 'description', e.target.value)
                    }
                    placeholder={t.milestoneDescLabel}
                    className="sm:col-span-5 min-h-[38px] px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs"
                  />
                  <button
                    type="button"
                    onClick={() => removeMilestone(editLangTab, idx)}
                    className="sm:col-span-1 min-h-[38px] rounded-lg border border-red-200 hover:bg-red-50 text-red-700 flex items-center justify-center"
                    aria-label="Remove milestone"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {t.bioLegacyLessonsTitle} ({LANGUAGE_NAMES[editLangTab]})
                </label>
                <textarea
                  rows={3}
                  value={activeLocale.legacyAndLessons}
                  onChange={(e) =>
                    updateLocaleField(editLangTab, 'legacyAndLessons', e.target.value)
                  }
                  className="w-full p-3 rounded-xl border border-slate-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {t.bioSourcesTitle} —{' '}
                  <span className="font-normal text-slate-500">{t.legendAchievementsHint}</span>
                </label>
                <textarea
                  rows={3}
                  value={arrayToLines(activeLocale.sources)}
                  onChange={(e) =>
                    updateLocaleField(editLangTab, 'sources', linesToArray(e.target.value))
                  }
                  className="w-full p-3 rounded-xl border border-slate-300 text-sm"
                />
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-emerald-100">
            <button
              type="submit"
              disabled={saving || uploadingPhoto}
              className="min-h-[46px] px-6 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-semibold rounded-xl text-sm transition-colors disabled:opacity-60"
            >
              {saving ? t.loadingText : t.saveLegendBtn}
            </button>
            <button
              type="button"
              onClick={() => setFormOpen(false)}
              className="min-h-[46px] px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold rounded-xl text-sm transition-colors"
            >
              {t.cancelEditBtn}
            </button>
          </div>
        </form>
      )}

      {/* Existing Personalities List */}
      {loading ? (
        <div className="bg-white border border-emerald-200 rounded-2xl p-8 text-center text-sm text-slate-600">
          {t.loadingText}
        </div>
      ) : (
        <div className="space-y-3">
          {legends.map((legend) => (
            <div
              key={legend.id}
              className="bg-white border border-emerald-200 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="flex items-center gap-4 min-w-0">
                <img
                  src={legend.photoUrl}
                  alt={legend.translations.en.name}
                  referrerPolicy="no-referrer"
                  className="w-14 h-16 rounded-xl object-cover object-top border border-stone-200 bg-[#F5F2E8] shrink-0"
                />
                <div className="min-w-0 space-y-1">
                  <div className="text-xs text-slate-500 flex flex-wrap items-center gap-2">
                    <span className="font-mono tabular-nums">#{legend.sortOrder}</span>
                    <span aria-hidden="true">·</span>
                    <span
                      className={`font-semibold ${
                        legend.isPublished ? 'text-emerald-700' : 'text-amber-700'
                      }`}
                    >
                      {legend.isPublished ? t.legendPublishedBadge : t.legendDraftBadge}
                    </span>
                    {legend.isFeatured && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-semibold text-emerald-900">
                          {t.legendsFeaturedLabel}
                        </span>
                      </>
                    )}
                  </div>
                  <div className="text-base font-bold text-slate-900 truncate">
                    {legend.translations.mr.name}
                  </div>
                  <div className="text-xs text-slate-600 truncate">
                    {legend.translations.en.name} — {legend.translations.en.title}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => openEditForm(legend)}
                  className="min-h-[40px] px-3.5 py-1.5 rounded-xl border border-emerald-300 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 text-xs font-semibold inline-flex items-center gap-1.5"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>{t.editLegendTitle.split(' ')[0]}</span>
                </button>

                <button
                  type="button"
                  onClick={() => void handleTogglePublish(legend)}
                  className="min-h-[40px] px-3.5 py-1.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-xs font-semibold inline-flex items-center gap-1.5"
                >
                  {legend.isPublished ? (
                    <>
                      <EyeOff className="w-3.5 h-3.5" />
                      <span>{t.unpublishBtn}</span>
                    </>
                  ) : (
                    <>
                      <Eye className="w-3.5 h-3.5" />
                      <span>{t.publishBtn}</span>
                    </>
                  )}
                </button>

                {confirmDeleteId === legend.id ? (
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => void handleDelete(legend.id)}
                      className="min-h-[40px] px-3 py-1.5 rounded-xl bg-red-700 hover:bg-red-800 text-white text-xs font-semibold"
                    >
                      Confirm
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(null)}
                      className="min-h-[40px] px-3 py-1.5 rounded-xl border border-slate-300 text-slate-700 text-xs font-semibold"
                    >
                      {t.cancelEditBtn}
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteId(legend.id)}
                    className="min-h-[40px] px-3 py-1.5 rounded-xl border border-red-200 hover:bg-red-50 text-red-700 text-xs font-semibold inline-flex items-center gap-1"
                    aria-label="Delete personality"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
