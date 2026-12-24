import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { brand, footerNav, legalConfig } from "@/lib/brand";

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-white">
      <div className="mx-auto grid w-full max-w-[1280px] gap-10 px-5 py-12 md:grid-cols-12 md:px-8 lg:px-12">
        <div className="md:col-span-5">
          <Logo />
          <p className="mt-4 max-w-sm text-[15px] leading-7 text-slate">
            AI-powered maintenance and replacement planning for commercial fleets.
          </p>
          {legalConfig.contactEmail ? (
            <p className="mt-3 text-[15px] leading-7 text-slate">
              <a className="font-medium text-forest underline" href={`mailto:${legalConfig.contactEmail}`}>
                {legalConfig.contactEmail}
              </a>
            </p>
          ) : null}
        </div>
        <div className="grid grid-cols-3 gap-6 md:col-span-7">
          <FooterGroup title="Product" items={footerNav.product} />
          <FooterGroup title="Company" items={footerNav.company} />
          <FooterGroup title="Legal" items={footerNav.legal} />
        </div>
      </div>
      <div className="border-t border-line">
        <p className="mx-auto max-w-[1280px] px-5 py-4 text-sm text-slate md:px-8 lg:px-12">
          {brand.name} supports fleet decisions. Roadworthiness remains with qualified professionals.
        </p>
      </div>
    </footer>
  );
}

function FooterGroup({
  title,
  items,
}: {
  title: string;
  items: readonly { href: string; label: string }[];
}) {
  return (
    <div>
      <p className="font-display text-sm font-semibold text-asphalt">{title}</p>
      <ul className="mt-3 space-y-2">
        {items.map((item) => (
          <li key={item.href}>
            <Link href={item.href} className="text-sm text-slate hover:text-asphalt">
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
