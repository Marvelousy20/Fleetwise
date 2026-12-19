"use client";

import { FormEvent, useMemo, useState } from "react";
import { useFleet } from "@/components/planner/fleet-provider";
import { Button } from "@/components/ui/button";
import { EmptyState, Field, SelectInput, TextArea, TextInput } from "@/components/ui/field";
import {
  CSV_FIELDS,
  CSV_FIELD_LABELS,
  guessMapping,
  mapCsvRows,
  mappedRowsToRecords,
  parseCsv,
  type ColumnMapping,
  type MappedCsvRow,
} from "@/lib/domain/csv";
import { REPAIR_CATEGORIES, categoryLabel, type RepairCategory } from "@/lib/domain/types";
import { hasErrors, parseNonNegative, validateRecordInput, type FieldErrors } from "@/lib/domain/validation";
import { formatDate, formatMoney } from "@/lib/format";

type ImportStep = "idle" | "map" | "review";

export default function RecordsPage() {
  const { state, addRecord, addRecords, removeRecord } = useFleet();
  const [errors, setErrors] = useState<FieldErrors>({});
  const [fileMeta, setFileMeta] = useState<{ name: string; size: number; type: string } | null>(null);
  const [csvName, setCsvName] = useState("");
  const [parsed, setParsed] = useState<ReturnType<typeof parseCsv> | null>(null);
  const [mapping, setMapping] = useState<ColumnMapping>({});
  const [step, setStep] = useState<ImportStep>("idle");
  const [review, setReview] = useState<{ valid: MappedCsvRow[]; issues: { row: number; message: string }[] } | null>(
    null,
  );
  const [includeDuplicates, setIncludeDuplicates] = useState(false);

  const vehiclesById = useMemo(
    () => new Map(state.vehicles.map((vehicle) => [vehicle.id, vehicle])),
    [state.vehicles],
  );

  function onManualSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const vehicleId = String(form.get("vehicleId") ?? "");
    const date = String(form.get("date") ?? "");
    const description = String(form.get("description") ?? "");
    const category = String(form.get("category") ?? "");
    const cost = String(form.get("cost") ?? "");
    const odometer = String(form.get("odometer") ?? "");
    const downtimeDays = String(form.get("downtimeDays") ?? "");
    const breakdown = form.get("breakdown") === "on";
    const nextErrors = validateRecordInput({
      vehicleId,
      date,
      description,
      category,
      cost,
      odometer,
      downtimeDays,
    });
    setErrors(nextErrors);
    if (hasErrors(nextErrors)) return;
    const vehicle = state.vehicles.find((item) => item.id === vehicleId);
    if (!vehicle) return;
    addRecord({
      vehicleId,
      date,
      description: description.trim(),
      category: category as RepairCategory,
      cost: parseNonNegative(cost) ?? 0,
      currency: vehicle.currency,
      odometer: odometer.trim() ? parseNonNegative(odometer) : undefined,
      odometerUnit: odometer.trim() ? vehicle.odometerUnit : undefined,
      breakdown,
      downtimeDays: downtimeDays.trim() ? parseNonNegative(downtimeDays) : undefined,
      source: { type: "manual" },
    });
    event.currentTarget.reset();
  }

  async function onFile(file: File | undefined) {
    if (!file) return;
    setFileMeta({ name: file.name, size: file.size, type: file.type || "unknown" });
    const isCsv = file.name.toLowerCase().endsWith(".csv") || file.type === "text/csv";
    if (!isCsv) {
      setParsed(null);
      setStep("idle");
      return;
    }
    const text = await file.text();
    const next = parseCsv(text);
    setCsvName(file.name);
    setParsed(next);
    setMapping(guessMapping(next.headers));
    setStep("map");
  }

  return (
    <section className="space-y-8">
      <div>
        <h1 className="font-display text-2xl font-semibold">Records</h1>
        <p className="mt-2 max-w-2xl text-[15px] leading-7 text-slate">
          Upload workshop invoices, maintenance records, mileage readings and breakdown logs. Files
          stay in this browser and are not sent to a server.
        </p>
      </div>

      <div className="rounded-[12px] border border-line bg-white p-5">
        <h2 className="font-display text-lg font-semibold">Upload fleet records</h2>
        <p className="mt-2 text-[15px] leading-7 text-slate">
          Add workshop files for the fleet. Spreadsheet exports can be reviewed before records are
          added. Invoice PDFs and photos can be kept for reference; figures are not extracted from
          those files in the planner.
        </p>
        <input
          className="mt-4 block w-full text-sm"
          type="file"
          accept=".csv,text/csv,application/pdf,image/*"
          onChange={(event) => onFile(event.target.files?.[0])}
        />
        {fileMeta ? (
          <p className="mt-3 text-sm text-slate">
            Selected {fileMeta.name} · {(fileMeta.size / 1024).toFixed(1)} KB · {fileMeta.type}
          </p>
        ) : null}

        {step === "map" && parsed ? (
          <div className="mt-5 space-y-3">
            <h3 className="font-medium">Match columns</h3>
            {CSV_FIELDS.map((field) => (
              <Field key={field} label={CSV_FIELD_LABELS[field]} htmlFor={`map-${field}`}>
                <SelectInput
                  id={`map-${field}`}
                  value={mapping[field] ?? ""}
                  onChange={(event) => setMapping({ ...mapping, [field]: event.target.value || undefined })}
                >
                  <option value="">Not mapped</option>
                  {parsed.headers.map((header) => (
                    <option key={header} value={header}>
                      {header}
                    </option>
                  ))}
                </SelectInput>
              </Field>
            ))}
            <Button
              onClick={() => {
                setReview(mapCsvRows(parsed, mapping, state.vehicles, state.records));
                setStep("review");
              }}
            >
              Review rows
            </Button>
          </div>
        ) : null}

        {step === "review" && review ? (
          <div className="mt-5">
            <h3 className="font-medium">Review upload</h3>
            <p className="mt-2 text-sm text-slate">
              {review.valid.length} valid row{review.valid.length === 1 ? "" : "s"}, {review.issues.length}{" "}
              issue{review.issues.length === 1 ? "" : "s"}.
            </p>
            {review.issues.length > 0 ? (
              <ul className="mt-3 space-y-1 text-sm text-danger">
                {review.issues.map((issue) => (
                  <li key={`${issue.row}-${issue.message}`}>
                    Row {issue.row}: {issue.message}
                  </li>
                ))}
              </ul>
            ) : null}
            {review.valid.some((row) => row.duplicateOf) ? (
              <label className="mt-4 flex min-h-11 items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={includeDuplicates}
                  onChange={(event) => setIncludeDuplicates(event.target.checked)}
                />
                Include rows that match an existing date, vehicle, description and cost
              </label>
            ) : null}
            <div className="mt-4 overflow-x-auto">
              <table className="min-w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-line text-slate">
                    <th className="py-2 pr-3">Row</th>
                    <th className="py-2 pr-3">Vehicle</th>
                    <th className="py-2 pr-3">Date</th>
                    <th className="py-2 pr-3">Cost</th>
                    <th className="py-2">Duplicate</th>
                  </tr>
                </thead>
                <tbody>
                  {review.valid.map((row) => (
                    <tr key={row.row} className="border-b border-line">
                      <td className="py-2 pr-3">{row.row}</td>
                      <td className="py-2 pr-3">{row.vehicleKey}</td>
                      <td className="py-2 pr-3">{row.date}</td>
                      <td className="py-2 pr-3 tabular">{row.cost}</td>
                      <td className="py-2">{row.duplicateOf ? "Possible duplicate" : "No"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-4 flex gap-3">
              <Button
                onClick={() => {
                  const rows = review.valid.filter((row) => includeDuplicates || !row.duplicateOf);
                  addRecords(mappedRowsToRecords(rows, state.vehicles, csvName));
                  setStep("idle");
                  setReview(null);
                  setParsed(null);
                }}
                disabled={review.valid.length === 0}
              >
                Confirm upload
              </Button>
              <Button variant="secondary" onClick={() => setStep("map")}>
                Back to columns
              </Button>
            </div>
          </div>
        ) : null}
      </div>

      {state.vehicles.length === 0 ? (
        <EmptyState
          title="Add a vehicle first"
          body="Maintenance history needs a vehicle. Open Fleet, add the vehicle, then return here to upload records."
        />
      ) : (
        <form onSubmit={onManualSubmit} className="rounded-[12px] border border-line bg-white p-5" noValidate>
          <h2 className="font-display text-lg font-semibold">Add a missing repair</h2>
          <p className="mt-2 text-[15px] leading-7 text-slate">
            Use this when a workshop record is not in the uploaded files.
          </p>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <Field label="Vehicle" htmlFor="vehicleId" error={errors.vehicleId}>
              <SelectInput id="vehicleId" name="vehicleId" defaultValue="">
                <option value="">Choose a vehicle</option>
                {state.vehicles.map((vehicle) => (
                  <option key={vehicle.id} value={vehicle.id}>
                    {vehicle.identifier}
                  </option>
                ))}
              </SelectInput>
            </Field>
            <Field label="Repair date" htmlFor="date" error={errors.date}>
              <TextInput id="date" name="date" type="date" />
            </Field>
            <Field label="Category" htmlFor="category" error={errors.category}>
              <SelectInput id="category" name="category" defaultValue="">
                <option value="">Choose a category</option>
                {REPAIR_CATEGORIES.map((item) => (
                  <option key={item.value} value={item.value}>
                    {item.label}
                  </option>
                ))}
              </SelectInput>
            </Field>
            <Field label="Cost" htmlFor="cost" error={errors.cost}>
              <TextInput id="cost" name="cost" inputMode="decimal" />
            </Field>
            <Field label="Odometer (optional)" htmlFor="odometer" error={errors.odometer}>
              <TextInput id="odometer" name="odometer" inputMode="decimal" />
            </Field>
            <Field label="Downtime days (optional)" htmlFor="downtimeDays" error={errors.downtimeDays}>
              <TextInput id="downtimeDays" name="downtimeDays" inputMode="decimal" />
            </Field>
          </div>
          <div className="mt-4">
            <Field label="Description" htmlFor="description" error={errors.description}>
              <TextArea id="description" name="description" rows={3} />
            </Field>
          </div>
          <label className="mt-4 flex min-h-11 items-center gap-2 text-sm">
            <input type="checkbox" name="breakdown" />
            This repair followed a breakdown
          </label>
          <div className="mt-4">
            <Button type="submit">Save record</Button>
          </div>
        </form>
      )}

      <div>
        <h2 className="font-display text-lg font-semibold">Fleet records</h2>
        {state.records.length === 0 ? (
          <p className="mt-3 text-[15px] text-slate">No maintenance records in this fleet yet.</p>
        ) : (
          <div className="mt-4 overflow-x-auto rounded-[12px] border border-line bg-white">
            <table className="min-w-full text-left text-sm">
              <thead className="text-slate">
                <tr className="border-b border-line">
                  <th className="px-4 py-3 font-medium">Date</th>
                  <th className="px-4 py-3 font-medium">Vehicle</th>
                  <th className="px-4 py-3 font-medium">Category</th>
                  <th className="px-4 py-3 font-medium">Cost</th>
                  <th className="px-4 py-3 font-medium">Source</th>
                  <th className="px-4 py-3 font-medium"> </th>
                </tr>
              </thead>
              <tbody>
                {state.records
                  .slice()
                  .sort((a, b) => b.date.localeCompare(a.date))
                  .map((record) => (
                    <tr key={record.id} className="border-b border-line last:border-0">
                      <td className="px-4 py-3">{formatDate(record.date)}</td>
                      <td className="px-4 py-3">{vehiclesById.get(record.vehicleId)?.identifier ?? "Unknown"}</td>
                      <td className="px-4 py-3">{categoryLabel(record.category)}</td>
                      <td className="px-4 py-3 tabular">{formatMoney(record.cost, record.currency)}</td>
                      <td className="px-4 py-3">
                        {record.source.type === "csv" ? record.source.filename : "Added in planner"}
                      </td>
                      <td className="px-4 py-3">
                        <Button variant="secondary" onClick={() => removeRecord(record.id)}>
                          Remove
                        </Button>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}
