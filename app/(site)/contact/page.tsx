import type { Metadata } from "next";
import { ContactForm } from "@/components/marketing/contact-form";
import { Container, PageIntro } from "@/components/marketing/page-shell";
import { ButtonLink } from "@/components/ui/button";
import { legalConfig } from "@/lib/brand";

export const metadata: Metadata = {
  title: "Contact",
  description: "Ask about fleet planning, pricing or business requirements for afozfleet.com.",
};

const topics = [
  { title: "Fleet planning", body: "How afozfleet.com approaches maintenance history, downtime and repair, rotate or replace decisions." },
  { title: "Pricing", body: "Per-vehicle monthly pricing, the monthly minimum and enterprise quotes." },
  { title: "Business requirements", body: "Fleet size, operating countries and the workshop records your teams already keep." },
];

export default function ContactPage() {
  const canDeliver = Boolean(legalConfig.contactEmail || legalConfig.contactEndpoint);

  return (
    <>
      <PageIntro title="Contact">
        Have a question about fleet planning, pricing or your business requirements? We would like to
        hear from you.
      </PageIntro>

      <Container className="grid gap-8 pb-12 lg:grid-cols-12 md:pb-16">
        <div className="lg:col-span-5">
          <h2 className="font-display text-xl font-semibold">What to include</h2>
          <ul className="mt-5 space-y-5">
            {topics.map((topic) => (
              <li key={topic.title}>
                <p className="font-medium text-asphalt">{topic.title}</p>
                <p className="mt-1 text-[15px] leading-7 text-slate">{topic.body}</p>
              </li>
            ))}
          </ul>
          {legalConfig.contactEmail ? (
            <p className="mt-8 text-[15px] leading-7 text-slate">
              You can also write to{" "}
              <a className="font-medium text-forest underline" href={`mailto:${legalConfig.contactEmail}`}>
                {legalConfig.contactEmail}
              </a>
              .
            </p>
          ) : null}
        </div>
        <div className="lg:col-span-7">
          {canDeliver ? (
            <ContactForm
              email={legalConfig.contactEmail}
              endpoint={legalConfig.contactEndpoint}
            />
          ) : (
            <div className="rounded-[12px] border border-line bg-white p-6 md:p-8">
              <h2 className="font-display text-xl font-semibold">How to prepare an enquiry</h2>
              <p className="mt-3 text-[15px] leading-7 text-slate">
                Include your fleet size, the currencies you operate in, and whether downtime is already
                recorded. Enterprise questions should also note operating countries and the records you
                expect to use.
              </p>
              <p className="mt-3 text-[15px] leading-7 text-slate">
                You can review the planner and pricing first, then return here with those details.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <ButtonLink href="/planner">Explore the planner</ButtonLink>
                <ButtonLink href="/pricing" variant="secondary">
                  View pricing
                </ButtonLink>
              </div>
            </div>
          )}
        </div>
      </Container>
    </>
  );
}
