import type { Metadata } from "next";
import { Suspense } from "react";
import { FleetProvider } from "@/components/planner/fleet-provider";
import { PlannerShell } from "@/components/planner/shell";

export const instant = false;

export const metadata: Metadata = {
  title: "Planner",
  description: "Review fleet maintenance history and compare repair, rotate and replace.",
};

export default function PlannerLayout({ children }: { children: React.ReactNode }) {
  return (
    <FleetProvider>
      <Suspense fallback={<div className="min-h-screen bg-mineral" />}>
        <PlannerShell>{children}</PlannerShell>
      </Suspense>
    </FleetProvider>
  );
}
