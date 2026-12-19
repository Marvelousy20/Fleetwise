# Fleetwise — Industrial mobility design master prompt

Act as a senior digital art director and frontend designer. Create a distinctive commercial fleet intelligence product, not a generic SaaS template. Read the companion product specification first. Design around the decision to keep, rotate or replace a vehicle.

## Visual identity

Direction: modern transport operations meets industrial product design. Use a single permanent light appearance, with a few deliberately dark ink-coloured editorial bands; no theme switcher. Avoid the previous fintech indigo dashboards, creative studio pastel palettes and architectural editorial layouts.

Palette: warm mineral background #F4F5F1, white #FFFFFF, asphalt #202822, deep forest #243D32, vivid lime #C8F36B for selected emphasis, muted slate #58655D, borders #DCE2DA. Reserve amber and red for genuine warnings. Lime is an accent, not body text on white. Check contrast. Use subtle grain on selected dark surfaces and a restrained forest-to-asphalt gradient only where it adds depth. No neon glows or decorative gradients on every card.

Typography: use Sora for headings, DM Sans for body/interface, and tabular numerals in DM Sans or Geist Mono for data. Self-host fonts where feasible. Use compact, confident headlines, readable body copy and consistent numeric alignment. Avoid giant headlines that push content below the fold.

## Homepage composition

Use a compact horizontal navigation, logo mark inspired by a road lane splitting into three paths, and one clear CTA. Hero is an asymmetric split: left contains headline, concise supporting copy and CTAs; right contains a large editorial photograph of a commercial delivery van in a clean depot, with a small, legible decision strip beneath it showing Keep / Rotate / Replace. The strip explains options without invented values or fake recommendations. Use licensed or generated imagery with no identifiable company branding; generated imagery is illustrative, not evidence of a customer fleet. Keep the van dominant, not floating UI cards.

Directly below the hero, place a horizontal three-column outcome band with thin dividers and simple coloured line icons: repair cost, downtime, replacement. On mobile stack naturally. Follow with an alternating image-and-text section explaining recurring repairs, and a compact four-step workflow using a continuous route-like line. Use a dark forest section for the comparison concept with three distinct columns and concise explanations. End with pricing and a short CTA. Do not use a repetitive bento grid, oversized empty hero, fake dashboard screenshot, generic AI robot or decorative stock photos of unrelated vehicles.

## Product interface

The application should feel like a modern operations console. Use a slim left navigation on desktop, compact top bar, and responsive mobile navigation. Main content should prioritise fleet list and vehicle detail rather than decorative KPI cards. Use clear table headers, filter controls, sticky headers where helpful, row actions and readable status labels. Provide an accessible mobile list alternative rather than squeezing a desktop table.

Vehicle detail uses a summary strip followed by maintenance history and a cost/downtime chart when records exist. Empty states provide a clear action and explanation without invented data. Decision comparison uses a three-column comparison table with aligned costs and downtime, an assumptions panel and transparent calculation breakdown. Distinguish recorded data, user assumptions and calculated estimates visually. Never label manual estimates as AI predictions.

## Other pages

Pricing: one clear per-vehicle offer with an interactive fleet-size calculator and enterprise enquiry panel, not three artificial tiers. About: compact editorial layout with mission, approach and relevant fleet photography. Contact: clean two-column layout with meaningful enquiry information and functional form only when delivery is configured. Privacy and Terms: narrow reading column, plain headings, concise paragraphs, no visible date unless required, no long table of contents or development notes. Use consistent page headers without unnecessary eyebrow labels.

## Layout and interaction standards

Use a 12-column desktop grid, maximum content width around 1280px, responsive gutters of 20–48px, and section spacing generally 48–80px desktop and 32–48px mobile. Adjust for actual content rather than fixed-height empty areas. Use 6–12px corner radii, subtle borders, restrained shadows and consistent icon stroke weights. Make interactive controls at least 44px where practical. Use subtle hover and focus states, reduced-motion support and short transitions. Avoid scroll-jacking, autoplay media and decorative motion that delays content.

Use semantic HTML, visible keyboard focus, accessible form labels and errors, contrast-compliant text, alt text for meaningful imagery and non-colour status indicators. Charts need readable labels and a textual or tabular alternative. Use responsive image sizing and optimised assets. Test at 360, 768, 1024 and 1440px; avoid horizontal overflow. Create a custom SVG favicon and appropriate browser icons; remove framework defaults.

## Final quality bar

Do not introduce dummy text, placeholder contact details, fabricated records, customer logos, fake statistics or unsupported claims. Do not add public-facing notes about unfinished integrations or development stages. If a capability is unavailable, omit the action or accurately describe the available workflow. All visible pages should feel complete, with genuine content and purposeful visual hierarchy. Preserve global positioning, accessible currency/unit formatting and simple navigation. Inspect rendered pages and fix layout defects before finishing. Keep branding configurable and report unresolved owner decisions outside the website.
