import type { Metadata } from "next";
import { Container, PageIntro } from "@/components/marketing/page-shell";
import { brand, legalConfig } from "@/lib/brand";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How afozfleet.com handles information provided through the website and planner.",
};

export default function PrivacyPage() {
  const operator = legalConfig.operatorName || brand.name;
  const privacyContact = legalConfig.privacyEmail || legalConfig.contactEmail;

  return (
    <>
      <PageIntro title="Privacy Policy">
        This policy explains how {operator} handles information when you use the afozfleet.com website and
        planner.
      </PageIntro>
      <Container className="max-w-[760px] pb-16">
        <article className="space-y-8 text-[15px] leading-7 text-slate">
          <section>
            <h2 className="font-display text-xl font-semibold text-asphalt">Information you provide</h2>
            <p className="mt-3">
              {legalConfig.contactEmail || legalConfig.contactEndpoint
                ? "If you send an enquiry, we receive the details you include, such as your name, business email, company, optional fleet size, topic and message. "
                : ""}
              If you use the planner, you may add vehicle identifiers, registrations, repair
              descriptions, costs, odometer readings and downtime.
            </p>
          </section>
          <section>
            <h2 className="font-display text-xl font-semibold text-asphalt">Planner records</h2>
            <p className="mt-3">
              Vehicles, repair records, comparison assumptions and planner settings are stored in this
              browser session only. They are not transmitted to afozfleet.com servers. Closing the browser
              session, or using the reset control in Settings, removes those records from the browser.
              You can export a copy before you reset.
            </p>
            <p className="mt-3">
              Spreadsheet files selected for import are read in the browser so columns can be matched
              and rows checked before they are added. PDF or image files, if selected, are not analysed
              and are not uploaded. Raw uploaded files are not retained after the import review.
              afozfleet.com is designed to use AI to understand maintenance history; that processing is not
              part of the current planner, and files are not sent to an AI service.
            </p>
          </section>
          <section>
            <h2 className="font-display text-xl font-semibold text-asphalt">Purpose</h2>
            <p className="mt-3">
              {legalConfig.contactEmail || legalConfig.contactEndpoint
                ? "Enquiry information is used to respond to questions about fleet planning, pricing or business requirements. "
                : ""}
              Planner records are used only to provide the calculations and comparisons shown in the
              planner on your device.
            </p>
          </section>
          <section>
            <h2 className="font-display text-xl font-semibold text-asphalt">Hosting and communications</h2>
            <p className="mt-3">
              The website is delivered by the hosting provider used to publish afozfleet.com. Standard
              technical logs, such as IP address, browser type and requested pages, may be processed by
              that host to operate and secure the site.
              {legalConfig.contactEmail || legalConfig.contactEndpoint
                ? " The communication provider used for enquiries processes the message so it can be delivered."
                : ""}
            </p>
          </section>
          <section>
            <h2 className="font-display text-xl font-semibold text-asphalt">Retention and sharing</h2>
            <p className="mt-3">
              Browser-session planner records remain until the session ends or you reset them.
              {legalConfig.contactEmail || legalConfig.contactEndpoint
                ? " Enquiry messages are kept only for as long as needed to respond and to keep a record of the correspondence."
                : ""}{" "}
              afozfleet.com does not sell personal information. Information is shared only with providers
              needed to host the website
              {legalConfig.contactEmail || legalConfig.contactEndpoint
                ? " or deliver a message you send"
                : ""}
              {", or where the law requires it."}
            </p>
          </section>
          <section>
            <h2 className="font-display text-xl font-semibold text-asphalt">Security</h2>
            <p className="mt-3">
              Planner records stay on the device and browser you use. Anyone with access to that browser
              session can view them until they are reset. Use a device you control, and export or reset
              records when you finish on a shared computer.
            </p>
          </section>
          <section>
            <h2 className="font-display text-xl font-semibold text-asphalt">Your rights</h2>
            <p className="mt-3">
              Depending on where you live, you may have rights to access, correct, delete or restrict
              personal information, or to object to certain processing. Planner records can be reviewed,
              exported or reset from the planner itself. For other requests, use the contact route below.
            </p>
          </section>
          <section>
            <h2 className="font-display text-xl font-semibold text-asphalt">Contact</h2>
            <p className="mt-3">
              {privacyContact ? (
                <>
                  Privacy questions can be sent to{" "}
                  <a className="font-medium text-forest underline" href={`mailto:${privacyContact}`}>
                    {privacyContact}
                  </a>
                  .
                </>
              ) : (
                <>Privacy questions can be raised through the Contact page.</>
              )}
            </p>
          </section>
        </article>
      </Container>
    </>
  );
}
