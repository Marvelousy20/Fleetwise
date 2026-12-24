import type { Metadata } from "next";
import Image from "next/image";
import { ButtonLink } from "@/components/ui/button";
import { Container, PageIntro } from "@/components/marketing/page-shell";
import { WorkflowSteps } from "@/components/marketing/workflow";

export const metadata: Metadata = {
  title: "How it works",
  description:
    "Upload fleet records, let AI understand each vehicle, forecast costs and downtime, then decide whether to repair, rotate or replace.",
};

export default function HowItWorksPage() {
  return (
    <>
      <PageIntro title="How afozfleet.com works">
        afozfleet.com is built to turn workshop invoices, mileage readings and breakdown logs into a
        vehicle-level view of cost, downtime and the decision to repair, rotate or replace.
      </PageIntro>

      <section className="pb-10 md:pb-12">
        <Container>
          <WorkflowSteps
            heading="Four steps from records to a decision"
            intro="The workflow is designed to start with the records your fleet already produces, then use AI to understand history, forecast pressure on each vehicle and compare the next action."
          />
        </Container>
      </section>

      <section className="border-y border-line bg-white py-10 md:py-12">
        <Container className="grid items-center gap-8 lg:grid-cols-12">
          <div className="overflow-hidden rounded-[12px] border border-line lg:col-span-6">
            <Image
              src="/images/logistics-bay.jpg"
              alt="Commercial box van at a warehouse loading bay"
              width={1200}
              height={780}
              className="h-[200px] w-full object-cover md:h-[260px]"
            />
          </div>
          <div className="lg:col-span-6">
            <h2 className="font-display text-2xl font-semibold tracking-[-0.02em]">
              Built around the full cost of keeping a vehicle
            </h2>
            <p className="mt-3 text-[15px] leading-7 text-slate">
              A repair bill is only one part of the decision. afozfleet.com is designed to connect recurring
              work, days out of service and replacement cost so operators can see which vehicles are
              becoming harder to justify.
            </p>
            <ul className="mt-4 space-y-2 text-[15px] leading-7 text-asphalt">
              <li>Workshop history stays attached to the vehicle that incurred it.</li>
              <li>Downtime is treated as an operating cost, not a side note.</li>
              <li>Keep, rotate and replace are compared on the same planning horizon.</li>
            </ul>
          </div>
        </Container>
      </section>

      <section className="py-10 md:py-12">
        <Container className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-[12px] border border-line bg-white p-5 md:p-6">
            <h2 className="font-display text-xl font-semibold tracking-[-0.02em]">What the forecasts are for</h2>
            <p className="mt-3 text-[15px] leading-7 text-slate">
              Expected maintenance spend and downtime ranges help planners see pressure building on a
              vehicle. They are decision support, with uncertainty, and they are not a promise of an
              exact breakdown date or a guaranteed saving.
            </p>
          </div>
          <div className="rounded-[12px] border border-line bg-white p-5 md:p-6">
            <h2 className="font-display text-xl font-semibold tracking-[-0.02em]">What afozfleet.com is not</h2>
            <p className="mt-3 text-[15px] leading-7 text-slate">
              afozfleet.com is not GPS tracking, dispatch, driver monitoring or workshop booking. It does
              not certify that a vehicle is safe to use. Roadworthiness remains with qualified
              professionals.
            </p>
          </div>
        </Container>
        <Container className="mt-8">
          <ButtonLink href="/planner">Explore the planner</ButtonLink>
        </Container>
      </section>
    </>
  );
}
