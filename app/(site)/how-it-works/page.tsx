import type { Metadata } from "next";
import Image from "next/image";
import { ButtonLink } from "@/components/ui/button";
import { Container, PageIntro } from "@/components/marketing/page-shell";

export const metadata: Metadata = {
  title: "How it works",
  description:
    "Bring maintenance records together, understand each vehicle’s history and compare keep, rotate and replace.",
};

const steps = [
  {
    title: "Bring records together",
    body: "Add each vehicle with its identifier, make and model, year, odometer and currency. Enter repairs manually or import a CSV after you map the columns and review duplicates.",
  },
  {
    title: "Understand vehicle history",
    body: "Open a vehicle to see recorded spending, repeat repair categories, observed downtime and which details are still missing. Charts use only the records you have entered.",
  },
  {
    title: "Compare options",
    body: "Choose a horizon, then enter low and high repair estimates, downtime ranges, downtime cost, replacement price, resale proceeds and any financing or reassignment costs.",
  },
  {
    title: "Decide what to do next",
    body: "Review cash outlay separately from economic cost. Rank vehicles by recorded spend, downtime or a projected cost you entered. Maintenance and roadworthiness decisions stay with qualified professionals.",
  },
];

export default function HowItWorksPage() {
  return (
    <>
      <PageIntro title="How Fleetwise works">
        Fleetwise turns workshop invoices, odometer readings, breakdown notes and downtime records into a
        vehicle-level history and a comparison of keeping, rotating or replacing that vehicle.
      </PageIntro>

      <Container className="pb-12 md:pb-16">
        <div className="overflow-hidden rounded-[12px] border border-line">
          <Image
            src="/images/logistics-bay.jpg"
            alt="Commercial box van at a warehouse loading bay"
            width={1400}
            height={780}
            className="h-[220px] w-full object-cover md:h-[320px]"
          />
        </div>
      </Container>

      <section className="border-y border-line bg-white py-12 md:py-16">
        <Container className="space-y-10">
          {steps.map((step, index) => (
            <article key={step.title} className="grid gap-4 md:grid-cols-12 md:gap-8">
              <p className="font-display text-sm font-semibold text-forest md:col-span-2">
                Step {index + 1}
              </p>
              <div className="md:col-span-10">
                <h2 className="font-display text-2xl font-semibold tracking-[-0.02em]">{step.title}</h2>
                <p className="mt-3 max-w-3xl text-base leading-7 text-slate">{step.body}</p>
              </div>
            </article>
          ))}
        </Container>
      </section>

      <section className="py-12 md:py-16">
        <Container className="grid gap-8 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-2xl font-semibold tracking-[-0.02em]">What the planner uses</h2>
            <p className="mt-3 text-base leading-7 text-slate">
              Recorded figures come from the vehicles and repairs you enter. Assumptions are the ranges
              and prices you type into a comparison. Calculated estimates are the cash, downtime and
              economic totals derived from those assumptions. These three kinds of information stay
              labelled separately.
            </p>
          </div>
          <div>
            <h2 className="font-display text-2xl font-semibold tracking-[-0.02em]">What it does not do</h2>
            <p className="mt-3 text-base leading-7 text-slate">
              Fleetwise is not GPS tracking, dispatch, driver monitoring, workshop booking or a general
              fleet ERP. It does not certify that a vehicle is safe to use, and it does not guarantee
              future repair costs or savings.
            </p>
          </div>
        </Container>
        <Container className="mt-10">
          <ButtonLink href="/planner">Explore the planner</ButtonLink>
        </Container>
      </section>
    </>
  );
}
