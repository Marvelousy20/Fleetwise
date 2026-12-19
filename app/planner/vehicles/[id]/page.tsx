"use client";

import Link from "next/link";
import { use, useMemo } from "react";
import { useFleet } from "@/components/planner/fleet-provider";
import { ButtonLink } from "@/components/ui/button";
import { SelectInput } from "@/components/ui/field";
import {
  observedDowntime,
  recordsForVehicle,
  repeatCategories,
  totalsByCurrency,
  vehicleCompleteness,
} from "@/lib/domain/calculations";
import { REPAIR_CATEGORIES, categoryLabel, type RepairCategory } from "@/lib/domain/types";
import { formatDate, formatDistance, formatMoney } from "@/lib/format";

export default function VehicleDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { ready, state, updateRecord } = useFleet();
  const vehicle = state.vehicles.find((item) => item.id === id);
  const records = useMemo(() => recordsForVehicle(state.records, id), [id, state.records]);

  if (!ready) return <p className="text-slate">Loading vehicle…</p>;
  if (!vehicle) {
    return (
      <div>
        <h1 className="font-display text-2xl font-semibold">Vehicle not found</h1>
        <p className="mt-2 text-slate">That vehicle is not in this browser session.</p>
        <Link href="/planner" className="mt-4 inline-flex min-h-11 items-center font-semibold text-forest">
          Back to fleet
        </Link>
      </div>
    );
  }

  const totals = totalsByCurrency(records);
  const downtime = observedDowntime(records);
  const repeats = repeatCategories(records);
  const completeness = vehicleCompleteness(vehicle, records);
  const maxCost = Math.max(...records.map((record) => record.cost), 0);

  return (
    <section>
      <p className="text-sm text-slate">
        <Link href="/planner" className="hover:text-asphalt">
          Fleet
        </Link>{" "}
        / {vehicle.identifier}
      </p>
      <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-semibold">{vehicle.identifier}</h1>
          <p className="mt-1 text-slate">
            {vehicle.makeModel} · {vehicle.year}
            {vehicle.registration ? ` · ${vehicle.registration}` : ""}
          </p>
        </div>
        <ButtonLink href="/planner/decisions" variant="secondary">
          Compare options
        </ButtonLink>
      </div>

      <div className="mt-6 grid gap-3 md:grid-cols-4">
        <Summary label="Odometer" value={formatDistance(vehicle.odometer, vehicle.odometerUnit)} />
        <Summary
          label="Recorded spend"
          value={
            totals.length === 0
              ? "Not recorded"
              : totals.map((total) => formatMoney(total.amount, total.currency)).join(" · ")
          }
        />
        <Summary
          label="Observed downtime"
          value={downtime.days === undefined ? "Not recorded" : `${downtime.days} days`}
        />
        <Summary
          label="Data completeness"
          value={`${completeness.recorded} of ${completeness.expected} fields`}
        />
      </div>

      {repeats.length > 0 ? (
        <p className="mt-5 text-[15px] text-asphalt">
          Repeat categories: {repeats.map((item) => `${item.label} (${item.count})`).join(", ")}.
        </p>
      ) : (
        <p className="mt-5 text-[15px] text-slate">No repeat repair categories recorded yet.</p>
      )}

      {completeness.missing.length > 0 ? (
        <p className="mt-2 text-[15px] text-slate">
          Not recorded: {completeness.missing.slice(0, 6).join(", ")}
          {completeness.missing.length > 6 ? "…" : ""}.
        </p>
      ) : null}

      {records.length > 0 ? (
        <div className="mt-8 rounded-[12px] border border-line bg-white p-5">
          <h2 className="font-display text-lg font-semibold">Cost by record</h2>
          <p className="mt-1 text-sm text-slate">Bar length follows the recorded cost of each repair.</p>
          <ul className="mt-4 space-y-3">
            {records.map((record) => (
              <li key={record.id}>
                <div className="flex justify-between gap-3 text-sm">
                  <span>
                    {formatDate(record.date)} · {categoryLabel(record.category)}
                  </span>
                  <span className="tabular">{formatMoney(record.cost, record.currency)}</span>
                </div>
                <div className="mt-1 h-2 rounded-full bg-mineral">
                  <div
                    className="h-2 rounded-full bg-forest"
                    style={{ width: `${maxCost === 0 ? 0 : (record.cost / maxCost) * 100}%` }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className="mt-8">
        <h2 className="font-display text-lg font-semibold">Maintenance history</h2>
        {records.length === 0 ? (
          <p className="mt-3 text-[15px] text-slate">
            No maintenance history is available for this vehicle yet. Upload or add records from the
            Records page.
          </p>
        ) : (
          <div className="mt-4 overflow-x-auto rounded-[12px] border border-line bg-white">
            <table className="min-w-full text-left text-sm">
              <thead className="text-slate">
                <tr className="border-b border-line">
                  <th className="px-4 py-3 font-medium">Date</th>
                  <th className="px-4 py-3 font-medium">Description</th>
                  <th className="px-4 py-3 font-medium">Category</th>
                  <th className="px-4 py-3 font-medium">Cost</th>
                  <th className="px-4 py-3 font-medium">Downtime</th>
                  <th className="px-4 py-3 font-medium">Link</th>
                </tr>
              </thead>
              <tbody>
                {records.map((record) => (
                  <tr key={record.id} className="border-b border-line last:border-0">
                    <td className="px-4 py-3">{formatDate(record.date)}</td>
                    <td className="px-4 py-3">{record.description}</td>
                    <td className="px-4 py-3">
                      <SelectInput
                        aria-label={`Category for ${record.description}`}
                        value={record.category}
                        onChange={(event) =>
                          updateRecord(record.id, { category: event.target.value as RepairCategory })
                        }
                      >
                        {REPAIR_CATEGORIES.map((item) => (
                          <option key={item.value} value={item.value}>
                            {item.label}
                          </option>
                        ))}
                      </SelectInput>
                    </td>
                    <td className="px-4 py-3 tabular">{formatMoney(record.cost, record.currency)}</td>
                    <td className="px-4 py-3">
                      {record.downtimeDays === undefined ? "Not recorded" : `${record.downtimeDays} days`}
                    </td>
                    <td className="px-4 py-3">
                      <SelectInput
                        aria-label={`Vehicle link for ${record.description}`}
                        value={record.vehicleId}
                        onChange={(event) => updateRecord(record.id, { vehicleId: event.target.value })}
                      >
                        {state.vehicles.map((item) => (
                          <option key={item.id} value={item.id}>
                            {item.identifier}
                          </option>
                        ))}
                      </SelectInput>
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

function Summary({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[12px] border border-line bg-white p-4">
      <p className="text-sm text-slate">{label}</p>
      <p className="mt-1 font-medium tabular">{value}</p>
    </div>
  );
}
