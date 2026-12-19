import type { Metadata } from "next";
import Image from "next/image";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/marketing/page-shell";
import { brand } from "@/lib/brand";
import { formatMoney } from "@/lib/format";
import { monthlyPrice, pricing } from "@/lib/pricing";

export const metadata: Metadata = {
  title: { absolute: `${brand.name} · ${brand.headline}` },
  description: brand.supporting,
};

const outcomes = [
  {
    title: "Repair cost",
    body: "See what each vehicle has already cost to keep on the road, using the invoices and workshop records you enter.",
    icon: CostIcon,
  },
  {
    title: "Downtime",
    body: "Record days out of service and compare how downtime changes the economics of keeping or replacing a vehicle.",
    icon: DowntimeIcon,
  },
  {
    title: "Replacement",
    body: "Put keep, rotate and replace on the same horizon so the next decision is based on the full operating cost.",
    icon: ReplaceIcon,
  },
];

const steps = [
  { n: "01", title: "Bring records together", body: "Add vehicles, then enter repairs by hand or import a mapped CSV." },
  { n: "02", title: "Understand vehicle history", body: "Review spending, repeat categories, downtime and gaps in the record." },
  { n: "03", title: "Compare options", body: "Enter your own keep, rotate and replace assumptions for the same period." },
  { n: "04", title: "Decide what to do next", body: "Use the comparison and the underlying records to plan the next action." },
];

export default function HomePage() {
  const example = monthlyPrice(12);

  return (
    <>
      <section className="pt-8 pb-10 md:pt-12 md:pb-14">
        <Container className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <h1 className="font-display text-[2.15rem] font-semibold leading-[1.12] tracking-[-0.035em] text-asphalt sm:text-[2.7rem]">
              {brand.headline}
            </h1>
            <p className="mt-4 max-w-xl text-base leading-7 text-slate md:text-lg">{brand.supporting}</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/planner">{brand.primaryCta}</ButtonLink>
              <ButtonLink href="/how-it-works" variant="secondary">
                {brand.secondaryCta}
              </ButtonLink>
            </div>
          </div>
          <div className="lg:col-span-7">
            <figure className="overflow-hidden rounded-[12px] border border-line bg-white">
              <Image
                src="/images/hero-depot-van.jpg"
                alt="Unbranded commercial delivery van parked in a clean depot"
                width={1200}
                height={900}
                className="h-[240px] w-full object-cover sm:h-[340px] lg:h-[400px]"
                priority
              />
              <figcaption className="grid gap-px bg-line sm:grid-cols-3">
                <DecisionCell title="Keep" body="Continue with recorded repairs and expected downtime." />
                <DecisionCell title="Rotate" body="Move the vehicle to a different duty if the evidence supports it." />
                <DecisionCell title="Replace" body="Compare purchase, resale and remaining operating cost." />
              </figcaption>
            </figure>
          </div>
        </Container>
      </section>

      <section className="border-y border-line bg-white">
        <Container className="grid md:grid-cols-3">
          {outcomes.map((item, index) => (
            <div
              key={item.title}
              className={`py-8 md:px-8 md:py-10 ${index > 0 ? "border-t border-line md:border-t-0 md:border-l" : ""}`}
            >
              <item.icon />
              <h2 className="mt-4 font-display text-xl font-semibold tracking-[-0.02em]">{item.title}</h2>
              <p className="mt-2 text-[15px] leading-7 text-slate">{item.body}</p>
            </div>
          ))}
        </Container>
      </section>

      <section className="py-12 md:py-16">
        <Container className="grid items-center gap-8 lg:grid-cols-12">
          <div className="overflow-hidden rounded-[12px] border border-line lg:col-span-6">
            <Image
              src="/images/workshop-inspection.jpg"
              alt="Technician inspecting the engine bay of a commercial van"
              width={1200}
              height={900}
              className="h-[260px] w-full object-cover md:h-[340px]"
            />
          </div>
          <div className="lg:col-span-6">
            <h2 className="font-display text-[1.75rem] font-semibold tracking-[-0.03em] md:text-[2rem]">
              Understand recurring repairs
            </h2>
            <p className="mt-4 text-base leading-7 text-slate">
              A single invoice rarely explains whether another repair is economical. Fleetwise keeps each
              vehicle’s maintenance history together so repeat categories, recorded downtime and missing
              details stay visible before the next decision.
            </p>
            <ul className="mt-5 space-y-3 text-[15px] leading-7 text-asphalt">
              <li>Plan maintenance spending from the costs you have actually recorded.</li>
              <li>See which vehicles keep returning for the same type of work.</li>
              <li>Treat missing downtime or odometer readings as not recorded, not as zero.</li>
            </ul>
          </div>
        </Container>
      </section>

      <section className="border-y border-line bg-white py-12 md:py-16">
        <Container>
          <h2 className="font-display text-[1.75rem] font-semibold tracking-[-0.03em] md:text-[2rem]">
            From records to a decision
          </h2>
          <ol className="relative mt-8 grid gap-6 md:grid-cols-4">
            <span
              aria-hidden="true"
              className="absolute top-5 right-6 left-6 hidden h-px bg-line md:block"
            />
            {steps.map((step) => (
              <li key={step.n} className="relative">
                <span className="relative z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-forest bg-white font-display text-sm font-semibold text-forest">
                  {step.n}
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 text-[15px] leading-7 text-slate">{step.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="forest-band grain py-12 md:py-16">
        <Container>
          <h2 className="max-w-2xl font-display text-[1.75rem] font-semibold tracking-[-0.03em] text-white md:text-[2rem]">
            Compare keep, rotate and replace on the same horizon
          </h2>
          <p className="mt-3 max-w-2xl text-[15px] leading-7 text-[#d5ddd6]">
            The planner separates cash outlay, downtime and resale. A manual comparison uses the figures
            you enter. It is not an automated forecast.
          </p>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <CompareCard
              title="Keep"
              body="Use expected repair ranges, downtime days and a downtime cost per day for the period you choose."
            />
            <CompareCard
              title="Rotate"
              body="Enter remaining repair cost and route reassignment only where you have evidence. Rotation is not assumed to save money."
            />
            <CompareCard
              title="Replace"
              body="Set purchase price, financing, resale proceeds and any replacement downtime, then review the cash and economic totals."
            />
          </div>
        </Container>
      </section>

      <section className="py-12 md:py-16">
        <Container>
          <h2 className="font-display text-[1.75rem] font-semibold tracking-[-0.03em] md:text-[2rem]">
            Built for working fleets
          </h2>
          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            <FleetType
              image="/images/hero-depot-van.jpg"
              alt="Delivery van in a depot"
              title="Delivery"
              body="Parcel and last-mile fleets that need a clear view of repair spend before another van is kept in daily use."
            />
            <FleetType
              image="/images/logistics-bay.jpg"
              alt="Box van at a warehouse loading bay"
              title="Logistics"
              body="Depot and linehaul operators comparing downtime, workshop cost and replacement timing across mixed vehicles."
            />
            <FleetType
              image="/images/field-service-van.jpg"
              alt="Field-service van parked on a street"
              title="Field service"
              body="Service fleets that lose productive days when a vehicle is off the road and need the cost of that downtime in the decision."
            />
          </div>
        </Container>
      </section>

      <section className="border-y border-line bg-white py-12 md:py-16">
        <Container className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2 className="font-display text-[1.75rem] font-semibold tracking-[-0.03em] md:text-[2rem]">
              Simple per-vehicle pricing
            </h2>
            <p className="mt-3 max-w-xl text-base leading-7 text-slate">
              {formatMoney(pricing.perVehicleMonthly, pricing.currency)} per vehicle each month, with a{" "}
              {formatMoney(pricing.minimumMonthly, pricing.currency)} monthly minimum. Enterprise fleets
              receive a custom quote.
            </p>
            <p className="mt-3 text-sm text-slate">
              Example: 12 vehicles is {formatMoney(example.total, pricing.currency)} per month.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end">
            <ButtonLink href="/pricing">View pricing</ButtonLink>
            <ButtonLink href="/planner" variant="secondary">
              {brand.primaryCta}
            </ButtonLink>
          </div>
        </Container>
      </section>

      <section className="py-12 md:py-16">
        <Container className="rounded-[12px] border border-line bg-white px-6 py-10 md:px-10">
          <h2 className="font-display text-[1.75rem] font-semibold tracking-[-0.03em]">
            Start with the vehicles you already operate
          </h2>
          <p className="mt-3 max-w-2xl text-base leading-7 text-slate">
            Add a vehicle, record the repairs you know, and compare keep, rotate and replace using your
            own figures. Records stay in this browser session until you export or reset them.
          </p>
          <div className="mt-6">
            <ButtonLink href="/planner">{brand.primaryCta}</ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}

function DecisionCell({ title, body }: { title: string; body: string }) {
  return (
    <div className="bg-white px-4 py-4">
      <p className="font-display text-sm font-semibold text-forest">{title}</p>
      <p className="mt-1 text-sm leading-6 text-slate">{body}</p>
    </div>
  );
}

function CompareCard({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-[10px] border border-white/15 bg-white/5 p-5">
      <h3 className="font-display text-lg font-semibold text-lime">{title}</h3>
      <p className="mt-2 text-[15px] leading-7 text-[#d5ddd6]">{body}</p>
    </div>
  );
}

function FleetType({
  image,
  alt,
  title,
  body,
}: {
  image: string;
  alt: string;
  title: string;
  body: string;
}) {
  return (
    <article className="overflow-hidden rounded-[12px] border border-line bg-white">
      <Image src={image} alt={alt} width={800} height={520} className="h-44 w-full object-cover" />
      <div className="p-5">
        <h3 className="font-display text-lg font-semibold">{title}</h3>
        <p className="mt-2 text-[15px] leading-7 text-slate">{body}</p>
      </div>
    </article>
  );
}

function CostIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <path d="M6 20.5h16M8 16.5l4-5 3.5 3 4.5-7" stroke="#243D32" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

function DowntimeIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <circle cx="14" cy="14" r="8" stroke="#243D32" strokeWidth="1.7" />
      <path d="M14 10v4.2l2.6 1.6" stroke="#243D32" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

function ReplaceIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <path d="M8 10h9l3 3v7H8V10Z" stroke="#243D32" strokeWidth="1.7" />
      <path d="M11 20.5h.01M17 20.5h.01" stroke="#243D32" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}
