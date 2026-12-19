import type { DistanceUnit, RepairCategory, RouteIntensity } from "./types";
import { CURRENCIES, REPAIR_CATEGORIES, ROUTE_INTENSITIES } from "./types";

export type FieldErrors = Record<string, string>;

export function parseFiniteNumber(value: unknown): number | undefined {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value !== "string") return undefined;
  const trimmed = value.trim().replace(/,/g, "");
  if (!trimmed) return undefined;
  const parsed = Number(trimmed);
  return Number.isFinite(parsed) ? parsed : undefined;
}

export function parseNonNegative(value: unknown): number | undefined {
  const parsed = parseFiniteNumber(value);
  if (parsed === undefined || parsed < 0) return undefined;
  return parsed;
}

export function isIsoDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  );
}

export function isCurrency(value: string): boolean {
  return (CURRENCIES as readonly string[]).includes(value.toUpperCase());
}

export function isDistanceUnit(value: string): value is DistanceUnit {
  return value === "km" || value === "mi";
}

export function isCategory(value: string): value is RepairCategory {
  return REPAIR_CATEGORIES.some((item) => item.value === value);
}

export function isRouteIntensity(value: string): value is RouteIntensity {
  return ROUTE_INTENSITIES.some((item) => item.value === value);
}

export function requiredText(value: string, label: string): string | undefined {
  if (!value.trim()) return `${label} is required.`;
  return undefined;
}

export function validateVehicleInput(input: {
  identifier: string;
  makeModel: string;
  year: string;
  odometer: string;
  currency: string;
}): FieldErrors {
  const errors: FieldErrors = {};
  const identifierError = requiredText(input.identifier, "Vehicle identifier");
  if (identifierError) errors.identifier = identifierError;
  const makeError = requiredText(input.makeModel, "Make and model");
  if (makeError) errors.makeModel = makeError;

  const year = parseFiniteNumber(input.year);
  const currentYear = new Date().getFullYear() + 1;
  if (year === undefined || !Number.isInteger(year) || year < 1970 || year > currentYear) {
    errors.year = `Enter a year between 1970 and ${currentYear}.`;
  }

  const odometer = parseNonNegative(input.odometer);
  if (odometer === undefined) errors.odometer = "Enter a valid odometer reading.";

  if (!isCurrency(input.currency)) errors.currency = "Choose a supported currency.";
  return errors;
}

export function validateRecordInput(input: {
  vehicleId: string;
  date: string;
  description: string;
  category: string;
  cost: string;
  odometer: string;
  downtimeDays: string;
}): FieldErrors {
  const errors: FieldErrors = {};
  if (!input.vehicleId) errors.vehicleId = "Choose a vehicle.";
  if (!isIsoDate(input.date)) errors.date = "Enter a valid repair date.";
  const descriptionError = requiredText(input.description, "Description");
  if (descriptionError) errors.description = descriptionError;
  if (!isCategory(input.category)) errors.category = "Choose a category.";
  const cost = parseNonNegative(input.cost);
  if (cost === undefined) errors.cost = "Enter a valid cost.";
  if (input.odometer.trim()) {
    const odometer = parseNonNegative(input.odometer);
    if (odometer === undefined) errors.odometer = "Enter a valid odometer reading.";
  }
  if (input.downtimeDays.trim()) {
    const downtime = parseNonNegative(input.downtimeDays);
    if (downtime === undefined) errors.downtimeDays = "Enter downtime in days, or leave blank.";
  }
  return errors;
}

export function hasErrors(errors: FieldErrors): boolean {
  return Object.keys(errors).length > 0;
}
