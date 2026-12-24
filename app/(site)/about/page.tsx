import type { Metadata } from "next";
import Image from "next/image";
import { ButtonLink } from "@/components/ui/button";
import { Container, PageIntro } from "@/components/marketing/page-shell";

export const metadata: Metadata = {
  title: "About",
  description:
    "afozfleet.com helps commercial fleet operators base vehicle decisions on the full cost of operating a vehicle.",
};

export default function AboutPage() {
  return (
    <>
      <PageIntro title="About afozfleet.com">
        afozfleet.com is built around a simple idea: fleet decisions should be based on the full cost of
        operating a vehicle, not just its next repair bill. We help commercial fleet operators understand
        maintenance history, compare operating costs and plan vehicle replacement with greater clarity.
        Our focus is practical, evidence-led decisions that keep businesses moving.
      </PageIntro>

      <Container className="pb-12 md:pb-16">
        <div className="overflow-hidden rounded-[12px] border border-line">
          <Image
            src="/images/fleet-yard.jpg"
            alt="Unbranded commercial vans parked in a fleet yard"
            width={1400}
            height={780}
            className="h-[220px] w-full object-cover md:h-[360px]"
          />
        </div>
      </Container>

      <section className="border-y border-line bg-white py-12 md:py-16">
        <Container className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="font-display text-2xl font-semibold tracking-[-0.02em]">Our approach</h2>
          </div>
          <div className="space-y-5 text-base leading-7 text-slate lg:col-span-7">
            <p>
              A workshop invoice shows what a repair cost. It does not show whether the same vehicle will
              keep returning, how many days it has already spent out of service, or how replacement would
              compare over the same period.
            </p>
            <p>
              afozfleet.com is designed to keep those questions attached to the vehicle. Operators upload
              the records they already have. AI is intended to read that history, surface recurring
              repairs and forecast cost and downtime with uncertainty, so a planning figure is never
              presented as a guaranteed outcome. The next step is a comparison of repair, rotate or
              replace.
            </p>
            <p>
              The product is for commercial delivery, logistics and field-service fleets worldwide.
              Vehicles are not treated as interchangeable just because they share a depot. Currency,
              mileage and operating pattern stay with the vehicle they belong to.
            </p>
          </div>
        </Container>
      </section>

      <section className="py-12 md:py-16">
        <Container>
          <h2 className="font-display text-2xl font-semibold tracking-[-0.02em]">
            Plan the next vehicle decision with the records you already have
          </h2>
          <p className="mt-3 max-w-2xl text-base leading-7 text-slate">
            Start in the planner with the vehicles and workshop records your operation already has.
          </p>
          <div className="mt-6">
            <ButtonLink href="/planner">Explore the planner</ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
