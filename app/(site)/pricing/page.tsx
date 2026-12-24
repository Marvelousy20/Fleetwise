import type { Metadata } from "next";
import { PricingCalculator } from "@/components/marketing/pricing-calculator";
import { Container, PageIntro } from "@/components/marketing/page-shell";
import { ButtonLink } from "@/components/ui/button";
import { formatMoney } from "@/lib/format";
import { pricing } from "@/lib/pricing";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Per-vehicle monthly pricing for afozfleet.com, with a fleet-size calculator and enterprise quotes.",
};

const included = [
  "Upload of workshop invoices, maintenance records, mileage readings and breakdown logs",
  "AI intended to read that history, identify recurring repairs and build a cost and downtime record for each vehicle",
  "Forecasts of expected maintenance spend and downtime, presented with uncertainty",
  "Repair, rotate and replace comparison based on financial and operational impact",
  "Priority views for vehicles becoming more expensive to keep in service",
  "Export of the fleet records held for the current planning session",
];

export default function PricingPage() {
  return (
    <>
      <PageIntro title="Pricing">
        afozfleet.com is priced per vehicle. The monthly amount is{" "}
        {formatMoney(pricing.perVehicleMonthly, pricing.currency)} per vehicle, with a minimum of{" "}
        {formatMoney(pricing.minimumMonthly, pricing.currency)}.
      </PageIntro>

      <Container className="grid gap-8 pb-12 lg:grid-cols-12 md:pb-16">
        <div className="rounded-[12px] border border-line bg-white p-6 md:p-8 lg:col-span-7">
          <p className="font-display text-sm font-semibold text-forest">Per vehicle</p>
          <p className="mt-3 font-display text-4xl font-semibold tracking-[-0.03em] tabular">
            {formatMoney(pricing.perVehicleMonthly, pricing.currency)}
            <span className="ml-2 text-lg font-medium text-slate">per vehicle / month</span>
          </p>
          <p className="mt-3 text-[15px] leading-7 text-slate">
            Minimum {formatMoney(pricing.minimumMonthly, pricing.currency)} per month. Prices are shown in{" "}
            {pricing.currency}. Enquire with your fleet size to discuss commercial terms.
          </p>
          <ul className="mt-6 space-y-3">
            {included.map((item) => (
              <li key={item} className="flex gap-3 text-[15px] leading-7 text-asphalt">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-forest" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-5">
          <PricingCalculator />
        </div>
      </Container>

      <section className="border-y border-line bg-white py-12 md:py-16">
        <Container className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8">
            <h2 className="font-display text-2xl font-semibold tracking-[-0.02em]">Enterprise fleets</h2>
            <p className="mt-3 max-w-2xl text-base leading-7 text-slate">
              Larger or multi-currency operations can request a custom quote. Include fleet size, operating
              countries and the records you expect to use so the commercial terms can be discussed against
              your requirements.
            </p>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <ButtonLink href="/contact">Enquire about enterprise pricing</ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
