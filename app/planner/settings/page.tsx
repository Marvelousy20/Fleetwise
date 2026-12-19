"use client";

import { FormEvent, useState } from "react";
import { useFleet } from "@/components/planner/fleet-provider";
import { Button } from "@/components/ui/button";
import { Field, SelectInput, TextInput } from "@/components/ui/field";
import { CURRENCIES, type DistanceUnit } from "@/lib/domain/types";
import { exportFleetCsv, exportFleetJson } from "@/lib/domain/export";
import { downloadText } from "@/lib/download";
import { parseNonNegative } from "@/lib/domain/validation";

export default function SettingsPage() {
  const { state, updateSettings, reset } = useFleet();
  const [confirmReset, setConfirmReset] = useState(false);
  const [fromCurrency, setFromCurrency] = useState("EUR");
  const [toCurrency, setToCurrency] = useState(state.settings.defaultCurrency);
  const [rate, setRate] = useState("");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    updateSettings({
      ...state.settings,
      defaultCurrency: String(form.get("defaultCurrency") ?? state.settings.defaultCurrency),
      defaultUnit: String(form.get("defaultUnit") ?? state.settings.defaultUnit) as DistanceUnit,
    });
  }

  return (
    <section className="max-w-3xl space-y-8">
      <div>
        <h1 className="font-display text-2xl font-semibold">Settings</h1>
        <p className="mt-2 text-[15px] leading-7 text-slate">
          Planner records are stored in this browser session only. They are not synchronised across
          devices and they are not sent to Fleetwise servers.
        </p>
      </div>

      <form
        key={`${state.settings.defaultCurrency}-${state.settings.defaultUnit}`}
        onSubmit={onSubmit}
        className="rounded-[12px] border border-line bg-white p-5"
      >
        <h2 className="font-display text-lg font-semibold">Defaults</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <Field label="Currency" htmlFor="defaultCurrency">
            <SelectInput
              id="defaultCurrency"
              name="defaultCurrency"
              defaultValue={state.settings.defaultCurrency}
            >
              {CURRENCIES.map((currency) => (
                <option key={currency} value={currency}>
                  {currency}
                </option>
              ))}
            </SelectInput>
          </Field>
          <Field label="Distance unit" htmlFor="defaultUnit">
            <SelectInput id="defaultUnit" name="defaultUnit" defaultValue={state.settings.defaultUnit}>
              <option value="km">Kilometres</option>
              <option value="mi">Miles</option>
            </SelectInput>
          </Field>
        </div>
        <div className="mt-4">
          <Button type="submit">Save defaults</Button>
        </div>
      </form>

      <div className="rounded-[12px] border border-line bg-white p-5">
        <h2 className="font-display text-lg font-semibold">Currency conversion</h2>
        <p className="mt-2 text-[15px] leading-7 text-slate">
          Totals stay in their original currencies unless you enter a conversion rate. Fleetwise does
          not fetch market rates.
        </p>
        <div className="mt-4 grid gap-3 md:grid-cols-3">
          <SelectInput value={fromCurrency} onChange={(event) => setFromCurrency(event.target.value)}>
            {CURRENCIES.map((currency) => (
              <option key={currency} value={currency}>
                {currency}
              </option>
            ))}
          </SelectInput>
          <SelectInput value={toCurrency} onChange={(event) => setToCurrency(event.target.value)}>
            {CURRENCIES.map((currency) => (
              <option key={currency} value={currency}>
                {currency}
              </option>
            ))}
          </SelectInput>
          <TextInput
            aria-label="Conversion rate"
            placeholder="Rate"
            inputMode="decimal"
            value={rate}
            onChange={(event) => setRate(event.target.value)}
          />
        </div>
        <div className="mt-4">
          <Button
            variant="secondary"
            onClick={() => {
              const parsed = parseNonNegative(rate);
              if (!parsed || fromCurrency === toCurrency) return;
              updateSettings({
                ...state.settings,
                conversionRates: {
                  ...state.settings.conversionRates,
                  [`${fromCurrency}_${toCurrency}`]: parsed,
                },
              });
              setRate("");
            }}
          >
            Save rate
          </Button>
        </div>
        {Object.keys(state.settings.conversionRates).length > 0 ? (
          <ul className="mt-4 space-y-1 text-sm text-slate">
            {Object.entries(state.settings.conversionRates).map(([key, value]) => (
              <li key={key}>
                {key.replace("_", " to ")}: {value}
              </li>
            ))}
          </ul>
        ) : null}
      </div>

      <div className="rounded-[12px] border border-line bg-white p-5">
        <h2 className="font-display text-lg font-semibold">Export</h2>
        <p className="mt-2 text-[15px] leading-7 text-slate">
          Download the vehicles and records held in this session. Spreadsheet formulas in exported
          text are neutralised.
        </p>
        <div className="mt-4 flex flex-col gap-3 sm:flex-row">
          <Button
            variant="secondary"
            onClick={() => downloadText("fleetwise-records.csv", exportFleetCsv(state), "text/csv")}
          >
            Export CSV
          </Button>
          <Button
            variant="secondary"
            onClick={() =>
              downloadText("fleetwise-session.json", exportFleetJson(state), "application/json")
            }
          >
            Export JSON
          </Button>
        </div>
      </div>

      <div className="rounded-[12px] border border-line bg-white p-5">
        <h2 className="font-display text-lg font-semibold">Reset session data</h2>
        <p className="mt-2 text-[15px] leading-7 text-slate">
          Reset removes vehicles, records, comparisons and settings from this browser session.
        </p>
        {confirmReset ? (
          <div className="mt-4 flex gap-3">
            <Button
              variant="danger"
              onClick={() => {
                reset();
                setConfirmReset(false);
              }}
            >
              Confirm reset
            </Button>
            <Button variant="secondary" onClick={() => setConfirmReset(false)}>
              Cancel
            </Button>
          </div>
        ) : (
          <div className="mt-4">
            <Button variant="secondary" onClick={() => setConfirmReset(true)}>
              Reset local data
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
