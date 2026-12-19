import { Suspense, type ReactNode } from "react";
import { SiteFooter } from "@/components/marketing/site-footer";
import { SiteHeader } from "@/components/marketing/site-header";

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-full flex-col">
      <Suspense fallback={<div className="h-16 border-b border-line bg-mineral" />}>
        <SiteHeader />
      </Suspense>
      <main id="content" className="flex-1">
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}

export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-[1280px] px-5 md:px-8 lg:px-12 ${className}`}>{children}</div>
  );
}

export function PageIntro({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <Container className="pt-10 pb-8 md:pt-14 md:pb-10">
      <h1 className="max-w-3xl font-display text-[2rem] font-semibold leading-[1.15] tracking-[-0.03em] text-asphalt md:text-[2.6rem]">
        {title}
      </h1>
      <div className="mt-4 max-w-2xl text-base leading-7 text-slate md:text-lg">{children}</div>
    </Container>
  );
}
