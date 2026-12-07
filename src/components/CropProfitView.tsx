import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  BarChart3,
  Calculator,
  Calendar,
  CheckCircle2,
  Edit3,
  FileDown,
  Lock,
  PieChart,
  Plus,
  RefreshCw,
  Save,
  Trash2,
  TrendingDown,
  TrendingUp,
} from 'lucide-react';
import { LANGUAGE_NAMES, type TranslationDict } from '../i18n/translations';
import {
  STANDARD_EXPENSE_CATEGORIES,
  computeCropProfitSummary,
  formatINR,
  formatQty,
  safeNum,
} from '../lib/cropProfitMath';
import type {
  CropExpenseItem,
  CropProfitInput,
  CropSaleItem,
  ExpenseCategoryKey,
  LandUnit,
  Language,
  SavedCropProfitReport,
  UserProfile,
  WeightUnit,
} from '../types';

interface CropProfitViewProps {
  language: Language;
  t: TranslationDict;
  currentUser: UserProfile | null;
  token: string | null;
  onLanguageChange: (lang: Language) => void;
  onRequireLogin: () => void;
}

const CHART_PALETTE = [
  '#047857', // emerald-700
  '#0284c7', // sky-600
  '#d97706', // amber-600
  '#7c3aed', // violet-600
  '#db2777', // pink-600
  '#0d9488', // teal-600
  '#ca8a04', // yellow-600
  '#4f46e5', // indigo-600
  '#dc2626', // red-600
  '#475569', // slate-600
];

function createEmptyExpense(
  category: ExpenseCategoryKey = 'seeds',
  defaultDate = ''
): CropExpenseItem {
  return {
    id: `exp_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    category,
    customName: '',
    date: defaultDate,
    amount: 0,
    note: '',
  };
}

function createEmptySale(unit: WeightUnit = 'quintal', defaultDate = ''): CropSaleItem {
  return {
    id: `sale_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    date: defaultDate,
    quantity: 0,
    unit,
    pricePerUnit: 0,
    note: '',
  };
}

function createInitialInput(user: UserProfile | null): CropProfitInput {
  return {
    farmerName: user?.name || '',
    village: user?.village || '',
    district: user?.district || '',
    cropName: '',
    season: 'Kharif',
    landArea: 0,
    landUnit: 'acre',
    startDate: '',
    harvestDate: '',
    expenses: [],
    harvestedQty: 0,
    harvestUnit: 'quintal',
    sales: [createEmptySale('quintal')],
    additionalIncome: 0,
    additionalIncomeNote: '',
  };
}

export const CropProfitView: React.FC<CropProfitViewProps> = ({
  language,
  t,
  currentUser,
  token,
  onLanguageChange,
  onRequireLogin,
}) => {
  const [activeTab, setActiveTab] = useState<'calculator' | 'saved'>('calculator');
  const [input, setInput] = useState<CropProfitInput>(() => createInitialInput(currentUser));
  const [editingId, setEditingId] = useState<string | null>(null);

  const [savedReports, setSavedReports] = useState<SavedCropProfitReport[]>([]);
  const [loadingSaved, setLoadingSaved] = useState(false);
  const [saving, setSaving] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(
    null
  );
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [selectedCompareIds, setSelectedCompareIds] = useState<string[]>([]);

  // Prefill farmer identity fields only if still blank when user logs in
  useEffect(() => {
    if (!currentUser) return;
    setInput((prev) => ({
      ...prev,
      farmerName: prev.farmerName || currentUser.name || '',
      village: prev.village || currentUser.village || '',
      district: prev.district || currentUser.district || '',
    }));
  }, [currentUser]);

  const fetchSavedReports = useCallback(async () => {
    if (!token) {
      setSavedReports([]);
      setSelectedCompareIds([]);
      return;
    }
    setLoadingSaved(true);
    try {
      const res = await fetch('/api/crop-profit/reports', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (res.ok && Array.isArray(data.reports)) {
        const list = data.reports as SavedCropProfitReport[];
        setSavedReports(list);
        setSelectedCompareIds((prev) => {
          const valid = prev.filter((id) => list.some((r) => r.id === id));
          if (valid.length > 0) return valid;
          return list.slice(0, Math.min(3, list.length)).map((r) => r.id);
        });
      }
    } catch {
      // Keep existing saved reports list
    } finally {
      setLoadingSaved(false);
    }
  }, [token]);

  useEffect(() => {
    void fetchSavedReports();
  }, [fetchSavedReports]);

  const summary = useMemo(() => computeCropProfitSummary(input), [input]);

  function getCategoryLabel(category: ExpenseCategoryKey, customName?: string): string {
    if ((category === 'custom' || category === 'other') && customName && customName.trim()) {
      return customName.trim();
    }
    switch (category) {
      case 'seeds':
        return t.cpExpSeeds;
      case 'fertilizers':
        return t.cpExpFertilizers;
      case 'pesticides':
        return t.cpExpPesticides;
      case 'labour':
        return t.cpExpLabour;
      case 'tractor':
        return t.cpExpTractor;
      case 'diesel':
        return t.cpExpDiesel;
      case 'electricity':
        return t.cpExpElectricity;
      case 'irrigation':
        return t.cpExpIrrigation;
      case 'land_prep':
        return t.cpExpLandPrep;
      case 'transport':
        return t.cpExpTransport;
      case 'packaging':
        return t.cpExpPackaging;
      case 'storage':
        return t.cpExpStorage;
      case 'land_rent':
        return t.cpExpLandRent;
      case 'loan_interest':
        return t.cpExpLoanInterest;
      case 'custom':
        return t.cpExpCustom;
      case 'other':
      default:
        return t.cpExpOther;
    }
  }

  function getWeightUnitLabel(unit: WeightUnit): string {
    if (unit === 'kg') return t.cpUnitKg;
    if (unit === 'tonne') return t.cpUnitTonne;
    return t.cpUnitQuintal;
  }

  function getLandUnitLabel(unit: LandUnit): string {
    if (unit === 'hectare') return t.cpLandUnitHectare;
    if (unit === 'guntha') return t.cpLandUnitGuntha;
    return t.cpLandUnitAcre;
  }

  function getSeasonLabel(seasonValue: string): string {
    if (seasonValue === 'Kharif') return t.cpSeasonKharif;
    if (seasonValue === 'Rabi') return t.cpSeasonRabi;
    if (seasonValue === 'Summer') return t.cpSeasonSummer;
    if (seasonValue === 'Annual') return t.cpSeasonAnnual;
    return seasonValue;
  }

  function addExpenseRow(category: ExpenseCategoryKey = 'seeds') {
    setInput((prev) => ({
      ...prev,
      expenses: [...prev.expenses, createEmptyExpense(category, prev.startDate || '')],
    }));
  }

  function updateExpenseRow(id: string, patch: Partial<CropExpenseItem>) {
    setInput((prev) => ({
      ...prev,
      expenses: prev.expenses.map((row) => (row.id === id ? { ...row, ...patch } : row)),
    }));
  }

  function removeExpenseRow(id: string) {
    setInput((prev) => ({
      ...prev,
      expenses: prev.expenses.filter((row) => row.id !== id),
    }));
  }

  function addSaleRow() {
    setInput((prev) => ({
      ...prev,
      sales: [...prev.sales, createEmptySale(prev.harvestUnit, prev.harvestDate || '')],
    }));
  }

  function updateSaleRow(id: string, patch: Partial<CropSaleItem>) {
    setInput((prev) => ({
      ...prev,
      sales: prev.sales.map((row) => (row.id === id ? { ...row, ...patch } : row)),
    }));
  }

  function removeSaleRow(id: string) {
    setInput((prev) => ({
      ...prev,
      sales: prev.sales.filter((row) => row.id !== id),
    }));
  }

  function handleResetCalculator() {
    setInput(createInitialInput(currentUser));
    setEditingId(null);
    setStatusMessage(null);
  }

  async function handleSaveOrUpdate() {
    setStatusMessage(null);
    if (!token || !currentUser) {
      setStatusMessage({ type: 'error', text: t.cpLoginToSaveHint });
      onRequireLogin();
      return;
    }
    if (!input.farmerName.trim() || !input.cropName.trim()) {
      setStatusMessage({ type: 'error', text: t.cpValidationMissingMsg });
      return;
    }

    setSaving(true);
    try {
      const endpoint = editingId
        ? `/api/crop-profit/reports/${editingId}`
        : '/api/crop-profit/reports';
      const method = editingId ? 'PUT' : 'POST';

      const res = await fetch(endpoint, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ input }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Could not save crop profit record.');
      }

      const saved = data.report as SavedCropProfitReport;
      setEditingId(saved.id);
      setStatusMessage({
        type: 'success',
        text: method === 'PUT' ? t.cpUpdatedSuccessMsg : t.cpSavedSuccessMsg,
      });
      await fetchSavedReports();
    } catch (err: unknown) {
      setStatusMessage({
        type: 'error',
        text: err instanceof Error ? err.message : 'Unable to save record.',
      });
    } finally {
      setSaving(false);
    }
  }

  function handleLoadRecord(record: SavedCropProfitReport, scrollToReport: boolean) {
    setInput({
      ...record.input,
      expenses: record.input.expenses.map((e) => ({ ...e })),
      sales: record.input.sales.map((s) => ({ ...s })),
    });
    setEditingId(record.id);
    setStatusMessage(null);
    setActiveTab('calculator');
    if (scrollToReport) {
      setTimeout(() => {
        document
          .getElementById('crop-profit-report-printable')
          ?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  async function handleDeleteRecord(id: string) {
    if (!token) return;
    try {
      const res = await fetch(`/api/crop-profit/reports/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        if (editingId === id) {
          setEditingId(null);
        }
        setConfirmDeleteId(null);
        await fetchSavedReports();
      }
    } catch {
      // Ignore network error
    }
  }

  function toggleCompareId(id: string) {
    setSelectedCompareIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  const comparedReports = useMemo(
    () => savedReports.filter((r) => selectedCompareIds.includes(r.id)),
    [savedReports, selectedCompareIds]
  );

  // Donut SVG geometry for Expense Distribution
  const donutSegments = useMemo(() => {
    const items = summary.categoryBreakdown;
    const radius = 56;
    const circumference = 2 * Math.PI * radius;
    let cumulativeOffset = 0;

    return items.map((item, idx) => {
      const fraction = summary.totalExpenses > 0 ? item.amount / summary.totalExpenses : 0;
      const strokeLength = fraction * circumference;
      const segment = {
        ...item,
        color: CHART_PALETTE[idx % CHART_PALETTE.length],
        strokeLength,
        dashOffset: -cumulativeOffset,
        circumference,
      };
      cumulativeOffset += strokeLength;
      return segment;
    });
  }, [summary.categoryBreakdown, summary.totalExpenses]);

  const maxIncomeExpenseBar = Math.max(
    summary.totalExpenses,
    summary.totalIncome,
    Math.abs(summary.netProfitLoss),
    1
  );

  return (
    <div className="space-y-7">
      {/* Header & Module Controls */}
      <section className="no-print bg-white border border-emerald-200 rounded-3xl p-6 sm:p-8 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
          <div className="space-y-2 max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-emerald-800 uppercase tracking-wider">
              <Calculator className="w-4 h-4 shrink-0" />
              <span>{t.navCropProfit}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight">
              {t.cropProfitTitle}
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {t.cropProfitSubtitle}
            </p>
          </div>

          <div
            className="inline-flex items-center bg-emerald-50 border border-emerald-200 rounded-xl p-1 self-start shrink-0"
            role="group"
            aria-label="Language Selector"
          >
            {(['mr', 'hi', 'en'] as Language[]).map((lang) => (
              <button
                key={lang}
                type="button"
                onClick={() => onLanguageChange(lang)}
                className={`min-h-[34px] px-3 py-1 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                  language === lang
                    ? 'bg-emerald-700 text-white'
                    : 'text-slate-700 hover:bg-emerald-100'
                }`}
              >
                {LANGUAGE_NAMES[lang]}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-3 border-t border-emerald-100">
          <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-emerald-50 border border-emerald-200 rounded-xl">
            <button
              type="button"
              onClick={() => setActiveTab('calculator')}
              className={`min-h-[40px] px-4 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                activeTab === 'calculator'
                  ? 'bg-emerald-700 text-white'
                  : 'text-slate-700 hover:bg-emerald-100'
              }`}
            >
              {t.cpTabCalculator}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('saved')}
              className={`min-h-[40px] px-4 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                activeTab === 'saved'
                  ? 'bg-emerald-700 text-white'
                  : 'text-slate-700 hover:bg-emerald-100'
              }`}
            >
              {t.cpTabSavedCompare}{' '}
              {currentUser ? `(${savedReports.length})` : ''}
            </button>
          </div>

          <div className="inline-flex items-center gap-2 text-xs font-medium text-emerald-900">
            <Lock className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
            <span>{t.cpPrivacyNotice}</span>
          </div>
        </div>
      </section>

      {activeTab === 'calculator' ? (
        <div className="space-y-7">
          {/* Live Summary Strip */}
          <section className="no-print grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white border border-emerald-200 rounded-2xl p-4 sm:p-5">
              <div className="text-xs font-semibold text-slate-600">
                {t.cpRunningExpensesLabel}
              </div>
              <div className="text-2xl font-extrabold text-slate-900 font-mono-nums tabular-nums mt-1">
                {formatINR(summary.totalExpenses)}
              </div>
            </div>

            <div className="bg-white border border-emerald-200 rounded-2xl p-4 sm:p-5">
              <div className="text-xs font-semibold text-slate-600">
                {t.cpRunningIncomeLabel}
              </div>
              <div className="text-2xl font-extrabold text-slate-900 font-mono-nums tabular-nums mt-1">
                {formatINR(summary.totalIncome)}
              </div>
            </div>

            <div
              className={`border rounded-2xl p-4 sm:p-5 ${
                summary.isProfit
                  ? 'bg-emerald-50 border-emerald-300'
                  : summary.isLoss
                    ? 'bg-red-50 border-red-300'
                    : 'bg-slate-50 border-slate-300'
              }`}
            >
              <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                <span
                  className={
                    summary.isProfit
                      ? 'text-emerald-900'
                      : summary.isLoss
                        ? 'text-red-900'
                        : 'text-slate-700'
                  }
                >
                  {t.cpNetProfitLossLabel}
                </span>
                {summary.isProfit ? (
                  <TrendingUp className="w-4 h-4 text-emerald-700" />
                ) : summary.isLoss ? (
                  <TrendingDown className="w-4 h-4 text-red-700" />
                ) : null}
              </div>
              <div
                className={`text-2xl font-extrabold font-mono-nums tabular-nums mt-1 ${
                  summary.isProfit
                    ? 'text-emerald-800'
                    : summary.isLoss
                      ? 'text-red-700'
                      : 'text-slate-900'
                }`}
              >
                {summary.netProfitLoss >= 0 ? '' : '-'}
                {formatINR(Math.abs(summary.netProfitLoss))}
              </div>
            </div>
          </section>

          {/* 1. Farmer, Crop & Land Information */}
          <section className="no-print bg-white border border-emerald-200 rounded-2xl p-5 sm:p-7 space-y-5">
            <h2 className="text-lg sm:text-xl font-bold text-slate-900">
              {t.cpSectionFarmerDetails}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {t.cpFarmerNameLabel} *
                </label>
                <input
                  type="text"
                  value={input.farmerName}
                  onChange={(e) => setInput((p) => ({ ...p, farmerName: e.target.value }))}
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-300 text-sm text-slate-900 focus:border-emerald-600 outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {t.cpVillageLabel}
                </label>
                <input
                  type="text"
                  value={input.village}
                  onChange={(e) => setInput((p) => ({ ...p, village: e.target.value }))}
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-300 text-sm text-slate-900 focus:border-emerald-600 outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {t.cpDistrictLabel}
                </label>
                <input
                  type="text"
                  value={input.district}
                  onChange={(e) => setInput((p) => ({ ...p, district: e.target.value }))}
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-300 text-sm text-slate-900 focus:border-emerald-600 outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {t.cpCropNameLabel} *
                </label>
                <input
                  type="text"
                  value={input.cropName}
                  onChange={(e) => setInput((p) => ({ ...p, cropName: e.target.value }))}
                  placeholder={t.cpCropNamePlaceholder}
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-300 text-sm text-slate-900 focus:border-emerald-600 outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {t.cpSeasonLabel}
                </label>
                <select
                  value={input.season}
                  onChange={(e) => setInput((p) => ({ ...p, season: e.target.value }))}
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 focus:border-emerald-600 outline-none"
                >
                  <option value="Kharif">{t.cpSeasonKharif}</option>
                  <option value="Rabi">{t.cpSeasonRabi}</option>
                  <option value="Summer">{t.cpSeasonSummer}</option>
                  <option value="Annual">{t.cpSeasonAnnual}</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {t.cpLandAreaLabel}
                </label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={input.landArea || ''}
                    onChange={(e) =>
                      setInput((p) => ({ ...p, landArea: safeNum(e.target.value) }))
                    }
                    placeholder="0"
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-300 text-sm text-slate-900 tabular-nums focus:border-emerald-600 outline-none"
                  />
                  <select
                    value={input.landUnit}
                    onChange={(e) =>
                      setInput((p) => ({ ...p, landUnit: e.target.value as LandUnit }))
                    }
                    className="min-h-[44px] px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm font-medium text-slate-900 focus:border-emerald-600 outline-none shrink-0"
                  >
                    <option value="acre">{t.cpLandUnitAcre}</option>
                    <option value="hectare">{t.cpLandUnitHectare}</option>
                    <option value="guntha">{t.cpLandUnitGuntha}</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {t.cpStartDateLabel}
                </label>
                <input
                  type="date"
                  value={input.startDate}
                  onChange={(e) => setInput((p) => ({ ...p, startDate: e.target.value }))}
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-300 text-sm text-slate-900 tabular-nums focus:border-emerald-600 outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {t.cpHarvestDateLabel}
                </label>
                <input
                  type="date"
                  value={input.harvestDate}
                  onChange={(e) => setInput((p) => ({ ...p, harvestDate: e.target.value }))}
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-300 text-sm text-slate-900 tabular-nums focus:border-emerald-600 outline-none"
                />
              </div>
            </div>
          </section>

          {/* 2. Enter Every Farming Expense */}
          <section className="no-print bg-white border border-emerald-200 rounded-2xl p-5 sm:p-7 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                {t.cpSectionExpenses}
              </h2>
              <button
                type="button"
                onClick={() => addExpenseRow('seeds')}
                className="min-h-[42px] px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white font-semibold rounded-xl text-xs sm:text-sm inline-flex items-center gap-2 whitespace-nowrap self-start sm:self-auto"
              >
                <Plus className="w-4 h-4 shrink-0" />
                <span>{t.cpAddExpenseBtn}</span>
              </button>
            </div>

            {/* Quick-Add Buttons for All 15 Expense Types + Custom */}
            <div className="space-y-2">
              <p className="text-xs font-medium text-slate-600">{t.cpQuickAddHint}</p>
              <div className="flex flex-wrap gap-2">
                {STANDARD_EXPENSE_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => addExpenseRow(cat)}
                    className="min-h-[36px] px-3 py-1.5 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-900 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
                  >
                    <Plus className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                    <span>{getCategoryLabel(cat)}</span>
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => addExpenseRow('custom')}
                  className="min-h-[36px] px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
                >
                  <Plus className="w-3.5 h-3.5 shrink-0" />
                  <span>{t.cpExpCustom}</span>
                </button>
              </div>
            </div>

            {/* Editable Expenses Rows */}
            {input.expenses.length === 0 ? (
              <div className="bg-emerald-50/40 border border-dashed border-emerald-300 rounded-xl p-6 text-center text-sm text-slate-600">
                {t.cpNoExpensesYet}
              </div>
            ) : (
              <div className="space-y-3">
                {input.expenses.map((row, idx) => (
                  <div
                    key={row.id}
                    className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end border border-emerald-100 bg-[#FAFCF9] rounded-xl p-3.5"
                  >
                    <div className="md:col-span-3">
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                        #{idx + 1} · {t.cpExpenseCategoryLabel}
                      </label>
                      <select
                        value={row.category}
                        onChange={(e) =>
                          updateExpenseRow(row.id, {
                            category: e.target.value as ExpenseCategoryKey,
                          })
                        }
                        className="w-full min-h-[42px] px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 focus:border-emerald-600 outline-none"
                      >
                        {STANDARD_EXPENSE_CATEGORIES.map((cat) => (
                          <option key={cat} value={cat}>
                            {getCategoryLabel(cat)}
                          </option>
                        ))}
                        <option value="custom">{t.cpExpCustom}</option>
                      </select>
                    </div>

                    {(row.category === 'custom' || row.category === 'other') && (
                      <div className="md:col-span-3">
                        <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                          {t.cpCustomExpenseNameLabel}
                        </label>
                        <input
                          type="text"
                          value={row.customName}
                          onChange={(e) =>
                            updateExpenseRow(row.id, { customName: e.target.value })
                          }
                          placeholder={t.cpCustomExpensePlaceholder}
                          className="w-full min-h-[42px] px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 focus:border-emerald-600 outline-none"
                        />
                      </div>
                    )}

                    <div
                      className={
                        row.category === 'custom' || row.category === 'other'
                          ? 'md:col-span-2'
                          : 'md:col-span-3'
                      }
                    >
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                        {t.cpExpenseDateLabel}
                      </label>
                      <input
                        type="date"
                        value={row.date}
                        onChange={(e) => updateExpenseRow(row.id, { date: e.target.value })}
                        className="w-full min-h-[42px] px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 tabular-nums focus:border-emerald-600 outline-none"
                      />
                    </div>

                    <div
                      className={
                        row.category === 'custom' || row.category === 'other'
                          ? 'md:col-span-2'
                          : 'md:col-span-3'
                      }
                    >
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                        {t.cpExpenseNoteLabel}
                      </label>
                      <input
                        type="text"
                        value={row.note}
                        onChange={(e) => updateExpenseRow(row.id, { note: e.target.value })}
                        className="w-full min-h-[42px] px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 focus:border-emerald-600 outline-none"
                      />
                    </div>

                    <div className="md:col-span-2 flex items-end gap-2">
                      <div className="flex-1 min-w-0">
                        <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                          {t.cpExpenseAmountLabel}
                        </label>
                        <input
                          type="number"
                          min="0"
                          step="0.01"
                          value={row.amount || ''}
                          onChange={(e) =>
                            updateExpenseRow(row.id, { amount: safeNum(e.target.value) })
                          }
                          placeholder="0"
                          className="w-full min-h-[42px] px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm font-semibold text-right text-slate-900 tabular-nums focus:border-emerald-600 outline-none"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() => removeExpenseRow(row.id)}
                        aria-label={t.deleteBtn}
                        className="min-h-[42px] px-2.5 rounded-lg border border-red-200 hover:bg-red-50 text-red-700 shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="flex items-center justify-between pt-3 border-t border-emerald-100">
              <span className="text-sm font-bold text-slate-700">
                {t.cpRunningExpensesLabel}
              </span>
              <span className="text-xl font-extrabold text-emerald-900 font-mono-nums tabular-nums">
                {formatINR(summary.totalExpenses)}
              </span>
            </div>
          </section>

          {/* 3. Enter Crop Income & Multiple Sales */}
          <section className="no-print bg-white border border-emerald-200 rounded-2xl p-5 sm:p-7 space-y-5">
            <h2 className="text-lg sm:text-xl font-bold text-slate-900">
              {t.cpSectionIncome}
            </h2>

            {/* Total Harvested Quantity */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {t.cpHarvestedQtyLabel}
                </label>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={input.harvestedQty || ''}
                  onChange={(e) =>
                    setInput((p) => ({ ...p, harvestedQty: safeNum(e.target.value) }))
                  }
                  placeholder="0"
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-300 text-sm text-slate-900 tabular-nums focus:border-emerald-600 outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {t.cpHarvestUnitLabel}
                </label>
                <select
                  value={input.harvestUnit}
                  onChange={(e) =>
                    setInput((p) => ({ ...p, harvestUnit: e.target.value as WeightUnit }))
                  }
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-300 bg-white text-sm font-medium text-slate-900 focus:border-emerald-600 outline-none"
                >
                  <option value="kg">{t.cpUnitKg}</option>
                  <option value="quintal">{t.cpUnitQuintal}</option>
                  <option value="tonne">{t.cpUnitTonne}</option>
                </select>
              </div>
            </div>

            {/* Multiple Sales */}
            <div className="space-y-3 pt-2 border-t border-emerald-100">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <h3 className="text-sm font-bold text-slate-900">{t.cpSalesTitle}</h3>
                <button
                  type="button"
                  onClick={addSaleRow}
                  className="min-h-[40px] px-4 py-1.5 bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 text-emerald-900 font-semibold rounded-xl text-xs inline-flex items-center gap-1.5 self-start sm:self-auto whitespace-nowrap"
                >
                  <Plus className="w-4 h-4" />
                  <span>{t.cpAddSaleBtn}</span>
                </button>
              </div>

              <div className="space-y-3">
                {input.sales.map((sale, idx) => {
                  const rowTotal = safeNum(sale.quantity) * safeNum(sale.pricePerUnit);
                  return (
                    <div
                      key={sale.id}
                      className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end border border-emerald-100 bg-[#FAFCF9] rounded-xl p-3.5"
                    >
                      <div className="md:col-span-2">
                        <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                          #{idx + 1} · {t.cpSaleDateLabel}
                        </label>
                        <input
                          type="date"
                          value={sale.date}
                          onChange={(e) => updateSaleRow(sale.id, { date: e.target.value })}
                          className="w-full min-h-[42px] px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 tabular-nums focus:border-emerald-600 outline-none"
                        />
                      </div>

                      <div className="md:col-span-2">
                        <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                          {t.cpSaleQtyLabel}
                        </label>
                        <input
                          type="number"
                          min="0"
                          step="0.01"
                          value={sale.quantity || ''}
                          onChange={(e) =>
                            updateSaleRow(sale.id, { quantity: safeNum(e.target.value) })
                          }
                          placeholder="0"
                          className="w-full min-h-[42px] px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm text-right text-slate-900 tabular-nums focus:border-emerald-600 outline-none"
                        />
                      </div>

                      <div className="md:col-span-2">
                        <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                          {t.cpSaleUnitLabel}
                        </label>
                        <select
                          value={sale.unit}
                          onChange={(e) =>
                            updateSaleRow(sale.id, { unit: e.target.value as WeightUnit })
                          }
                          className="w-full min-h-[42px] px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 focus:border-emerald-600 outline-none"
                        >
                          <option value="kg">{t.cpUnitKg}</option>
                          <option value="quintal">{t.cpUnitQuintal}</option>
                          <option value="tonne">{t.cpUnitTonne}</option>
                        </select>
                      </div>

                      <div className="md:col-span-2">
                        <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                          {t.cpSalePricePerUnitLabel}
                        </label>
                        <input
                          type="number"
                          min="0"
                          step="0.01"
                          value={sale.pricePerUnit || ''}
                          onChange={(e) =>
                            updateSaleRow(sale.id, { pricePerUnit: safeNum(e.target.value) })
                          }
                          placeholder="0"
                          className="w-full min-h-[42px] px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm text-right text-slate-900 tabular-nums focus:border-emerald-600 outline-none"
                        />
                      </div>

                      <div className="md:col-span-2">
                        <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                          {t.cpSaleNoteLabel}
                        </label>
                        <input
                          type="text"
                          value={sale.note}
                          onChange={(e) => updateSaleRow(sale.id, { note: e.target.value })}
                          className="w-full min-h-[42px] px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 focus:border-emerald-600 outline-none"
                        />
                      </div>

                      <div className="md:col-span-2 flex items-end justify-between gap-2">
                        <div className="min-w-0">
                          <div className="text-[11px] font-semibold text-slate-600">
                            {t.cpSaleTotalLabel}
                          </div>
                          <div className="min-h-[42px] flex items-center text-sm font-bold text-emerald-900 font-mono-nums tabular-nums">
                            {formatINR(rowTotal)}
                          </div>
                        </div>
                        {input.sales.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removeSaleRow(sale.id)}
                            aria-label={t.deleteBtn}
                            className="min-h-[42px] px-2.5 rounded-lg border border-red-200 hover:bg-red-50 text-red-700 shrink-0"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {summary.oversoldWarning && (
              <div className="rounded-xl bg-amber-50 border border-amber-300 px-4 py-3 text-xs sm:text-sm font-medium text-amber-950 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0" />
                <span>{t.cpOversoldWarning}</span>
              </div>
            )}

            {/* Additional Income */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-emerald-100">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {t.cpAdditionalIncomeLabel}
                </label>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={input.additionalIncome || ''}
                  onChange={(e) =>
                    setInput((p) => ({ ...p, additionalIncome: safeNum(e.target.value) }))
                  }
                  placeholder="0"
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-300 text-sm text-slate-900 tabular-nums focus:border-emerald-600 outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {t.cpAdditionalIncomeNoteLabel}
                </label>
                <input
                  type="text"
                  value={input.additionalIncomeNote}
                  onChange={(e) =>
                    setInput((p) => ({ ...p, additionalIncomeNote: e.target.value }))
                  }
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-300 text-sm text-slate-900 focus:border-emerald-600 outline-none"
                />
              </div>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-emerald-100">
              <span className="text-sm font-bold text-slate-700">
                {t.cpRunningIncomeLabel}
              </span>
              <span className="text-xl font-extrabold text-emerald-900 font-mono-nums tabular-nums">
                {formatINR(summary.totalIncome)}
              </span>
            </div>
          </section>

          {/* 4 & 5. Professional Financial Report + Charts */}
          <section
            id="crop-profit-report-printable"
            className="bg-white border border-emerald-200 rounded-3xl p-6 sm:p-8 lg:p-10 space-y-8"
          >
            {/* Report Title + Actions */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-emerald-100 pb-5">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                  {t.brandName}
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
                  {t.cpReportHeading}
                </h2>
              </div>

              <div className="no-print flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => void handleSaveOrUpdate()}
                  className="min-h-[44px] px-5 py-2 bg-emerald-700 hover:bg-emerald-800 text-white font-semibold rounded-xl text-xs sm:text-sm inline-flex items-center gap-2 transition-colors disabled:opacity-60 whitespace-nowrap"
                >
                  <Save className="w-4 h-4 shrink-0" />
                  <span>
                    {saving
                      ? t.loadingText
                      : editingId
                        ? t.cpUpdateRecordBtn
                        : t.cpSaveRecordBtn}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => window.print()}
                  className="min-h-[44px] px-5 py-2 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-xl text-xs sm:text-sm inline-flex items-center gap-2 transition-colors whitespace-nowrap"
                >
                  <FileDown className="w-4 h-4 shrink-0" />
                  <span>{t.cpDownloadPdfBtn}</span>
                </button>

                <button
                  type="button"
                  onClick={handleResetCalculator}
                  className="min-h-[44px] px-4 py-2 bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 text-emerald-900 font-semibold rounded-xl text-xs sm:text-sm inline-flex items-center gap-2 transition-colors whitespace-nowrap"
                >
                  <RefreshCw className="w-4 h-4 shrink-0" />
                  <span>{t.cpNewCalculationBtn}</span>
                </button>
              </div>
            </div>

            {statusMessage && (
              <div
                className={`no-print rounded-xl px-4 py-3 text-sm font-semibold flex items-center gap-2 border ${
                  statusMessage.type === 'success'
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                    : 'bg-red-50 border-red-200 text-red-800'
                }`}
              >
                {statusMessage.type === 'success' ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                ) : (
                  <AlertTriangle className="w-4 h-4 text-red-700 shrink-0" />
                )}
                <span>{statusMessage.text}</span>
              </div>
            )}

            {/* Clear Profit / Loss Banner */}
            <div
              className={`rounded-2xl p-5 sm:p-6 border flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                summary.isProfit
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                  : summary.isLoss
                    ? 'bg-red-50 border-red-300 text-red-950'
                    : 'bg-slate-50 border-slate-300 text-slate-900'
              }`}
            >
              <div className="flex items-center gap-3.5">
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
                    summary.isProfit
                      ? 'bg-emerald-700 text-white'
                      : summary.isLoss
                        ? 'bg-red-700 text-white'
                        : 'bg-slate-700 text-white'
                  }`}
                >
                  {summary.isLoss ? (
                    <TrendingDown className="w-6 h-6" />
                  ) : (
                    <TrendingUp className="w-6 h-6" />
                  )}
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider opacity-80">
                    {t.cpNetProfitLossLabel}
                  </div>
                  <div className="text-lg sm:text-xl font-extrabold">
                    {summary.isProfit
                      ? t.cpProfitBannerTitle
                      : summary.isLoss
                        ? t.cpLossBannerTitle
                        : t.cpBreakEvenBannerTitle}
                  </div>
                </div>
              </div>
              <div className="text-3xl sm:text-4xl font-extrabold font-mono-nums tabular-nums">
                {summary.netProfitLoss >= 0 ? '' : '-'}
                {formatINR(Math.abs(summary.netProfitLoss))}
              </div>
            </div>

            {/* Farmer, Crop & Land Details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 border-b border-emerald-100 pb-6 text-sm">
              <div>
                <div className="text-xs text-slate-500 font-semibold">{t.cpFarmerNameLabel}</div>
                <div className="font-bold text-slate-900 mt-0.5">
                  {input.farmerName || '—'}
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-500 font-semibold">
                  {t.cpVillageLabel} / {t.cpDistrictLabel}
                </div>
                <div className="font-bold text-slate-900 mt-0.5">
                  {[input.village, input.district].filter(Boolean).join(', ') || '—'}
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-500 font-semibold">
                  {t.cpCropNameLabel} · {t.cpSeasonLabel}
                </div>
                <div className="font-bold text-slate-900 mt-0.5">
                  {input.cropName || '—'} · {getSeasonLabel(input.season)}
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-500 font-semibold">
                  {t.cpLandAreaLabel} · {t.cpStartDateLabel}
                </div>
                <div className="font-bold text-slate-900 mt-0.5 tabular-nums">
                  {input.landArea > 0
                    ? `${formatQty(input.landArea)} ${getLandUnitLabel(input.landUnit)}${
                        input.landUnit !== 'acre'
                          ? ` (${formatQty(summary.landAreaAcres)} ${t.cpLandUnitAcre})`
                          : ''
                      }`
                    : '—'}
                </div>
                {(input.startDate || input.harvestDate) && (
                  <div className="text-xs text-slate-600 tabular-nums mt-0.5">
                    {input.startDate || '—'} → {input.harvestDate || '—'}
                  </div>
                )}
              </div>
            </div>

            {/* Core Financial KPIs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="border border-emerald-200 rounded-2xl p-4 space-y-1">
                <div className="text-xs font-semibold text-slate-500">
                  {t.cpTotalExpensesLabel}
                </div>
                <div className="text-xl font-extrabold text-slate-900 font-mono-nums tabular-nums">
                  {formatINR(summary.totalExpenses)}
                </div>
              </div>

              <div className="border border-emerald-200 rounded-2xl p-4 space-y-1">
                <div className="text-xs font-semibold text-slate-500">
                  {t.cpTotalIncomeLabel}
                </div>
                <div className="text-xl font-extrabold text-emerald-800 font-mono-nums tabular-nums">
                  {formatINR(summary.totalIncome)}
                </div>
                <div className="text-[11px] text-slate-600 tabular-nums">
                  {t.cpCropSalesIncomeLabel}: {formatINR(summary.totalCropSalesIncome)}
                </div>
              </div>

              <div className="border border-emerald-200 rounded-2xl p-4 space-y-1">
                <div className="text-xs font-semibold text-slate-500">
                  {t.cpCostPerAcreLabel}
                </div>
                <div className="text-xl font-extrabold text-slate-900 font-mono-nums tabular-nums">
                  {summary.landAreaAcres > 0 ? formatINR(summary.costPerAcre) : '—'}
                </div>
              </div>

              <div className="border border-emerald-200 rounded-2xl p-4 space-y-1">
                <div className="text-xs font-semibold text-slate-500">
                  {t.cpCostPerQuintalLabel}
                </div>
                <div className="text-xl font-extrabold text-slate-900 font-mono-nums tabular-nums">
                  {summary.harvestedQuintals > 0 ? formatINR(summary.costPerQuintal) : '—'}
                </div>
              </div>

              <div className="border border-emerald-200 rounded-2xl p-4 space-y-1">
                <div className="text-xs font-semibold text-slate-500">
                  {t.cpAvgSellingPriceLabel}
                </div>
                <div className="text-xl font-extrabold text-slate-900 font-mono-nums tabular-nums">
                  {summary.totalSoldQuintals > 0
                    ? `${formatINR(summary.avgSellingPricePerQuintal)} / ${t.cpUnitQuintal}`
                    : '—'}
                </div>
                {input.harvestUnit !== 'quintal' && summary.totalSoldInHarvestUnit > 0 && (
                  <div className="text-[11px] text-slate-600 tabular-nums">
                    {formatINR(summary.avgSellingPricePerHarvestUnit)} /{' '}
                    {getWeightUnitLabel(input.harvestUnit)}
                  </div>
                )}
              </div>

              <div className="border border-emerald-200 rounded-2xl p-4 space-y-1">
                <div className="text-xs font-semibold text-slate-500">
                  {t.cpProfitPerAcreLabel}
                </div>
                <div
                  className={`text-xl font-extrabold font-mono-nums tabular-nums ${
                    summary.isLoss ? 'text-red-700' : 'text-emerald-800'
                  }`}
                >
                  {summary.landAreaAcres > 0
                    ? `${summary.profitPerAcre >= 0 ? '' : '-'}${formatINR(
                        Math.abs(summary.profitPerAcre)
                      )}`
                    : '—'}
                </div>
              </div>

              <div className="border border-emerald-200 rounded-2xl p-4 space-y-1">
                <div className="text-xs font-semibold text-slate-500">
                  {t.cpProfitMarginLabel}
                </div>
                <div
                  className={`text-xl font-extrabold font-mono-nums tabular-nums ${
                    summary.profitMarginPercent !== null && summary.profitMarginPercent < 0
                      ? 'text-red-700'
                      : 'text-slate-900'
                  }`}
                >
                  {summary.profitMarginPercent !== null
                    ? `${summary.profitMarginPercent}%`
                    : '—'}
                </div>
              </div>

              <div className="border border-emerald-200 rounded-2xl p-4 space-y-1">
                <div className="text-xs font-semibold text-slate-500">
                  {t.cpBreakEvenPriceLabel}
                </div>
                <div className="text-xl font-extrabold text-slate-900 font-mono-nums tabular-nums">
                  {summary.harvestedQuintals > 0
                    ? `${formatINR(summary.breakEvenPricePerQuintal)} / ${t.cpUnitQuintal}`
                    : '—'}
                </div>
                {input.harvestUnit !== 'quintal' && summary.harvestedInHarvestUnit > 0 && (
                  <div className="text-[11px] text-slate-600 tabular-nums">
                    {formatINR(summary.breakEvenPricePerHarvestUnit)} /{' '}
                    {getWeightUnitLabel(input.harvestUnit)}
                  </div>
                )}
              </div>
            </div>

            {/* Harvested, Sold & Remaining Stock */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-[#FAFCF9] border border-emerald-100 rounded-2xl p-4">
              <div>
                <div className="text-xs font-semibold text-slate-500">
                  {t.cpHarvestedTotalLabel}
                </div>
                <div className="text-base font-bold text-slate-900 tabular-nums mt-0.5">
                  {formatQty(summary.harvestedInHarvestUnit)}{' '}
                  {getWeightUnitLabel(input.harvestUnit)}
                  {input.harvestUnit !== 'quintal' && summary.harvestedQuintals > 0 && (
                    <span className="text-xs font-normal text-slate-600">
                      {' '}
                      ({formatQty(summary.harvestedQuintals)} {t.cpUnitQuintal})
                    </span>
                  )}
                </div>
              </div>

              <div>
                <div className="text-xs font-semibold text-slate-500">{t.cpSoldTotalLabel}</div>
                <div className="text-base font-bold text-slate-900 tabular-nums mt-0.5">
                  {formatQty(summary.totalSoldInHarvestUnit)}{' '}
                  {getWeightUnitLabel(input.harvestUnit)}
                  {input.harvestUnit !== 'quintal' && summary.totalSoldQuintals > 0 && (
                    <span className="text-xs font-normal text-slate-600">
                      {' '}
                      ({formatQty(summary.totalSoldQuintals)} {t.cpUnitQuintal})
                    </span>
                  )}
                </div>
              </div>

              <div>
                <div className="text-xs font-semibold text-slate-500">
                  {t.cpRemainingStockLabel}
                </div>
                <div className="text-base font-bold text-slate-900 tabular-nums mt-0.5">
                  {formatQty(summary.remainingStockInHarvestUnit)}{' '}
                  {getWeightUnitLabel(input.harvestUnit)}
                </div>
              </div>
            </div>

            {/* Visual Charts: Expense Distribution & Income vs Expenses */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 border-t border-emerald-100 pt-6">
              {/* Chart 1: Expense Distribution */}
              <div className="border border-emerald-200 rounded-2xl p-5 space-y-4">
                <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <PieChart className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>{t.cpChartExpenseShareTitle}</span>
                </h3>

                {summary.categoryBreakdown.length === 0 ? (
                  <p className="text-sm text-slate-500 py-8 text-center">
                    {t.cpNoExpensesYet}
                  </p>
                ) : (
                  <div className="flex flex-col sm:flex-row items-center gap-6">
                    <svg
                      viewBox="0 0 148 148"
                      className="w-40 h-40 shrink-0"
                      role="img"
                      aria-label={t.cpChartExpenseShareTitle}
                    >
                      <circle
                        cx="74"
                        cy="74"
                        r="56"
                        fill="none"
                        stroke="#e2e8f0"
                        strokeWidth="22"
                      />
                      {donutSegments.map((seg) => (
                        <circle
                          key={seg.key}
                          cx="74"
                          cy="74"
                          r="56"
                          fill="none"
                          stroke={seg.color}
                          strokeWidth="22"
                          strokeDasharray={`${seg.strokeLength} ${seg.circumference}`}
                          strokeDashoffset={seg.dashOffset}
                          transform="rotate(-90 74 74)"
                        />
                      ))}
                    </svg>

                    <div className="w-full space-y-2 text-xs">
                      {donutSegments.map((seg) => (
                        <div
                          key={seg.key}
                          className="flex items-center justify-between gap-2"
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            <span
                              className="w-3 h-3 rounded-sm shrink-0"
                              style={{ backgroundColor: seg.color }}
                            />
                            <span className="font-medium text-slate-800 truncate">
                              {getCategoryLabel(seg.category, seg.customName)}
                            </span>
                          </div>
                          <span className="font-mono-nums tabular-nums font-bold text-slate-900 shrink-0">
                            {formatINR(seg.amount, false)} ({seg.percent}%)
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Chart 2: Income vs Expenses */}
              <div className="border border-emerald-200 rounded-2xl p-5 space-y-4">
                <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <BarChart3 className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>{t.cpChartIncomeVsExpenseTitle}</span>
                </h3>

                <svg
                  viewBox="0 0 360 190"
                  className="w-full h-48"
                  role="img"
                  aria-label={t.cpChartIncomeVsExpenseTitle}
                >
                  {/* Baseline */}
                  <line x1="20" y1="145" x2="340" y2="145" stroke="#cbd5e1" strokeWidth="1.5" />

                  {[
                    {
                      label: t.cpTotalExpensesLabel,
                      value: summary.totalExpenses,
                      display: formatINR(summary.totalExpenses, false),
                      color: '#d97706',
                      x: 45,
                    },
                    {
                      label: t.cpTotalIncomeLabel,
                      value: summary.totalIncome,
                      display: formatINR(summary.totalIncome, false),
                      color: '#047857',
                      x: 150,
                    },
                    {
                      label: t.cpNetProfitLossLabel,
                      value: Math.abs(summary.netProfitLoss),
                      display: `${summary.netProfitLoss >= 0 ? '' : '-'}${formatINR(
                        Math.abs(summary.netProfitLoss),
                        false
                      )}`,
                      color: summary.isLoss ? '#dc2626' : '#0284c7',
                      x: 255,
                    },
                  ].map((bar) => {
                    const barHeight = Math.max(
                      4,
                      Math.round((bar.value / maxIncomeExpenseBar) * 105)
                    );
                    const y = 145 - barHeight;
                    return (
                      <g key={bar.label}>
                        <text
                          x={bar.x + 30}
                          y={y - 7}
                          textAnchor="middle"
                          fontSize="11"
                          fontWeight="700"
                          fill="#0f172a"
                        >
                          {bar.display}
                        </text>
                        <rect
                          x={bar.x}
                          y={y}
                          width="60"
                          height={barHeight}
                          rx="6"
                          fill={bar.color}
                        />
                        <text
                          x={bar.x + 30}
                          y="165"
                          textAnchor="middle"
                          fontSize="10"
                          fontWeight="600"
                          fill="#475569"
                        >
                          {bar.label.length > 16 ? `${bar.label.slice(0, 15)}…` : bar.label}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>
            </div>

            {/* Complete Expense Breakdown Table */}
            <div className="space-y-3 border-t border-emerald-100 pt-6">
              <h3 className="text-base sm:text-lg font-bold text-slate-900">
                {t.cpExpenseBreakdownTitle}
              </h3>

              {summary.categoryBreakdown.length === 0 ? (
                <p className="text-sm text-slate-500">{t.cpNoExpensesYet}</p>
              ) : (
                <div className="overflow-x-auto border border-emerald-200 rounded-2xl">
                  <table className="w-full text-sm text-left">
                    <thead className="bg-emerald-50 text-xs font-bold text-emerald-950 border-b border-emerald-200">
                      <tr>
                        <th className="px-4 py-3">{t.cpExpenseCategoryLabel}</th>
                        <th className="px-4 py-3 text-right">{t.cpExpenseAmountLabel}</th>
                        <th className="px-4 py-3 text-right">%</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-emerald-100">
                      {summary.categoryBreakdown.map((row) => (
                        <tr key={row.key} className="hover:bg-emerald-50/30">
                          <td className="px-4 py-2.5 font-medium text-slate-900">
                            {getCategoryLabel(row.category, row.customName)}
                          </td>
                          <td className="px-4 py-2.5 text-right font-mono-nums tabular-nums font-semibold text-slate-900">
                            {formatINR(row.amount)}
                          </td>
                          <td className="px-4 py-2.5 text-right font-mono-nums tabular-nums text-slate-600">
                            {row.percent}%
                          </td>
                        </tr>
                      ))}
                      <tr className="bg-emerald-50/70 font-bold text-slate-900">
                        <td className="px-4 py-3">{t.cpTotalExpensesLabel}</td>
                        <td className="px-4 py-3 text-right font-mono-nums tabular-nums">
                          {formatINR(summary.totalExpenses)}
                        </td>
                        <td className="px-4 py-3 text-right font-mono-nums tabular-nums">100%</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </section>
        </div>
      ) : (
        /* Saved Private Records & Previous Crop Seasons Comparison Tab */
        <div className="space-y-8">
          {!currentUser ? (
            <section className="bg-white border border-emerald-200 rounded-2xl p-8 text-center space-y-4">
              <Lock className="w-10 h-10 text-emerald-700 mx-auto" />
              <p className="text-sm sm:text-base font-medium text-slate-700 max-w-xl mx-auto">
                {t.cpLoginToSaveHint}
              </p>
              <button
                type="button"
                onClick={onRequireLogin}
                className="min-h-[44px] px-6 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-semibold rounded-xl text-sm transition-colors"
              >
                {t.loginBtn}
              </button>
            </section>
          ) : (
            <>
              <section className="bg-white border border-emerald-200 rounded-2xl p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                    {t.cpSavedRecordsTitle}
                  </h2>
                  <span className="text-xs font-semibold text-slate-600 tabular-nums">
                    {t.cpTotalRecordsCount}: {savedReports.length}
                  </span>
                </div>

                {loadingSaved ? (
                  <p className="text-sm text-slate-600 py-4">{t.loadingText}</p>
                ) : savedReports.length === 0 ? (
                  <p className="text-sm text-slate-600 py-4">{t.cpSavedRecordsEmpty}</p>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {savedReports.map((rec) => {
                      const checked = selectedCompareIds.includes(rec.id);
                      return (
                        <article
                          key={rec.id}
                          className="border border-emerald-200 rounded-2xl p-4 sm:p-5 space-y-3 bg-[#FAFCF9]"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <h3 className="text-base sm:text-lg font-bold text-slate-900">
                                {rec.input.cropName}
                              </h3>
                              <div className="text-xs text-slate-600 mt-0.5 flex flex-wrap gap-1.5">
                                <span>{getSeasonLabel(rec.input.season)}</span>
                                <span aria-hidden="true">·</span>
                                <span className="tabular-nums">
                                  {formatQty(rec.summary.landAreaAcres)} {t.cpLandUnitAcre}
                                </span>
                                {(rec.input.startDate || rec.input.harvestDate) && (
                                  <>
                                    <span aria-hidden="true">·</span>
                                    <span className="inline-flex items-center gap-1 tabular-nums">
                                      <Calendar className="w-3 h-3" />
                                      {rec.input.startDate || '—'} → {rec.input.harvestDate || '—'}
                                    </span>
                                  </>
                                )}
                              </div>
                            </div>

                            <label className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 cursor-pointer shrink-0">
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() => toggleCompareId(rec.id)}
                                className="rounded border-slate-300 text-emerald-700 focus:ring-emerald-600"
                              />
                              <span>{t.cpSelectToCompareLabel}</span>
                            </label>
                          </div>

                          <div className="grid grid-cols-3 gap-2 text-xs bg-white border border-emerald-100 rounded-xl p-3">
                            <div>
                              <div className="text-slate-500">{t.cpTotalExpensesLabel}</div>
                              <div className="font-bold text-slate-900 font-mono-nums tabular-nums mt-0.5">
                                {formatINR(rec.summary.totalExpenses, false)}
                              </div>
                            </div>
                            <div>
                              <div className="text-slate-500">{t.cpTotalIncomeLabel}</div>
                              <div className="font-bold text-emerald-800 font-mono-nums tabular-nums mt-0.5">
                                {formatINR(rec.summary.totalIncome, false)}
                              </div>
                            </div>
                            <div>
                              <div className="text-slate-500">{t.cpNetProfitLossLabel}</div>
                              <div
                                className={`font-bold font-mono-nums tabular-nums mt-0.5 ${
                                  rec.summary.isLoss ? 'text-red-700' : 'text-emerald-800'
                                }`}
                              >
                                {rec.summary.netProfitLoss >= 0 ? '' : '-'}
                                {formatINR(Math.abs(rec.summary.netProfitLoss), false)}
                              </div>
                            </div>
                          </div>

                          {confirmDeleteId === rec.id ? (
                            <div className="bg-red-50 border border-red-200 rounded-xl p-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                              <span className="font-semibold text-red-900">
                                {t.cpConfirmDeleteMsg}
                              </span>
                              <div className="flex items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() => setConfirmDeleteId(null)}
                                  className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-slate-700 font-semibold"
                                >
                                  {t.cancelBtn}
                                </button>
                                <button
                                  type="button"
                                  onClick={() => void handleDeleteRecord(rec.id)}
                                  className="px-3 py-1.5 rounded-lg bg-red-700 text-white font-semibold"
                                >
                                  {t.cpDeleteRecordBtn}
                                </button>
                              </div>
                            </div>
                          ) : (
                            <div className="flex flex-wrap items-center gap-2">
                              <button
                                type="button"
                                onClick={() => handleLoadRecord(rec, false)}
                                className="min-h-[38px] px-3.5 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold inline-flex items-center gap-1.5"
                              >
                                <Edit3 className="w-3.5 h-3.5" />
                                <span>{t.cpEditRecordBtn}</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => handleLoadRecord(rec, true)}
                                className="min-h-[38px] px-3.5 py-1.5 rounded-lg bg-white border border-emerald-300 hover:bg-emerald-50 text-emerald-900 text-xs font-semibold"
                              >
                                {t.cpLoadToReportBtn}
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(rec.id)}
                                className="min-h-[38px] px-3 py-1.5 rounded-lg border border-red-200 hover:bg-red-50 text-red-700 text-xs font-semibold inline-flex items-center gap-1"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                                <span>{t.cpDeleteRecordBtn}</span>
                              </button>
                            </div>
                          )}
                        </article>
                      );
                    })}
                  </div>
                )}
              </section>

              {/* Previous Crop Seasons Comparison */}
              <section className="bg-white border border-emerald-200 rounded-2xl p-6 space-y-5">
                <div>
                  <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                    {t.cpComparisonTitle}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                    {t.cpComparisonHint}
                  </p>
                </div>

                {comparedReports.length < 2 ? (
                  <p className="text-sm text-slate-600 py-4">{t.cpNoCompareRecordsMsg}</p>
                ) : (
                  <div className="space-y-6">
                    {/* Comparison Table */}
                    <div className="overflow-x-auto border border-emerald-200 rounded-2xl">
                      <table className="w-full text-xs sm:text-sm text-left">
                        <thead className="bg-emerald-50 font-bold text-emerald-950 border-b border-emerald-200">
                          <tr>
                            <th className="px-4 py-3">{t.cpCropNameLabel}</th>
                            <th className="px-4 py-3">{t.cpSeasonLabel}</th>
                            <th className="px-4 py-3 text-right">{t.cpLandAreaLabel}</th>
                            <th className="px-4 py-3 text-right">{t.cpTotalExpensesLabel}</th>
                            <th className="px-4 py-3 text-right">{t.cpTotalIncomeLabel}</th>
                            <th className="px-4 py-3 text-right">{t.cpNetProfitLossLabel}</th>
                            <th className="px-4 py-3 text-right">{t.cpCostPerAcreLabel}</th>
                            <th className="px-4 py-3 text-right">{t.cpProfitPerAcreLabel}</th>
                            <th className="px-4 py-3 text-right">{t.cpProfitMarginLabel}</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-emerald-100">
                          {comparedReports.map((rec) => (
                            <tr key={rec.id} className="hover:bg-emerald-50/30">
                              <td className="px-4 py-3 font-bold text-slate-900">
                                {rec.input.cropName}
                              </td>
                              <td className="px-4 py-3 text-slate-700">
                                {getSeasonLabel(rec.input.season)}
                              </td>
                              <td className="px-4 py-3 text-right tabular-nums">
                                {formatQty(rec.summary.landAreaAcres)} {t.cpLandUnitAcre}
                              </td>
                              <td className="px-4 py-3 text-right font-mono-nums tabular-nums">
                                {formatINR(rec.summary.totalExpenses, false)}
                              </td>
                              <td className="px-4 py-3 text-right font-mono-nums tabular-nums text-emerald-800 font-semibold">
                                {formatINR(rec.summary.totalIncome, false)}
                              </td>
                              <td
                                className={`px-4 py-3 text-right font-mono-nums tabular-nums font-bold ${
                                  rec.summary.isLoss ? 'text-red-700' : 'text-emerald-800'
                                }`}
                              >
                                {rec.summary.netProfitLoss >= 0 ? '' : '-'}
                                {formatINR(Math.abs(rec.summary.netProfitLoss), false)}
                              </td>
                              <td className="px-4 py-3 text-right font-mono-nums tabular-nums">
                                {rec.summary.landAreaAcres > 0
                                  ? formatINR(rec.summary.costPerAcre, false)
                                  : '—'}
                              </td>
                              <td className="px-4 py-3 text-right font-mono-nums tabular-nums">
                                {rec.summary.landAreaAcres > 0
                                  ? `${rec.summary.profitPerAcre >= 0 ? '' : '-'}${formatINR(
                                      Math.abs(rec.summary.profitPerAcre),
                                      false
                                    )}`
                                  : '—'}
                              </td>
                              <td className="px-4 py-3 text-right font-mono-nums tabular-nums">
                                {rec.summary.profitMarginPercent !== null
                                  ? `${rec.summary.profitMarginPercent}%`
                                  : '—'}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    {/* Visual Bar Comparison Across Seasons */}
                    <div className="space-y-3">
                      {(() => {
                        const maxVal = Math.max(
                          ...comparedReports.flatMap((r) => [
                            r.summary.totalExpenses,
                            r.summary.totalIncome,
                          ]),
                          1
                        );
                        return comparedReports.map((rec) => (
                          <div
                            key={rec.id}
                            className="border border-emerald-100 rounded-xl p-3.5 space-y-2"
                          >
                            <div className="flex items-center justify-between text-xs font-bold text-slate-900">
                              <span>
                                {rec.input.cropName} ({getSeasonLabel(rec.input.season)})
                              </span>
                              <span
                                className={`font-mono-nums tabular-nums ${
                                  rec.summary.isLoss ? 'text-red-700' : 'text-emerald-800'
                                }`}
                              >
                                {rec.summary.netProfitLoss >= 0 ? '+' : '-'}
                                {formatINR(Math.abs(rec.summary.netProfitLoss), false)}
                              </span>
                            </div>
                            <div className="space-y-1.5 text-[11px]">
                              <div className="flex items-center gap-2">
                                <span className="w-24 text-slate-600 shrink-0">
                                  {t.cpTotalExpensesLabel}
                                </span>
                                <div className="flex-1 bg-slate-100 h-3 rounded-full overflow-hidden">
                                  <div
                                    className="bg-amber-600 h-full rounded-full"
                                    style={{
                                      width: `${Math.max(
                                        2,
                                        (rec.summary.totalExpenses / maxVal) * 100
                                      )}%`,
                                    }}
                                  />
                                </div>
                                <span className="w-24 text-right font-mono-nums tabular-nums font-semibold">
                                  {formatINR(rec.summary.totalExpenses, false)}
                                </span>
                              </div>
                              <div className="flex items-center gap-2">
                                <span className="w-24 text-slate-600 shrink-0">
                                  {t.cpTotalIncomeLabel}
                                </span>
                                <div className="flex-1 bg-slate-100 h-3 rounded-full overflow-hidden">
                                  <div
                                    className="bg-emerald-700 h-full rounded-full"
                                    style={{
                                      width: `${Math.max(
                                        2,
                                        (rec.summary.totalIncome / maxVal) * 100
                                      )}%`,
                                    }}
                                  />
                                </div>
                                <span className="w-24 text-right font-mono-nums tabular-nums font-semibold">
                                  {formatINR(rec.summary.totalIncome, false)}
                                </span>
                              </div>
                            </div>
                          </div>
                        ));
                      })()}
                    </div>
                  </div>
                )}
              </section>
            </>
          )}
        </div>
      )}
    </div>
  );
};
