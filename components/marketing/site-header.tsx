"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Logo } from "@/components/brand/logo";
import { ButtonLink } from "@/components/ui/button";
import { brand, marketingNav } from "@/lib/brand";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-mineral/95 backdrop-blur-sm">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-md focus:bg-white focus:px-3 focus:py-2"
      >
        Skip to content
      </a>
      <div className="mx-auto flex min-h-16 w-full max-w-[1280px] items-center justify-between gap-4 px-5 md:px-8 lg:px-12">
        <Logo />
        <nav className="hidden items-center gap-6 md:flex" aria-label="Primary">
          {marketingNav.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-[15px] font-medium ${active ? "text-forest" : "text-slate hover:text-asphalt"}`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="hidden md:block">
          <ButtonLink href="/planner">{brand.primaryCta}</ButtonLink>
        </div>
        <button
          type="button"
          className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-[10px] border border-line bg-white md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <span aria-hidden="true" className="text-lg leading-none">
            {open ? "×" : "☰"}
          </span>
        </button>
      </div>
      {open ? (
        <nav id="mobile-nav" className="border-t border-line bg-white px-5 py-4 md:hidden" aria-label="Mobile">
          <div className="flex flex-col gap-2">
            {marketingNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="min-h-11 rounded-[10px] px-3 py-2 text-[15px] font-medium text-asphalt"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <ButtonLink href="/planner" className="mt-2">
              {brand.primaryCta}
            </ButtonLink>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
