import Link from "next/link";

export default function PlannerNotFound() {
  return (
    <div className="px-5 py-16">
      <h1 className="font-display text-2xl font-semibold">Vehicle not found</h1>
      <p className="mt-3 text-slate">That vehicle is not in this browser session.</p>
      <Link href="/planner" className="mt-6 inline-flex min-h-11 items-center font-semibold text-forest">
        Back to fleet
      </Link>
    </div>
  );
}
