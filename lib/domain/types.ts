export type DistanceUnit = "km" | "mi";

export type RouteIntensity = "urban" | "mixed" | "long-haul";

export type RepairCategory =
  | "service"
  | "brakes"
  | "tyres"
  | "engine"
  | "electrical"
  | "body"
  | "transmission"
  | "hvac"
  | "other";

export type RecordSource =
  | { type: "manual" }
  | { type: "csv"; filename: string; row: number };

export type Vehicle = {
  id: string;
  identifier: string;
  registration?: string;
  makeModel: string;
  year: number;
  odometer: number;
  odometerUnit: DistanceUnit;
  currency: string;
  routeIntensity?: RouteIntensity;
  createdAt: string;
  updatedAt: string;
};

export type RepairRecord = {
  id: string;
  vehicleId: string;
  date: string;
  description: string;
  category: RepairCategory;
  cost: number;
  currency: string;
  odometer?: number;
  odometerUnit?: DistanceUnit;
  breakdown: boolean;
  downtimeDays?: number;
  source: RecordSource;
  createdAt: string;
  updatedAt: string;
};

export type PlannerSettings = {
  defaultCurrency: string;
  defaultUnit: DistanceUnit;
  conversionRates: Record<string, number>;
};

export type RangeInput = {
  low?: number;
  high?: number;
};

export type KeepAssumptions = {
  repair: RangeInput;
  downtimeDays: RangeInput;
  downtimeCostPerDay?: number;
};

export type RotateAssumptions = {
  remainingRepair: RangeInput;
  reassignmentCost?: number;
  downtimeDays: RangeInput;
  downtimeCostPerDay?: number;
};

export type ReplaceAssumptions = {
  purchasePrice?: number;
  resaleProceeds?: number;
  financingCosts?: number;
  routeReassignmentCost?: number;
  downtimeDays: RangeInput;
  downtimeCostPerDay?: number;
};

export type DecisionAssumptions = {
  vehicleId: string;
  horizonMonths: number;
  keep: KeepAssumptions;
  rotate: RotateAssumptions;
  replace: ReplaceAssumptions;
};

export type FleetState = {
  vehicles: Vehicle[];
  records: RepairRecord[];
  settings: PlannerSettings;
  decisions: DecisionAssumptions[];
};

export const REPAIR_CATEGORIES: { value: RepairCategory; label: string }[] = [
  { value: "service", label: "Service" },
  { value: "brakes", label: "Brakes" },
  { value: "tyres", label: "Tyres" },
  { value: "engine", label: "Engine" },
  { value: "electrical", label: "Electrical" },
  { value: "body", label: "Body" },
  { value: "transmission", label: "Transmission" },
  { value: "hvac", label: "HVAC" },
  { value: "other", label: "Other" },
];

export const ROUTE_INTENSITIES: { value: RouteIntensity; label: string }[] = [
  { value: "urban", label: "Urban" },
  { value: "mixed", label: "Mixed" },
  { value: "long-haul", label: "Long-haul" },
];

export const CURRENCIES = [
  "USD",
  "EUR",
  "GBP",
  "CAD",
  "AUD",
  "NZD",
  "ZAR",
  "NGN",
  "KES",
  "INR",
  "AED",
  "SGD",
  "JPY",
  "BRL",
  "MXN",
] as const;

export function emptySettings(): PlannerSettings {
  return {
    defaultCurrency: "USD",
    defaultUnit: "km",
    conversionRates: {},
  };
}

export function emptyFleetState(): FleetState {
  return {
    vehicles: [],
    records: [],
    settings: emptySettings(),
    decisions: [],
  };
}

export function categoryLabel(category: RepairCategory): string {
  return REPAIR_CATEGORIES.find((item) => item.value === category)?.label ?? category;
}
