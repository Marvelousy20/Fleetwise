"use client";

import { FormEvent, useState } from "react";
import { Button } from "@/components/ui/button";
import { Field, SelectInput, TextInput } from "@/components/ui/field";
import { CURRENCIES, ROUTE_INTENSITIES, type DistanceUnit, type RouteIntensity, type Vehicle } from "@/lib/domain/types";
import { hasErrors, parseNonNegative, validateVehicleInput, type FieldErrors } from "@/lib/domain/validation";

export type VehicleFormValue = Omit<Vehicle, "id" | "createdAt" | "updatedAt">;

export function VehicleForm({
  initial,
  defaultCurrency,
  defaultUnit,
  submitLabel,
  onSubmit,
  onCancel,
}: {
  initial?: Vehicle;
  defaultCurrency: string;
  defaultUnit: DistanceUnit;
  submitLabel: string;
  onSubmit: (value: VehicleFormValue) => void;
  onCancel: () => void;
}) {
  const [errors, setErrors] = useState<FieldErrors>({});

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const identifier = String(form.get("identifier") ?? "");
    const registration = String(form.get("registration") ?? "").trim();
    const makeModel = String(form.get("makeModel") ?? "");
    const year = String(form.get("year") ?? "");
    const odometer = String(form.get("odometer") ?? "");
    const odometerUnit = String(form.get("odometerUnit") ?? defaultUnit) as DistanceUnit;
    const currency = String(form.get("currency") ?? defaultCurrency);
    const routeIntensity = String(form.get("routeIntensity") ?? "") as RouteIntensity | "";
    const nextErrors = validateVehicleInput({ identifier, makeModel, year, odometer, currency });
    setErrors(nextErrors);
    if (hasErrors(nextErrors)) return;
    onSubmit({
      identifier: identifier.trim(),
      registration: registration || undefined,
      makeModel: makeModel.trim(),
      year: Number(year),
      odometer: parseNonNegative(odometer) ?? 0,
      odometerUnit,
      currency,
      routeIntensity: routeIntensity || undefined,
    });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Vehicle identifier" htmlFor="identifier" error={errors.identifier}>
          <TextInput id="identifier" name="identifier" defaultValue={initial?.identifier} />
        </Field>
        <Field label="Registration (optional)" htmlFor="registration">
          <TextInput id="registration" name="registration" defaultValue={initial?.registration} />
        </Field>
        <Field label="Make and model" htmlFor="makeModel" error={errors.makeModel}>
          <TextInput id="makeModel" name="makeModel" defaultValue={initial?.makeModel} />
        </Field>
        <Field label="Year" htmlFor="year" error={errors.year}>
          <TextInput id="year" name="year" inputMode="numeric" defaultValue={initial?.year} />
        </Field>
        <Field label="Odometer" htmlFor="odometer" error={errors.odometer}>
          <TextInput id="odometer" name="odometer" inputMode="decimal" defaultValue={initial?.odometer} />
        </Field>
        <Field label="Distance unit" htmlFor="odometerUnit">
          <SelectInput id="odometerUnit" name="odometerUnit" defaultValue={initial?.odometerUnit ?? defaultUnit}>
            <option value="km">Kilometres</option>
            <option value="mi">Miles</option>
          </SelectInput>
        </Field>
        <Field label="Currency" htmlFor="currency" error={errors.currency}>
          <SelectInput id="currency" name="currency" defaultValue={initial?.currency ?? defaultCurrency}>
            {CURRENCIES.map((currency) => (
              <option key={currency} value={currency}>
                {currency}
              </option>
            ))}
          </SelectInput>
        </Field>
        <Field label="Route intensity (optional)" htmlFor="routeIntensity">
          <SelectInput id="routeIntensity" name="routeIntensity" defaultValue={initial?.routeIntensity ?? ""}>
            <option value="">Not recorded</option>
            {ROUTE_INTENSITIES.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </SelectInput>
        </Field>
      </div>
      <div className="flex flex-col gap-3 sm:flex-row">
        <Button type="submit">{submitLabel}</Button>
        <Button type="button" variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </form>
  );
}
