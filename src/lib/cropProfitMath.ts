import type {
  CropProfitInput,
  CropProfitSummary,
  ExpenseCategoryBreakdown,
  ExpenseCategoryKey,
  LandUnit,
  WeightUnit,
} from '../types';

export const STANDARD_EXPENSE_CATEGORIES: ExpenseCategoryKey[] = [
  'seeds',
  'fertilizers',
  'pesticides',
  'labour',
  'tractor',
  'diesel',
  'electricity',
  'irrigation',
  'land_prep',
  'transport',
  'packaging',
  'storage',
  'land_rent',
  'loan_interest',
  'other',
];

export function safeNum(value: unknown): number {
  const n = typeof value === 'number' ? value : Number(value);
  if (!Number.isFinite(n) || n < 0) return 0;
  return n;
}

export function round2(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

export function toKg(quantity: number, unit: WeightUnit): number {
  const q = safeNum(quantity);
  if (unit === 'quintal') return q * 100;
  if (unit === 'tonne') return q * 1000;
  return q;
}

export function fromKg(kg: number, targetUnit: WeightUnit): number {
  if (targetUnit === 'quintal') return kg / 100;
  if (targetUnit === 'tonne') return kg / 1000;
  return kg;
}

export function toAcres(area: number, unit: LandUnit): number {
  const a = safeNum(area);
  if (unit === 'hectare') return a * 2.47105;
  if (unit === 'guntha') return a / 40;
  return a;
}

export function formatINR(amount: number, showDecimals = true): string {
  const val = Number.isFinite(amount) ? amount : 0;
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: showDecimals && Math.abs(val % 1) > 0.001 ? 2 : 0,
    maximumFractionDigits: showDecimals ? 2 : 0,
  }).format(val);
}

export function formatQty(value: number): string {
  const val = Number.isFinite(value) ? value : 0;
  return new Intl.NumberFormat('en-IN', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(val);
}

export function computeCropProfitSummary(input: CropProfitInput): CropProfitSummary {
  const landAreaAcres = toAcres(input.landArea, input.landUnit);

  let totalExpenses = 0;
  const breakdownMap = new Map<
    string,
    { category: ExpenseCategoryKey; customName?: string; amount: number }
  >();

  for (const item of input.expenses) {
    const amt = safeNum(item.amount);
    totalExpenses += amt;

    if (amt > 0) {
      const customTrimmed = (item.customName || '').trim();
      const mapKey =
        item.category === 'custom' || (item.category === 'other' && customTrimmed)
          ? `custom:${customTrimmed || 'custom'}`
          : item.category;

      const existing = breakdownMap.get(mapKey);
      if (existing) {
        existing.amount += amt;
      } else {
        breakdownMap.set(mapKey, {
          category: item.category,
          customName: customTrimmed || undefined,
          amount: amt,
        });
      }
    }
  }

  let totalCropSalesIncome = 0;
  let totalSoldKg = 0;
  for (const sale of input.sales) {
    const qty = safeNum(sale.quantity);
    const price = safeNum(sale.pricePerUnit);
    totalCropSalesIncome += qty * price;
    totalSoldKg += toKg(qty, sale.unit);
  }

  const additionalIncome = safeNum(input.additionalIncome);
  const totalIncome = totalCropSalesIncome + additionalIncome;
  const netProfitLoss = totalIncome - totalExpenses;

  const harvestedKg = toKg(input.harvestedQty, input.harvestUnit);
  const harvestedQuintals = harvestedKg / 100;
  const harvestedInHarvestUnit = safeNum(input.harvestedQty);

  const totalSoldQuintals = totalSoldKg / 100;
  const totalSoldInHarvestUnit = fromKg(totalSoldKg, input.harvestUnit);

  const remainingStockKg = harvestedKg - totalSoldKg;
  const remainingStockInHarvestUnit = fromKg(remainingStockKg, input.harvestUnit);
  const oversoldWarning = totalSoldKg > harvestedKg + 0.0001 && harvestedKg > 0;

  const costPerAcre = landAreaAcres > 0 ? totalExpenses / landAreaAcres : 0;
  const costPerQuintal = harvestedQuintals > 0 ? totalExpenses / harvestedQuintals : 0;

  const avgSellingPricePerQuintal =
    totalSoldQuintals > 0 ? totalCropSalesIncome / totalSoldQuintals : 0;
  const avgSellingPricePerHarvestUnit =
    totalSoldInHarvestUnit > 0 ? totalCropSalesIncome / totalSoldInHarvestUnit : 0;

  const profitPerAcre = landAreaAcres > 0 ? netProfitLoss / landAreaAcres : 0;
  const profitMarginPercent =
    totalIncome > 0 ? (netProfitLoss / totalIncome) * 100 : null;

  const netCostToRecoverFromCrop = Math.max(0, totalExpenses - additionalIncome);
  const breakEvenPricePerQuintal =
    harvestedQuintals > 0 ? netCostToRecoverFromCrop / harvestedQuintals : 0;
  const breakEvenPricePerHarvestUnit =
    harvestedInHarvestUnit > 0 ? netCostToRecoverFromCrop / harvestedInHarvestUnit : 0;

  const categoryBreakdown: ExpenseCategoryBreakdown[] = Array.from(breakdownMap.entries())
    .map(([key, entry]) => ({
      key,
      category: entry.category,
      customName: entry.customName,
      amount: round2(entry.amount),
      percent: totalExpenses > 0 ? round2((entry.amount / totalExpenses) * 100) : 0,
    }))
    .sort((a, b) => b.amount - a.amount);

  return {
    landAreaAcres: round2(landAreaAcres),
    totalExpenses: round2(totalExpenses),
    totalCropSalesIncome: round2(totalCropSalesIncome),
    additionalIncome: round2(additionalIncome),
    totalIncome: round2(totalIncome),
    netProfitLoss: round2(netProfitLoss),
    isProfit: netProfitLoss > 0.005,
    isLoss: netProfitLoss < -0.005,
    harvestedKg: round2(harvestedKg),
    harvestedQuintals: round2(harvestedQuintals),
    harvestedInHarvestUnit: round2(harvestedInHarvestUnit),
    totalSoldKg: round2(totalSoldKg),
    totalSoldQuintals: round2(totalSoldQuintals),
    totalSoldInHarvestUnit: round2(totalSoldInHarvestUnit),
    remainingStockKg: round2(remainingStockKg),
    remainingStockInHarvestUnit: round2(remainingStockInHarvestUnit),
    oversoldWarning,
    costPerAcre: round2(costPerAcre),
    costPerQuintal: round2(costPerQuintal),
    avgSellingPricePerQuintal: round2(avgSellingPricePerQuintal),
    avgSellingPricePerHarvestUnit: round2(avgSellingPricePerHarvestUnit),
    profitPerAcre: round2(profitPerAcre),
    profitMarginPercent: profitMarginPercent !== null ? round2(profitMarginPercent) : null,
    breakEvenPricePerQuintal: round2(breakEvenPricePerQuintal),
    breakEvenPricePerHarvestUnit: round2(breakEvenPricePerHarvestUnit),
    categoryBreakdown,
  };
}
