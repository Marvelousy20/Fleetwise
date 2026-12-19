import type { FleetState } from "./types";

const FORMULA_PREFIX = /^[=+\-@\t\r]/;

export function sanitiseSpreadsheetCell(value: string): string {
  if (FORMULA_PREFIX.test(value)) return `'${value}`;
  return value;
}

function csvEscape(value: string): string {
  const safe = sanitiseSpreadsheetCell(value);
  if (/[",\n]/.test(safe)) return `"${safe.replace(/"/g, '""')}"`;
  return safe;
}

export function exportFleetCsv(state: FleetState): string {
  const header = [
    "record_id",
    "vehicle_id",
    "vehicle_identifier",
    "registration",
    "date",
    "description",
    "category",
    "cost",
    "currency",
    "odometer",
    "odometer_unit",
    "breakdown",
    "downtime_days",
    "source",
    "source_filename",
  ];

  const vehicleById = new Map(state.vehicles.map((vehicle) => [vehicle.id, vehicle]));
  const lines = [header.join(",")];

  for (const record of state.records) {
    const vehicle = vehicleById.get(record.vehicleId);
    const cells = [
      record.id,
      record.vehicleId,
      vehicle?.identifier ?? "",
      vehicle?.registration ?? "",
      record.date,
      record.description,
      record.category,
      String(record.cost),
      record.currency,
      record.odometer === undefined ? "" : String(record.odometer),
      record.odometerUnit ?? "",
      record.breakdown ? "yes" : "no",
      record.downtimeDays === undefined ? "" : String(record.downtimeDays),
      record.source.type,
      record.source.type === "csv" ? record.source.filename : "",
    ].map((cell) => csvEscape(cell));
    lines.push(cells.join(","));
  }

  return `${lines.join("\n")}\n`;
}

export function exportFleetJson(state: FleetState): string {
  return `${JSON.stringify(state, null, 2)}\n`;
}
