import Link from "next/link";
import { brand } from "@/lib/brand";

export function LogoMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <rect width="32" height="32" rx="7" fill="#243D32" />
      <path d="M16 26.5V16.2" stroke="#C8F36B" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M16 16.2L8.2 8.2" stroke="#F4F5F1" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M16 16.2V7.2" stroke="#C8F36B" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M16 16.2L23.8 8.2" stroke="#F4F5F1" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

export function Logo({ href = "/" }: { href?: string }) {
  return (
    <Link href={href} className="inline-flex items-center gap-2.5 text-asphalt no-underline">
      <LogoMark />
      <span className="font-display text-[1.05rem] font-semibold tracking-[-0.03em]">{brand.name}</span>
    </Link>
  );
}
