"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useFleet } from "@/components/planner/fleet-provider";
import { VehicleForm } from "@/components/planner/vehicle-form";
import { Button } from "@/components/ui/button";
import { EmptyState, SelectInput, TextInput } from "@/components/ui/field";
import { observedDowntime, recordsForVehicle, totalsByCurrency } from "@/lib/domain/calculations";
import type { Vehicle } from "@/lib/domain/types";
import { formatDistance, formatMoney } from "@/lib/format";

export default function FleetPage() {
  const { state, addVehicle, updateVehicle, removeVehicle } = useFleet();
  const [query, setQuery] = useState("");
  const [currency, setCurrency] = useState("all");
  const [mode, setMode] = useState<"list" | "add" | "edit">("list");
  const [editing, setEditing] = useState<Vehicle | null>(null);
  const [removing, setRemoving] = useState<Vehicle | null>(null);

  const currencies = [...new Set(state.vehicles.map((vehicle) => vehicle.currency))];
  const vehicles = useMemo(() => {
    return state.vehicles.filter((vehicle) => {
      const haystack = `${vehicle.identifier} ${vehicle.registration ?? ""} ${vehicle.makeModel}`.toLowerCase();
      const matchesQuery = haystack.includes(query.trim().toLowerCase());
      const matchesCurrency = currency === "all" || vehicle.currency === currency;
      return matchesQuery && matchesCurrency;
    });
  }, [currency, query, state.vehicles]);

  if (mode !== "list") {
    return (
      <section className="max-w-3xl">
        <h1 className="font-display text-2xl font-semibold">{mode === "add" ? "Add vehicle" : "Edit vehicle"}</h1>
        <p className="mt-2 text-[15px] leading-7 text-slate">
          Use an identifier your team already recognises. Registration is optional.
        </p>
        <div className="mt-6 rounded-[12px] border border-line bg-white p-5">
          <VehicleForm
            initial={editing ?? undefined}
            defaultCurrency={state.settings.defaultCurrency}
            defaultUnit={state.settings.defaultUnit}
            submitLabel={mode === "add" ? "Save vehicle" : "Update vehicle"}
            onCancel={() => {
              setMode("list");
              setEditing(null);
            }}
            onSubmit={(value) => {
              if (mode === "add") addVehicle(value);
              else if (editing) updateVehicle(editing.id, value);
              setMode("list");
              setEditing(null);
            }}
          />
        </div>
      </section>
    );
  }

  return (
    <section>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-semibold">Fleet</h1>
          <p className="mt-2 text-[15px] leading-7 text-slate">
            {state.vehicles.length === 0
              ? "Add the vehicles you operate. Cost and downtime appear once maintenance history is available."
              : `${state.vehicles.length} vehicle${state.vehicles.length === 1 ? "" : "s"} in this fleet.`}
          </p>
        </div>
        <Button onClick={() => setMode("add")}>Add vehicle</Button>
      </div>

      {state.vehicles.length === 0 ? (
        <div className="mt-8">
          <EmptyState
            title="No vehicles yet"
            body="Add a vehicle to start its maintenance history. You can then upload workshop records and compare repair, rotate and replace."
            action={<Button onClick={() => setMode("add")}>Add vehicle</Button>}
          />
        </div>
      ) : (
        <>
          <div className="mt-6 grid gap-3 md:grid-cols-3">
            <TextInput
              aria-label="Search vehicles"
              placeholder="Search identifier, registration or model"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
            <SelectInput
              aria-label="Filter by currency"
              value={currency}
              onChange={(event) => setCurrency(event.target.value)}
            >
              <option value="all">All currencies</option>
              {currencies.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </SelectInput>
          </div>

          <div className="mt-6 hidden overflow-x-auto rounded-[12px] border border-line bg-white md:block">
            <table className="min-w-full text-left text-sm">
              <thead className="sticky top-0 bg-white text-slate">
                <tr className="border-b border-line">
                  <th className="px-4 py-3 font-medium">Vehicle</th>
                  <th className="px-4 py-3 font-medium">Odometer</th>
                  <th className="px-4 py-3 font-medium">Recorded spend</th>
                  <th className="px-4 py-3 font-medium">Downtime</th>
                  <th className="px-4 py-3 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {vehicles.map((vehicle) => (
                  <VehicleRow
                    key={vehicle.id}
                    vehicle={vehicle}
                    records={state.records}
                    onEdit={() => {
                      setEditing(vehicle);
                      setMode("edit");
                    }}
                    onRemove={() => setRemoving(vehicle)}
                  />
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 space-y-3 md:hidden">
            {vehicles.map((vehicle) => {
              const records = recordsForVehicle(state.records, vehicle.id);
              const totals = totalsByCurrency(records);
              const downtime = observedDowntime(records);
              return (
                <article key={vehicle.id} className="rounded-[12px] border border-line bg-white p-4">
                  <Link href={`/planner/vehicles/${vehicle.id}`} className="font-display font-semibold">
                    {vehicle.identifier}
                  </Link>
                  <p className="mt-1 text-sm text-slate">
                    {vehicle.makeModel} · {vehicle.year}
                  </p>
                  <p className="mt-3 text-sm tabular">
                    {formatDistance(vehicle.odometer, vehicle.odometerUnit)}
                  </p>
                  <p className="mt-1 text-sm tabular">
                    {totals.length === 0
                      ? "Spend not recorded"
                      : totals.map((total) => formatMoney(total.amount, total.currency)).join(" · ")}
                  </p>
                  <p className="mt-1 text-sm">
                    {downtime.days === undefined ? "Downtime not recorded" : `${downtime.days} days downtime`}
                  </p>
                  <div className="mt-4 flex gap-2">
                    <Button
                      variant="secondary"
                      onClick={() => {
                        setEditing(vehicle);
                        setMode("edit");
                      }}
                    >
                      Edit
                    </Button>
                    <Button variant="secondary" onClick={() => setRemoving(vehicle)}>
                      Remove
                    </Button>
                  </div>
                </article>
              );
            })}
          </div>
        </>
      )}

      {removing ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-asphalt/40 p-4">
          <div role="dialog" aria-modal="true" aria-labelledby="remove-title" className="w-full max-w-md rounded-[12px] bg-white p-6">
            <h2 id="remove-title" className="font-display text-xl font-semibold">
              Remove {removing.identifier}?
            </h2>
            <p className="mt-3 text-[15px] leading-7 text-slate">
              This also removes the maintenance records and comparison saved for this vehicle in the current session.
            </p>
            <div className="mt-6 flex gap-3">
              <Button
                variant="danger"
                onClick={() => {
                  removeVehicle(removing.id);
                  setRemoving(null);
                }}
              >
                Remove vehicle
              </Button>
              <Button variant="secondary" onClick={() => setRemoving(null)}>
                Cancel
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}

function VehicleRow({
  vehicle,
  records,
  onEdit,
  onRemove,
}: {
  vehicle: Vehicle;
  records: ReturnType<typeof useFleet>["state"]["records"];
  onEdit: () => void;
  onRemove: () => void;
}) {
  const vehicleRecords = recordsForVehicle(records, vehicle.id);
  const totals = totalsByCurrency(vehicleRecords);
  const downtime = observedDowntime(vehicleRecords);
  return (
    <tr className="border-b border-line last:border-0">
      <td className="px-4 py-3">
        <Link href={`/planner/vehicles/${vehicle.id}`} className="font-medium text-forest hover:underline">
          {vehicle.identifier}
        </Link>
        <p className="text-slate">
          {vehicle.makeModel} · {vehicle.year}
          {vehicle.registration ? ` · ${vehicle.registration}` : ""}
        </p>
      </td>
      <td className="px-4 py-3 tabular">{formatDistance(vehicle.odometer, vehicle.odometerUnit)}</td>
      <td className="px-4 py-3 tabular">
        {totals.length === 0
          ? "Not recorded"
          : totals.map((total) => formatMoney(total.amount, total.currency)).join(" · ")}
      </td>
      <td className="px-4 py-3 tabular">
        {downtime.days === undefined ? "Not recorded" : `${downtime.days} days`}
      </td>
      <td className="px-4 py-3">
        <div className="flex gap-2">
          <Button variant="secondary" onClick={onEdit}>
            Edit
          </Button>
          <Button variant="secondary" onClick={onRemove}>
            Remove
          </Button>
        </div>
      </td>
    </tr>
  );
}
