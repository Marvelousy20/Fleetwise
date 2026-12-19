"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";
import { Logo, LogoMark } from "@/components/brand/logo";

const nav = [
  { href: "/planner", label: "Fleet" },
  { href: "/planner/records", label: "Records" },
  { href: "/planner/decisions", label: "Decisions" },
  { href: "/planner/settings", label: "Settings" },
];

export function PlannerShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-full bg-mineral">
      <a
        href="#planner-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-md focus:bg-white focus:px-3 focus:py-2"
      >
        Skip to content
      </a>
      <div className="flex min-h-screen">
        <aside className="hidden w-56 shrink-0 border-r border-line bg-white lg:flex lg:flex-col">
          <div className="flex h-16 items-center px-4">
            <Logo href="/planner" />
          </div>
          <nav className="flex flex-1 flex-col gap-1 px-3 py-3" aria-label="Planner">
            {nav.map((item) => {
              const active =
                item.href === "/planner" ? pathname === "/planner" : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`min-h-11 rounded-[10px] px-3 py-2 text-[15px] font-medium ${
                    active ? "bg-forest text-white" : "text-slate hover:bg-mineral hover:text-asphalt"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="border-t border-line p-4">
            <Link href="/" className="text-sm text-slate hover:text-asphalt">
              Back to website
            </Link>
          </div>
        </aside>
        <div className="flex min-w-0 flex-1 flex-col">
          <header className="flex h-16 items-center justify-between border-b border-line bg-white px-4 lg:px-6">
            <div className="flex items-center gap-3 lg:hidden">
              <LogoMark />
              <span className="font-display font-semibold">Planner</span>
            </div>
            <p className="hidden text-sm text-slate lg:block">
              Records stay in this browser session until you export or reset them.
            </p>
            <button
              type="button"
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-[10px] border border-line lg:hidden"
              aria-expanded={open}
              onClick={() => setOpen((value) => !value)}
            >
              <span className="sr-only">Open planner menu</span>
              ☰
            </button>
          </header>
          {open ? (
            <nav className="border-b border-line bg-white px-4 py-3 lg:hidden" aria-label="Planner mobile">
              <div className="flex flex-col gap-1">
                {nav.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="min-h-11 rounded-[10px] px-3 py-2 font-medium"
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </Link>
                ))}
                <Link href="/" className="min-h-11 px-3 py-2 text-slate" onClick={() => setOpen(false)}>
                  Back to website
                </Link>
              </div>
            </nav>
          ) : null}
          <main id="planner-content" className="flex-1 px-4 py-6 lg:px-8">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}
