import type { DistanceUnit } from "./domain/types";

export function formatMoney(
  amount: number,
  currency: string,
  locale = "en",
): string {
  try {
    return new Intl.NumberFormat(locale, {
      style: "currency",
      currency,
      maximumFractionDigits: 2,
    }).format(amount);
  } catch {
    return `${currency} ${amount.toFixed(2)}`;
  }
}

export function formatNumber(value: number, locale = "en"): string {
  return new Intl.NumberFormat(locale, { maximumFractionDigits: 1 }).format(value);
}

export function formatDistance(value: number, unit: DistanceUnit, locale = "en"): string {
  return `${formatNumber(value, locale)} ${unit}`;
}

export function formatDate(isoDate: string, locale = "en"): string {
  const date = new Date(`${isoDate}T12:00:00`);
  if (Number.isNaN(date.getTime())) return isoDate;
  return new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

export function notRecorded(value: string | number | undefined | null): string {
  if (value === undefined || value === null || value === "") return "Not recorded";
  return String(value);
}
