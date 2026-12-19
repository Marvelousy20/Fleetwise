import type { Metadata } from "next";
import { Container, PageIntro } from "@/components/marketing/page-shell";
import { brand, legalConfig } from "@/lib/brand";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms for authorised business use of the Fleetwise website and planner.",
};

export default function TermsPage() {
  const operator = legalConfig.operatorName || brand.name;

  return (
    <>
      <PageIntro title="Terms of Service">
        These terms apply to business use of the Fleetwise website and planner operated by {operator}.
      </PageIntro>
      <Container className="max-w-[760px] pb-16">
        <article className="space-y-8 text-[15px] leading-7 text-slate">
          <section>
            <h2 className="font-display text-xl font-semibold text-asphalt">Authorised business use</h2>
            <p className="mt-3">
              Fleetwise is provided for commercial fleet operators and people acting for those
              businesses. You may use the planner to organise maintenance records and compare keep,
              rotate and replace options for vehicles your organisation operates or manages.
            </p>
          </section>
          <section>
            <h2 className="font-display text-xl font-semibold text-asphalt">Accuracy of inputs</h2>
            <p className="mt-3">
              Calculations use the vehicles, costs, downtime and assumptions you enter. You are
              responsible for the accuracy and completeness of those inputs, including imported CSV
              rows after you confirm them.
            </p>
          </section>
          <section>
            <h2 className="font-display text-xl font-semibold text-asphalt">
              Estimates and human verification
            </h2>
            <p className="mt-3">
              Comparisons, ranges and rankings are planning aids. A manual comparison is not a forecast
              of future breakdowns or costs. The planner does not certify vehicle safety or
              roadworthiness and does not guarantee future costs or savings. Maintenance and continued-use
              decisions remain with qualified professionals.
            </p>
          </section>
          <section>
            <h2 className="font-display text-xl font-semibold text-asphalt">Acceptable use</h2>
            <p className="mt-3">
              You must not misuse the website, attempt to disrupt it, or use it to store unlawful
              content. You must not present planner outputs as a safety inspection, a guaranteed saving
              or an automated instruction to keep an unsafe vehicle in service.
            </p>
          </section>
          <section>
            <h2 className="font-display text-xl font-semibold text-asphalt">Intellectual property</h2>
            <p className="mt-3">
              The Fleetwise name, site design and planner software belong to {operator}. Records you
              enter remain yours. You may export those records for your own business use.
            </p>
          </section>
          <section>
            <h2 className="font-display text-xl font-semibold text-asphalt">Liability</h2>
            <p className="mt-3">
              Fleetwise is provided for planning support. To the extent permitted by law, {operator} is
              not liable for decisions made solely on planner outputs, for incomplete records, or for
              loss arising from vehicle downtime, repair choices or replacement timing. Nothing in these
              terms limits liability that cannot be limited by law.
            </p>
          </section>
          {legalConfig.governingLaw ? (
            <section>
              <h2 className="font-display text-xl font-semibold text-asphalt">Governing law</h2>
              <p className="mt-3">These terms are governed by {legalConfig.governingLaw}.</p>
            </section>
          ) : null}
          <section>
            <h2 className="font-display text-xl font-semibold text-asphalt">Contact</h2>
            <p className="mt-3">
              {legalConfig.contactEmail ? (
                <>
                  Questions about these terms can be sent to{" "}
                  <a
                    className="font-medium text-forest underline"
                    href={`mailto:${legalConfig.contactEmail}`}
                  >
                    {legalConfig.contactEmail}
                  </a>
                  .
                </>
              ) : (
                <>Questions about these terms can be raised through the Contact page.</>
              )}
            </p>
          </section>
        </article>
      </Container>
    </>
  );
}
