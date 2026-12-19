"use client";

import { useMemo, useState } from "react";
import { ButtonLink } from "@/components/ui/button";
import { formatMoney } from "@/lib/format";
import { monthlyPrice, pricing } from "@/lib/pricing";

export function PricingCalculator() {
  const [vehicles, setVehicles] = useState(10);
  const result = useMemo(() => monthlyPrice(vehicles), [vehicles]);

  return (
    <div className="rounded-[12px] border border-line bg-white p-6 md:p-8">
      <h2 className="font-display text-xl font-semibold">Fleet-size calculator</h2>
      <label htmlFor="fleet-size" className="mt-5 block text-sm font-medium text-asphalt">
        Number of vehicles
      </label>
      <input
        id="fleet-size"
        type="number"
        min={0}
        step={1}
        inputMode="numeric"
        value={vehicles}
        onChange={(event) => setVehicles(Number(event.target.value))}
        className="mt-2 min-h-11 w-full rounded-[10px] border border-line bg-mineral px-3 text-base tabular"
      />
      <p className="mt-5 text-sm text-slate">Monthly total</p>
      <p className="mt-1 font-display text-3xl font-semibold tabular">
        {formatMoney(result.total, pricing.currency)}
      </p>
      <p className="mt-3 text-sm leading-6 text-slate">
        {result.vehicles === 0
          ? "Enter a fleet size to see the monthly total."
          : result.minimumApplied
            ? `The ${formatMoney(pricing.minimumMonthly, pricing.currency)} minimum applies below ${result.billedVehicles} vehicles.`
            : `${result.vehicles} × ${formatMoney(pricing.perVehicleMonthly, pricing.currency)}.`}
      </p>
      <div className="mt-6">
        <ButtonLink href="/contact" className="w-full">
          Enquire about this fleet size
        </ButtonLink>
      </div>
    </div>
  );
}
