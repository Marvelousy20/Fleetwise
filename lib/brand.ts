export const brand = {
  name: "afozfleet.com",
  headline: "Know when to repair. Know when to replace.",
  supporting:
    "Turn maintenance records into clearer fleet decisions. Understand repair costs, anticipate downtime and compare the economics of keeping, rotating or replacing vehicles.",
  description:
    "afozfleet.com is an AI-powered fleet maintenance and replacement planning platform for commercial operators. Understand expenditure, anticipate downtime and decide whether to repair, rotate or replace vehicles.",
  primaryCta: "Explore the planner",
  secondaryCta: "See how it works",
  storageKey: "afozfleet.session.v1",
  legacyStorageKey: "fleetwise.session.v1",
} as const;

/**
 * Public contact and legal details.
 * NEXT_PUBLIC_CONTACT_EMAIL — mailbox that should receive enquiries.
 * NEXT_PUBLIC_CONTACT_ENDPOINT — optional HTTPS form endpoint. A message is marked sent only after a successful response.
 * NEXT_PUBLIC_LEGAL_OPERATOR — legal name of the operating organisation.
 * NEXT_PUBLIC_GOVERNING_LAW — governing law, once chosen.
 * NEXT_PUBLIC_PRIVACY_EMAIL — privacy contact, if different from the main mailbox.
 */
export const legalConfig = {
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || "support@afozfleet.com",
  contactEndpoint: process.env.NEXT_PUBLIC_CONTACT_ENDPOINT?.trim() ?? "",
  operatorName: process.env.NEXT_PUBLIC_LEGAL_OPERATOR?.trim() ?? "",
  governingLaw: process.env.NEXT_PUBLIC_GOVERNING_LAW?.trim() ?? "",
  privacyEmail: process.env.NEXT_PUBLIC_PRIVACY_EMAIL?.trim() ?? "",
} as const;

export const marketingNav = [
  { href: "/how-it-works", label: "How it works" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export const footerNav = {
  product: [
    { href: "/planner", label: "Planner" },
    { href: "/how-it-works", label: "How it works" },
    { href: "/pricing", label: "Pricing" },
  ],
  company: [
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ],
  legal: [
    { href: "/privacy", label: "Privacy" },
    { href: "/terms", label: "Terms" },
  ],
} as const;
