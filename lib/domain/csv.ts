import type { RepairCategory, RepairRecord, Vehicle } from "./types";
import { isCategory, isIsoDate, parseNonNegative } from "./validation";
import { createId, nowIso } from "./ids";

export const CSV_FIELDS = [
  "date",
  "vehicle",
  "description",
  "category",
  "cost",
  "odometer",
  "breakdown",
  "downtimeDays",
] as const;

export const CSV_FIELD_LABELS: Record<(typeof CSV_FIELDS)[number], string> = {
  date: "Repair date",
  vehicle: "Vehicle identifier",
  description: "Description",
  category: "Category",
  cost: "Cost",
  odometer: "Odometer",
  breakdown: "Breakdown",
  downtimeDays: "Downtime days",
};

export type CsvField = (typeof CSV_FIELDS)[number];

export type ColumnMapping = Partial<Record<CsvField, string>>;

export type ParsedCsv = {
  headers: string[];
  rows: Record<string, string>[];
};

export type CsvRowIssue = {
  row: number;
  message: string;
};

export type MappedCsvRow = {
  row: number;
  date: string;
  vehicleKey: string;
  vehicleId?: string;
  description: string;
  category: RepairCategory;
  cost: number;
  odometer?: number;
  breakdown: boolean;
  downtimeDays?: number;
  duplicateOf?: string;
};

function splitCsvLine(line: string): string[] {
  const cells: string[] = [];
  let current = "";
  let quoted = false;
  for (let i = 0; i < line.length; i += 1) {
    const char = line[i];
    if (quoted) {
      if (char === '"' && line[i + 1] === '"') {
        current += '"';
        i += 1;
      } else if (char === '"') {
        quoted = false;
      } else {
        current += char;
      }
    } else if (char === '"') {
      quoted = true;
    } else if (char === ",") {
      cells.push(current.trim());
      current = "";
    } else {
      current += char;
    }
  }
  cells.push(current.trim());
  return cells;
}

export function parseCsv(text: string): ParsedCsv {
  const lines = text
    .replace(/^\uFEFF/, "")
    .split(/\r?\n/)
    .filter((line) => line.trim().length > 0);
  if (lines.length === 0) return { headers: [], rows: [] };
  const headers = splitCsvLine(lines[0]).map((header) => header.trim());
  const rows = lines.slice(1).map((line) => {
    const cells = splitCsvLine(line);
    const row: Record<string, string> = {};
    headers.forEach((header, index) => {
      row[header] = cells[index] ?? "";
    });
    return row;
  });
  return { headers, rows };
}

export function guessMapping(headers: string[]): ColumnMapping {
  const mapping: ColumnMapping = {};
  const normalised = headers.map((header) => ({
    header,
    key: header.toLowerCase().replace(/[^a-z0-9]/g, ""),
  }));
  const aliases: Record<CsvField, string[]> = {
    date: ["date", "repairdate", "invoicedate"],
    vehicle: ["vehicle", "vehicleid", "identifier", "registration", "unit"],
    description: ["description", "work", "repair", "details"],
    category: ["category", "type", "repaircategory"],
    cost: ["cost", "amount", "total", "price"],
    odometer: ["odometer", "mileage", "km", "miles"],
    breakdown: ["breakdown", "isbreakdown", "failed"],
    downtimeDays: ["downtimedays", "downtime", "daysdown"],
  };
  for (const field of CSV_FIELDS) {
    const match = normalised.find((item) => aliases[field].includes(item.key));
    if (match) mapping[field] = match.header;
  }
  return mapping;
}

function parseBreakdown(value: string): boolean {
  const normalised = value.trim().toLowerCase();
  return ["yes", "true", "1", "y", "breakdown"].includes(normalised);
}

function parseCategory(value: string): RepairCategory | undefined {
  const normalised = value.trim().toLowerCase().replace(/[^a-z]/g, "");
  const aliases: Record<string, RepairCategory> = {
    service: "service",
    maintenance: "service",
    brakes: "brakes",
    brake: "brakes",
    tyres: "tyres",
    tires: "tyres",
    tyre: "tyres",
    tire: "tyres",
    engine: "engine",
    electrical: "electrical",
    electric: "electrical",
    body: "body",
    transmission: "transmission",
    hvac: "hvac",
    other: "other",
  };
  if (isCategory(normalised)) return normalised;
  return aliases[normalised];
}

export function mapCsvRows(
  parsed: ParsedCsv,
  mapping: ColumnMapping,
  vehicles: Vehicle[],
  existing: RepairRecord[],
): { valid: MappedCsvRow[]; issues: CsvRowIssue[] } {
  const valid: MappedCsvRow[] = [];
  const issues: CsvRowIssue[] = [];
  const required: CsvField[] = ["date", "vehicle", "description", "category", "cost"];

  parsed.rows.forEach((row, index) => {
    const rowNumber = index + 2;
    for (const field of required) {
      if (!mapping[field]) {
        issues.push({ row: rowNumber, message: `Map a column for ${field}.` });
        return;
      }
    }

    const date = mapping.date ? row[mapping.date] : "";
    const vehicleKey = mapping.vehicle ? row[mapping.vehicle] : "";
    const description = mapping.description ? row[mapping.description] : "";
    const categoryRaw = mapping.category ? row[mapping.category] : "";
    const costRaw = mapping.cost ? row[mapping.cost] : "";
    const odometerRaw = mapping.odometer ? row[mapping.odometer] : "";
    const breakdownRaw = mapping.breakdown ? row[mapping.breakdown] : "";
    const downtimeRaw = mapping.downtimeDays ? row[mapping.downtimeDays] : "";

    if (!isIsoDate(date)) {
      issues.push({ row: rowNumber, message: "Date must use YYYY-MM-DD." });
      return;
    }
    if (!vehicleKey.trim()) {
      issues.push({ row: rowNumber, message: "Vehicle is missing." });
      return;
    }
    const vehicle = vehicles.find(
      (item) =>
        item.identifier.toLowerCase() === vehicleKey.trim().toLowerCase() ||
        item.registration?.toLowerCase() === vehicleKey.trim().toLowerCase(),
    );
    if (!vehicle) {
      issues.push({
        row: rowNumber,
        message: `No vehicle matches “${vehicleKey.trim()}”. Add the vehicle first.`,
      });
      return;
    }
    if (!description.trim()) {
      issues.push({ row: rowNumber, message: "Description is missing." });
      return;
    }
    const category = parseCategory(categoryRaw);
    if (!category) {
      issues.push({ row: rowNumber, message: "Category is not recognised." });
      return;
    }
    const cost = parseNonNegative(costRaw);
    if (cost === undefined) {
      issues.push({ row: rowNumber, message: "Cost must be a number of zero or more." });
      return;
    }
    const odometer = odometerRaw.trim() ? parseNonNegative(odometerRaw) : undefined;
    if (odometerRaw.trim() && odometer === undefined) {
      issues.push({ row: rowNumber, message: "Odometer must be a number of zero or more." });
      return;
    }
    const downtimeDays = downtimeRaw.trim() ? parseNonNegative(downtimeRaw) : undefined;
    if (downtimeRaw.trim() && downtimeDays === undefined) {
      issues.push({ row: rowNumber, message: "Downtime must be a number of zero or more." });
      return;
    }

    const duplicate = existing.find(
      (record) =>
        record.vehicleId === vehicle.id &&
        record.date === date &&
        record.cost === cost &&
        record.description.trim().toLowerCase() === description.trim().toLowerCase(),
    );

    valid.push({
      row: rowNumber,
      date,
      vehicleKey: vehicleKey.trim(),
      vehicleId: vehicle.id,
      description: description.trim(),
      category,
      cost,
      odometer,
      breakdown: parseBreakdown(breakdownRaw),
      downtimeDays,
      duplicateOf: duplicate?.id,
    });
  });

  return { valid, issues };
}

export function mappedRowsToRecords(
  rows: MappedCsvRow[],
  vehicles: Vehicle[],
  filename: string,
): RepairRecord[] {
  const timestamp = nowIso();
  return rows.flatMap((row) => {
    const vehicle = vehicles.find((item) => item.id === row.vehicleId);
    if (!vehicle) return [];
    return [
      {
        id: createId("rec"),
        vehicleId: vehicle.id,
        date: row.date,
        description: row.description,
        category: row.category,
        cost: row.cost,
        currency: vehicle.currency,
        odometer: row.odometer,
        odometerUnit: row.odometer === undefined ? undefined : vehicle.odometerUnit,
        breakdown: row.breakdown,
        downtimeDays: row.downtimeDays,
        source: { type: "csv" as const, filename, row: row.row },
        createdAt: timestamp,
        updatedAt: timestamp,
      },
    ];
  });
}
