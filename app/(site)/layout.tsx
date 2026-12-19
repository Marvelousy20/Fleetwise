import { PageShell } from "@/components/marketing/page-shell";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return <PageShell>{children}</PageShell>;
}
