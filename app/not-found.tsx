import { ButtonLink } from "@/components/ui/button";
import { PageShell } from "@/components/marketing/page-shell";

export default function NotFound() {
  return (
    <PageShell>
      <div className="mx-auto max-w-[1280px] px-5 py-20 md:px-8 lg:px-12">
        <h1 className="font-display text-3xl font-semibold tracking-[-0.03em]">Page not found</h1>
        <p className="mt-3 max-w-xl text-base leading-7 text-slate">
          That address is not part of the afozfleet.com site. Return home or open the planner.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/">Home</ButtonLink>
          <ButtonLink href="/planner" variant="secondary">
            Explore the planner
          </ButtonLink>
        </div>
      </div>
    </PageShell>
  );
}
