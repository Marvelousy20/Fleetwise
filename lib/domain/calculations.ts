import type {
  DecisionAssumptions,
  RangeInput,
  RepairCategory,
  RepairRecord,
  Vehicle,
} from "./types";
import { categoryLabel } from "./types";

export type MoneyTotal = {
  currency: string;
  amount: number;
};

export type Completeness = {
  recorded: number;
  expected: number;
  missing: string[];
};

export type OptionBreakdown = {
  option: "keep" | "rotate" | "replace";
  cashLow?: number;
  cashHigh?: number;
  downtimeDaysLow?: number;
  downtimeDaysHigh?: number;
  downtimeCostLow?: number;
  downtimeCostHigh?: number;
  economicLow?: number;
  economicHigh?: number;
  lines: { label: string; value: string }[];
  incomplete: string[];
};

export type ComparisonResult = {
  horizonMonths: number;
  currency: string;
  keep: OptionBreakdown;
  rotate: OptionBreakdown;
  replace: OptionBreakdown;
};

function midpoint(range: RangeInput): number | undefined {
  if (range.low === undefined && range.high === undefined) return undefined;
  if (range.low !== undefined && range.high !== undefined) {
    return (range.low + range.high) / 2;
  }
  return range.low ?? range.high;
}

function rangeLabel(range: RangeInput, format: (value: number) => string): string {
  if (range.low === undefined && range.high === undefined) return "Not entered";
  if (range.low !== undefined && range.high !== undefined) {
    return `${format(range.low)} – ${format(range.high)}`;
  }
  return format((range.low ?? range.high) as number);
}

export function recordsForVehicle(records: RepairRecord[], vehicleId: string): RepairRecord[] {
  return records
    .filter((record) => record.vehicleId === vehicleId)
    .sort((a, b) => b.date.localeCompare(a.date) || b.createdAt.localeCompare(a.createdAt));
}

export function totalsByCurrency(records: RepairRecord[]): MoneyTotal[] {
  const map = new Map<string, number>();
  for (const record of records) {
    map.set(record.currency, (map.get(record.currency) ?? 0) + record.cost);
  }
  return [...map.entries()]
    .map(([currency, amount]) => ({ currency, amount }))
    .sort((a, b) => a.currency.localeCompare(b.currency));
}

export function convertAmount(
  amount: number,
  from: string,
  to: string,
  rates: Record<string, number>,
): number | undefined {
  if (from === to) return amount;
  const key = `${from}_${to}`;
  const inverse = `${to}_${from}`;
  if (rates[key] && rates[key] > 0) return amount * rates[key];
  if (rates[inverse] && rates[inverse] > 0) return amount / rates[inverse];
  return undefined;
}

export function aggregateSpend(
  records: RepairRecord[],
  targetCurrency: string,
  rates: Record<string, number>,
): { amount?: number; currency: string; mixed: boolean; unconverted: string[] } {
  const totals = totalsByCurrency(records);
  if (totals.length === 0) {
    return { amount: 0, currency: targetCurrency, mixed: false, unconverted: [] };
  }
  if (totals.length === 1 && totals[0].currency === targetCurrency) {
    return { amount: totals[0].amount, currency: targetCurrency, mixed: false, unconverted: [] };
  }

  let amount = 0;
  const unconverted: string[] = [];
  for (const total of totals) {
    const converted = convertAmount(total.amount, total.currency, targetCurrency, rates);
    if (converted === undefined) unconverted.push(total.currency);
    else amount += converted;
  }

  if (unconverted.length > 0) {
    return { currency: targetCurrency, mixed: true, unconverted };
  }
  return { amount, currency: targetCurrency, mixed: totals.length > 1, unconverted: [] };
}

export function observedDowntime(records: RepairRecord[]): {
  days?: number;
  recordedCount: number;
  missingCount: number;
} {
  let days = 0;
  let recordedCount = 0;
  let missingCount = 0;
  for (const record of records) {
    if (record.downtimeDays === undefined) missingCount += 1;
    else {
      recordedCount += 1;
      days += record.downtimeDays;
    }
  }
  return {
    days: recordedCount > 0 ? days : undefined,
    recordedCount,
    missingCount,
  };
}

export function repeatCategories(records: RepairRecord[]): {
  category: RepairCategory;
  label: string;
  count: number;
}[] {
  const counts = new Map<RepairCategory, number>();
  for (const record of records) {
    counts.set(record.category, (counts.get(record.category) ?? 0) + 1);
  }
  return [...counts.entries()]
    .filter(([, count]) => count >= 2)
    .map(([category, count]) => ({ category, label: categoryLabel(category), count }))
    .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label));
}

export function vehicleCompleteness(vehicle: Vehicle, records: RepairRecord[]): Completeness {
  const missing: string[] = [];
  if (!vehicle.registration) missing.push("Registration");
  if (!vehicle.routeIntensity) missing.push("Route intensity");
  if (records.length === 0) missing.push("Maintenance records");

  let recorded = 0;
  let expected = 0;
  for (const record of records) {
    expected += 3;
    if (record.odometer !== undefined) recorded += 1;
    else missing.push(`Odometer on ${record.date}`);
    if (record.downtimeDays !== undefined) recorded += 1;
    else missing.push(`Downtime on ${record.date}`);
    recorded += 1;
  }

  const vehicleFields = 2;
  const vehicleRecorded = vehicleFields - (vehicle.registration ? 0 : 1) - (vehicle.routeIntensity ? 0 : 1);
  return {
    recorded: recorded + vehicleRecorded + (records.length > 0 ? 1 : 0),
    expected: expected + vehicleFields + 1,
    missing: [...new Set(missing)],
  };
}

function downtimeCost(days: RangeInput, rate?: number): RangeInput {
  if (rate === undefined) return {};
  return {
    low: days.low === undefined ? undefined : days.low * rate,
    high: days.high === undefined ? undefined : days.high * rate,
  };
}

function addRanges(a: RangeInput, b: RangeInput): RangeInput {
  const low =
    a.low === undefined && b.low === undefined ? undefined : (a.low ?? 0) + (b.low ?? 0);
  const high =
    a.high === undefined && b.high === undefined ? undefined : (a.high ?? 0) + (b.high ?? 0);
  if (a.low === undefined && a.high === undefined) return b;
  if (b.low === undefined && b.high === undefined) return a;
  return { low, high };
}

function economicRange(cash: RangeInput, downtime: RangeInput): RangeInput {
  if (
    cash.low === undefined &&
    cash.high === undefined &&
    downtime.low === undefined &&
    downtime.high === undefined
  ) {
    return {};
  }
  return addRanges(
    {
      low: cash.low ?? cash.high,
      high: cash.high ?? cash.low,
    },
    {
      low: downtime.low ?? downtime.high ?? 0,
      high: downtime.high ?? downtime.low ?? 0,
    },
  );
}

export function compareDecision(
  assumptions: DecisionAssumptions,
  currency: string,
  formatMoney: (amount: number) => string,
): ComparisonResult {
  const keepCash = assumptions.keep.repair;
  const keepDowntimeCost = downtimeCost(
    assumptions.keep.downtimeDays,
    assumptions.keep.downtimeCostPerDay,
  );
  const keepEconomic = economicRange(keepCash, keepDowntimeCost);
  const keepIncomplete: string[] = [];
  if (keepCash.low === undefined && keepCash.high === undefined) {
    keepIncomplete.push("Keep repair estimate");
  }
  if (
    (assumptions.keep.downtimeDays.low !== undefined ||
      assumptions.keep.downtimeDays.high !== undefined) &&
    assumptions.keep.downtimeCostPerDay === undefined
  ) {
    keepIncomplete.push("Keep downtime cost per day");
  }

  const rotateCash = addRanges(assumptions.rotate.remainingRepair, {
    low: assumptions.rotate.reassignmentCost,
    high: assumptions.rotate.reassignmentCost,
  });
  const rotateDowntimeCost = downtimeCost(
    assumptions.rotate.downtimeDays,
    assumptions.rotate.downtimeCostPerDay,
  );
  const rotateEconomic = economicRange(rotateCash, rotateDowntimeCost);
  const rotateIncomplete: string[] = [];
  if (
    assumptions.rotate.remainingRepair.low === undefined &&
    assumptions.rotate.remainingRepair.high === undefined &&
    assumptions.rotate.reassignmentCost === undefined
  ) {
    rotateIncomplete.push("Rotate cost evidence");
  }

  const replaceCashValue =
    (assumptions.replace.purchasePrice ?? 0) +
    (assumptions.replace.financingCosts ?? 0) +
    (assumptions.replace.routeReassignmentCost ?? 0) -
    (assumptions.replace.resaleProceeds ?? 0);
  const replaceHasCash =
    assumptions.replace.purchasePrice !== undefined ||
    assumptions.replace.resaleProceeds !== undefined ||
    assumptions.replace.financingCosts !== undefined ||
    assumptions.replace.routeReassignmentCost !== undefined;
  const replaceCash: RangeInput = replaceHasCash
    ? { low: replaceCashValue, high: replaceCashValue }
    : {};
  const replaceDowntimeCost = downtimeCost(
    assumptions.replace.downtimeDays,
    assumptions.replace.downtimeCostPerDay,
  );
  const replaceEconomic = economicRange(replaceCash, replaceDowntimeCost);
  const replaceIncomplete: string[] = [];
  if (assumptions.replace.purchasePrice === undefined) {
    replaceIncomplete.push("Replacement purchase price");
  }

  return {
    horizonMonths: assumptions.horizonMonths,
    currency,
    keep: {
      option: "keep",
      cashLow: keepCash.low,
      cashHigh: keepCash.high,
      downtimeDaysLow: assumptions.keep.downtimeDays.low,
      downtimeDaysHigh: assumptions.keep.downtimeDays.high,
      downtimeCostLow: keepDowntimeCost.low,
      downtimeCostHigh: keepDowntimeCost.high,
      economicLow: keepEconomic.low,
      economicHigh: keepEconomic.high,
      incomplete: keepIncomplete,
      lines: [
        { label: "Repair estimate", value: rangeLabel(keepCash, formatMoney) },
        {
          label: "Downtime days",
          value: rangeLabel(assumptions.keep.downtimeDays, (value) => `${value}`),
        },
        {
          label: "Downtime cost",
          value: rangeLabel(keepDowntimeCost, formatMoney),
        },
        {
          label: "Economic cost",
          value: rangeLabel(keepEconomic, formatMoney),
        },
      ],
    },
    rotate: {
      option: "rotate",
      cashLow: rotateCash.low,
      cashHigh: rotateCash.high,
      downtimeDaysLow: assumptions.rotate.downtimeDays.low,
      downtimeDaysHigh: assumptions.rotate.downtimeDays.high,
      downtimeCostLow: rotateDowntimeCost.low,
      downtimeCostHigh: rotateDowntimeCost.high,
      economicLow: rotateEconomic.low,
      economicHigh: rotateEconomic.high,
      incomplete: rotateIncomplete,
      lines: [
        {
          label: "Remaining repair estimate",
          value: rangeLabel(assumptions.rotate.remainingRepair, formatMoney),
        },
        {
          label: "Route reassignment",
          value:
            assumptions.rotate.reassignmentCost === undefined
              ? "Not entered"
              : formatMoney(assumptions.rotate.reassignmentCost),
        },
        {
          label: "Downtime days",
          value: rangeLabel(assumptions.rotate.downtimeDays, (value) => `${value}`),
        },
        { label: "Downtime cost", value: rangeLabel(rotateDowntimeCost, formatMoney) },
        { label: "Economic cost", value: rangeLabel(rotateEconomic, formatMoney) },
      ],
    },
    replace: {
      option: "replace",
      cashLow: replaceCash.low,
      cashHigh: replaceCash.high,
      downtimeDaysLow: assumptions.replace.downtimeDays.low,
      downtimeDaysHigh: assumptions.replace.downtimeDays.high,
      downtimeCostLow: replaceDowntimeCost.low,
      downtimeCostHigh: replaceDowntimeCost.high,
      economicLow: replaceEconomic.low,
      economicHigh: replaceEconomic.high,
      incomplete: replaceIncomplete,
      lines: [
        {
          label: "Purchase price",
          value:
            assumptions.replace.purchasePrice === undefined
              ? "Not entered"
              : formatMoney(assumptions.replace.purchasePrice),
        },
        {
          label: "Financing costs",
          value:
            assumptions.replace.financingCosts === undefined
              ? "Not entered"
              : formatMoney(assumptions.replace.financingCosts),
        },
        {
          label: "Route reassignment",
          value:
            assumptions.replace.routeReassignmentCost === undefined
              ? "Not entered"
              : formatMoney(assumptions.replace.routeReassignmentCost),
        },
        {
          label: "Resale proceeds",
          value:
            assumptions.replace.resaleProceeds === undefined
              ? "Not entered"
              : formatMoney(assumptions.replace.resaleProceeds),
        },
        {
          label: "Cash outlay",
          value: replaceHasCash
            ? `${formatMoney(replaceCashValue)} (purchase + financing + reassignment − resale)`
            : "Not entered",
        },
        {
          label: "Downtime days",
          value: rangeLabel(assumptions.replace.downtimeDays, (value) => `${value}`),
        },
        { label: "Downtime cost", value: rangeLabel(replaceDowntimeCost, formatMoney) },
        { label: "Economic cost", value: rangeLabel(replaceEconomic, formatMoney) },
      ],
    },
  };
}

export type PrioritySort = "spend" | "downtime" | "projected";

export type PriorityRow = {
  vehicle: Vehicle;
  spend?: number;
  spendCurrency: string;
  downtimeDays?: number;
  projected?: number;
  reason: string;
};

export function rankVehicles(
  vehicles: Vehicle[],
  records: RepairRecord[],
  sort: PrioritySort,
  projectedByVehicle: Record<string, number | undefined>,
): PriorityRow[] {
  const rows: PriorityRow[] = vehicles.map((vehicle) => {
    const vehicleRecords = recordsForVehicle(records, vehicle.id);
    const totals = totalsByCurrency(vehicleRecords);
    const spend = totals.length === 1 ? totals[0].amount : undefined;
    const spendCurrency = totals.length === 1 ? totals[0].currency : vehicle.currency;
    const downtime = observedDowntime(vehicleRecords);
    const projected = projectedByVehicle[vehicle.id];
    return {
      vehicle,
      spend,
      spendCurrency,
      downtimeDays: downtime.days,
      projected,
      reason: "",
    };
  });

  const comparable = rows.filter((row) => {
    if (sort === "spend") return row.spend !== undefined;
    if (sort === "downtime") return row.downtimeDays !== undefined;
    return row.projected !== undefined;
  });

  comparable.sort((a, b) => {
    const left = sort === "spend" ? a.spend! : sort === "downtime" ? a.downtimeDays! : a.projected!;
    const right = sort === "spend" ? b.spend! : sort === "downtime" ? b.downtimeDays! : b.projected!;
    return right - left;
  });

  return comparable.map((row, index) => {
    const position = index + 1;
    let reason = "";
    if (sort === "spend") {
      reason = `Ranked ${position} because recorded maintenance spend is ${row.spend} ${row.spendCurrency}.`;
    } else if (sort === "downtime") {
      reason = `Ranked ${position} because recorded downtime is ${row.downtimeDays} days.`;
    } else {
      reason = `Ranked ${position} because the projected repair cost you entered is ${row.projected} ${row.vehicle.currency}.`;
    }
    return { ...row, reason };
  });
}

export function defaultDecision(vehicleId: string): DecisionAssumptions {
  return {
    vehicleId,
    horizonMonths: 12,
    keep: { repair: {}, downtimeDays: {} },
    rotate: { remainingRepair: {}, downtimeDays: {} },
    replace: { downtimeDays: {} },
  };
}

export { midpoint };
