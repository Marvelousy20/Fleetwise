"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useDecision, useFleet } from "@/components/planner/fleet-provider";
import { Button } from "@/components/ui/button";
import { EmptyState, Field, SelectInput, TextInput } from "@/components/ui/field";
import {
  compareDecision,
  defaultDecision,
  midpoint,
  rankVehicles,
  type PrioritySort,
} from "@/lib/domain/calculations";
import type { DecisionAssumptions, RangeInput } from "@/lib/domain/types";
import { parseNonNegative } from "@/lib/domain/validation";
import { formatMoney } from "@/lib/format";

export default function DecisionsPage() {
  const { state, saveDecision } = useFleet();
  const [vehicleId, setVehicleId] = useState("");
  const [sort, setSort] = useState<PrioritySort>("spend");
  const selectedId = vehicleId || state.vehicles[0]?.id || "";
  const vehicle = state.vehicles.find((item) => item.id === selectedId);
  const stored = useDecision(selectedId);
  const [draft, setDraft] = useState<DecisionAssumptions | null>(null);
  const assumptions = draft && draft.vehicleId === selectedId ? draft : stored;

  const projected = useMemo(() => {
    const map: Record<string, number | undefined> = {};
    for (const item of state.vehicles) {
      const decision = state.decisions.find((entry) => entry.vehicleId === item.id) ?? defaultDecision(item.id);
      map[item.id] = midpoint(decision.keep.repair);
    }
    return map;
  }, [state.decisions, state.vehicles]);

  const ranked = rankVehicles(state.vehicles, state.records, sort, projected);

  if (state.vehicles.length === 0) {
    return (
      <section>
        <h1 className="font-display text-2xl font-semibold">Decisions</h1>
        <div className="mt-8">
          <EmptyState
            title="Add a vehicle before comparing options"
            body="Decisions compare repair, rotate and replace for a vehicle in the fleet. Start by adding a vehicle."
          />
        </div>
      </section>
    );
  }

  const comparison = vehicle
    ? compareDecision(assumptions, vehicle.currency, (amount) => formatMoney(amount, vehicle.currency))
    : null;

  function update(next: DecisionAssumptions) {
    setDraft(next);
  }

  return (
    <section className="space-y-10">
      <div>
        <h1 className="font-display text-2xl font-semibold">Decisions</h1>
        <p className="mt-2 max-w-3xl text-[15px] leading-7 text-slate">
          Compare the financial and operational impact of keeping, rotating or replacing a vehicle
          over the same horizon. These figures support a planning decision; they are not a guarantee
          of future cost. Roadworthiness remains with qualified professionals.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Vehicle" htmlFor="decision-vehicle">
          <SelectInput
            id="decision-vehicle"
            value={selectedId}
            onChange={(event) => {
              setVehicleId(event.target.value);
              setDraft(null);
            }}
          >
            {state.vehicles.map((item) => (
              <option key={item.id} value={item.id}>
                {item.identifier}
              </option>
            ))}
          </SelectInput>
        </Field>
        <Field label="Horizon (months)" htmlFor="horizon">
          <TextInput
            id="horizon"
            inputMode="numeric"
            value={assumptions.horizonMonths}
            onChange={(event) =>
              update({ ...assumptions, horizonMonths: Number(event.target.value) || 0 })
            }
          />
        </Field>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <AssumptionCard title="Keep" tone="recorded">
          <RangeFields
            legend="Repair estimate"
            value={assumptions.keep.repair}
            onChange={(repair) => update({ ...assumptions, keep: { ...assumptions.keep, repair } })}
          />
          <RangeFields
            legend="Downtime days"
            value={assumptions.keep.downtimeDays}
            onChange={(downtimeDays) =>
              update({ ...assumptions, keep: { ...assumptions.keep, downtimeDays } })
            }
          />
          <NumberField
            label="Downtime cost per day"
            value={assumptions.keep.downtimeCostPerDay}
            onChange={(downtimeCostPerDay) =>
              update({ ...assumptions, keep: { ...assumptions.keep, downtimeCostPerDay } })
            }
          />
        </AssumptionCard>
        <AssumptionCard title="Rotate" tone="assumption">
          <RangeFields
            legend="Remaining repair estimate"
            value={assumptions.rotate.remainingRepair}
            onChange={(remainingRepair) =>
              update({ ...assumptions, rotate: { ...assumptions.rotate, remainingRepair } })
            }
          />
          <NumberField
            label="Route reassignment cost"
            value={assumptions.rotate.reassignmentCost}
            onChange={(reassignmentCost) =>
              update({ ...assumptions, rotate: { ...assumptions.rotate, reassignmentCost } })
            }
          />
          <RangeFields
            legend="Downtime days"
            value={assumptions.rotate.downtimeDays}
            onChange={(downtimeDays) =>
              update({ ...assumptions, rotate: { ...assumptions.rotate, downtimeDays } })
            }
          />
          <NumberField
            label="Downtime cost per day"
            value={assumptions.rotate.downtimeCostPerDay}
            onChange={(downtimeCostPerDay) =>
              update({ ...assumptions, rotate: { ...assumptions.rotate, downtimeCostPerDay } })
            }
          />
        </AssumptionCard>
        <AssumptionCard title="Replace" tone="assumption">
          <NumberField
            label="Purchase price"
            value={assumptions.replace.purchasePrice}
            onChange={(purchasePrice) =>
              update({ ...assumptions, replace: { ...assumptions.replace, purchasePrice } })
            }
          />
          <NumberField
            label="Resale proceeds"
            value={assumptions.replace.resaleProceeds}
            onChange={(resaleProceeds) =>
              update({ ...assumptions, replace: { ...assumptions.replace, resaleProceeds } })
            }
          />
          <NumberField
            label="Financing costs"
            value={assumptions.replace.financingCosts}
            onChange={(financingCosts) =>
              update({ ...assumptions, replace: { ...assumptions.replace, financingCosts } })
            }
          />
          <NumberField
            label="Route reassignment cost"
            value={assumptions.replace.routeReassignmentCost}
            onChange={(routeReassignmentCost) =>
              update({ ...assumptions, replace: { ...assumptions.replace, routeReassignmentCost } })
            }
          />
          <RangeFields
            legend="Downtime days"
            value={assumptions.replace.downtimeDays}
            onChange={(downtimeDays) =>
              update({ ...assumptions, replace: { ...assumptions.replace, downtimeDays } })
            }
          />
          <NumberField
            label="Downtime cost per day"
            value={assumptions.replace.downtimeCostPerDay}
            onChange={(downtimeCostPerDay) =>
              update({ ...assumptions, replace: { ...assumptions.replace, downtimeCostPerDay } })
            }
          />
        </AssumptionCard>
      </div>

      <div className="flex gap-3">
        <Button
          onClick={() => {
            saveDecision(assumptions);
            setDraft(null);
          }}
        >
          Save assumptions
        </Button>
      </div>

      {comparison && vehicle ? (
        <div>
          <h2 className="font-display text-xl font-semibold">Comparison</h2>
          <p className="mt-2 text-sm text-slate">
            Calculated estimates for {vehicle.identifier} over {comparison.horizonMonths} months. Cash
            outlay, downtime and economic cost are shown separately. Resale is subtracted once, in the
            replace cash outlay.
          </p>
          <div className="mt-4 overflow-x-auto rounded-[12px] border border-line bg-white">
            <table className="min-w-full text-left text-sm">
              <thead>
                <tr className="border-b border-line text-slate">
                  <th className="px-4 py-3 font-medium"> </th>
                  <th className="px-4 py-3 font-medium">Keep</th>
                  <th className="px-4 py-3 font-medium">Rotate</th>
                  <th className="px-4 py-3 font-medium">Replace</th>
                </tr>
              </thead>
              <tbody>
                <CompareRow
                  label="Cash outlay"
                  keep={rangeText(comparison.keep.cashLow, comparison.keep.cashHigh, vehicle.currency)}
                  rotate={rangeText(comparison.rotate.cashLow, comparison.rotate.cashHigh, vehicle.currency)}
                  replace={rangeText(comparison.replace.cashLow, comparison.replace.cashHigh, vehicle.currency)}
                />
                <CompareRow
                  label="Downtime days"
                  keep={rangeText(comparison.keep.downtimeDaysLow, comparison.keep.downtimeDaysHigh)}
                  rotate={rangeText(comparison.rotate.downtimeDaysLow, comparison.rotate.downtimeDaysHigh)}
                  replace={rangeText(comparison.replace.downtimeDaysLow, comparison.replace.downtimeDaysHigh)}
                />
                <CompareRow
                  label="Downtime cost"
                  keep={rangeText(comparison.keep.downtimeCostLow, comparison.keep.downtimeCostHigh, vehicle.currency)}
                  rotate={rangeText(
                    comparison.rotate.downtimeCostLow,
                    comparison.rotate.downtimeCostHigh,
                    vehicle.currency,
                  )}
                  replace={rangeText(
                    comparison.replace.downtimeCostLow,
                    comparison.replace.downtimeCostHigh,
                    vehicle.currency,
                  )}
                />
                <CompareRow
                  label="Economic cost"
                  keep={rangeText(comparison.keep.economicLow, comparison.keep.economicHigh, vehicle.currency)}
                  rotate={rangeText(
                    comparison.rotate.economicLow,
                    comparison.rotate.economicHigh,
                    vehicle.currency,
                  )}
                  replace={rangeText(
                    comparison.replace.economicLow,
                    comparison.replace.economicHigh,
                    vehicle.currency,
                  )}
                />
              </tbody>
            </table>
          </div>
          <div className="mt-4 grid gap-4 lg:grid-cols-3">
            {[comparison.keep, comparison.rotate, comparison.replace].map((option) => (
              <div key={option.option} className="rounded-[12px] border border-line bg-white p-4">
                <h3 className="font-display font-semibold capitalize">{option.option} calculation</h3>
                <ul className="mt-3 space-y-2 text-sm">
                  {option.lines.map((line) => (
                    <li key={line.label} className="flex justify-between gap-3">
                      <span className="text-slate">{line.label}</span>
                      <span className="text-right tabular">{line.value}</span>
                    </li>
                  ))}
                </ul>
                {option.incomplete.length > 0 ? (
                  <p className="mt-3 text-sm text-amber">Still needed: {option.incomplete.join(", ")}.</p>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      ) : null}

      <div>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-xl font-semibold">Priorities</h2>
            <p className="mt-2 max-w-2xl text-[15px] leading-7 text-slate">
              Ranking uses recorded spend, recorded downtime, or the keep repair estimate held for
              each vehicle. It is not a risk score.
            </p>
          </div>
          <SelectInput
            aria-label="Sort priorities"
            value={sort}
            onChange={(event) => setSort(event.target.value as PrioritySort)}
            className="max-w-xs"
          >
            <option value="spend">Recorded maintenance spend</option>
            <option value="downtime">Recorded downtime</option>
            <option value="projected">Projected repair cost</option>
          </SelectInput>
        </div>
        {ranked.length === 0 ? (
          <p className="mt-4 text-[15px] text-slate">
            No vehicles have the selected value recorded yet. Missing figures are left out of the ranking.
          </p>
        ) : (
          <ol className="mt-4 space-y-3">
            {ranked.map((row) => (
              <li key={row.vehicle.id} className="rounded-[12px] border border-line bg-white p-4">
                <Link href={`/planner/vehicles/${row.vehicle.id}`} className="font-medium text-forest">
                  {row.vehicle.identifier}
                </Link>
                <p className="mt-1 text-sm leading-6 text-slate">
                  {sort === "spend" && row.spend !== undefined
                    ? `Ranked by recorded maintenance spend of ${formatMoney(row.spend, row.spendCurrency)}.`
                    : sort === "downtime" && row.downtimeDays !== undefined
                      ? `Ranked by recorded downtime of ${row.downtimeDays} days.`
                      : row.projected !== undefined
                        ? `Ranked by projected repair cost of ${formatMoney(row.projected, row.vehicle.currency)}.`
                        : row.reason}
                </p>
              </li>
            ))}
          </ol>
        )}
      </div>
    </section>
  );
}

function AssumptionCard({
  title,
  children,
}: {
  title: string;
  tone: "recorded" | "assumption";
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-[12px] border border-line bg-white p-4">
      <h2 className="font-display text-lg font-semibold">{title}</h2>
      <p className="mt-1 text-xs uppercase tracking-[0.08em] text-slate">Planning figures</p>
      <div className="mt-4 space-y-3">{children}</div>
    </div>
  );
}

function RangeFields({
  legend,
  value,
  onChange,
}: {
  legend: string;
  value: RangeInput;
  onChange: (value: RangeInput) => void;
}) {
  return (
    <fieldset>
      <legend className="text-sm font-medium">{legend}</legend>
      <div className="mt-2 grid grid-cols-2 gap-2">
        <TextInput
          aria-label={`${legend} low`}
          placeholder="Low"
          inputMode="decimal"
          value={value.low ?? ""}
          onChange={(event) => onChange({ ...value, low: parseNonNegative(event.target.value) })}
        />
        <TextInput
          aria-label={`${legend} high`}
          placeholder="High"
          inputMode="decimal"
          value={value.high ?? ""}
          onChange={(event) => onChange({ ...value, high: parseNonNegative(event.target.value) })}
        />
      </div>
    </fieldset>
  );
}

function NumberField({
  label,
  value,
  onChange,
}: {
  label: string;
  value?: number;
  onChange: (value: number | undefined) => void;
}) {
  return (
    <Field label={label} htmlFor={label}>
      <TextInput
        id={label}
        inputMode="decimal"
        value={value ?? ""}
        onChange={(event) => onChange(parseNonNegative(event.target.value))}
      />
    </Field>
  );
}

function CompareRow({
  label,
  keep,
  rotate,
  replace,
}: {
  label: string;
  keep: string;
  rotate: string;
  replace: string;
}) {
  return (
    <tr className="border-b border-line last:border-0">
      <th className="px-4 py-3 font-medium">{label}</th>
      <td className="px-4 py-3 tabular">{keep}</td>
      <td className="px-4 py-3 tabular">{rotate}</td>
      <td className="px-4 py-3 tabular">{replace}</td>
    </tr>
  );
}

function rangeText(low?: number, high?: number, currency?: string) {
  if (low === undefined && high === undefined) return "Not recorded";
  const format = (value: number) => (currency ? formatMoney(value, currency) : String(value));
  if (low !== undefined && high !== undefined) return `${format(low)} – ${format(high)}`;
  return format((low ?? high) as number);
}
