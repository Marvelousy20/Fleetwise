# Fleetwise — Product and frontend implementation prompt

Act as a senior frontend engineer and commercial fleet operations product designer. Build a complete, responsive frontend for an AI-powered fleet maintenance and replacement planner. Fleetwise is a configurable working name. The audience is commercial delivery, logistics and service fleets worldwide, not a single country. Use the companion design prompt for visual execution.

## Product purpose

A fleet manager may know when a van needs servicing but still not know whether another repair is economical. The product turns workshop invoices, odometer readings, breakdown logs and downtime records into a vehicle-level cost history, estimated future repair spending and downtime ranges, and a comparison of keeping, rotating or replacing vehicles. Explain why each vehicle is prioritised. This is not GPS tracking, dispatch, driver surveillance, a workshop booking service or a general fleet ERP.

The intended AI workflow normalises inconsistent repair descriptions, links records to the correct vehicle, detects repeat repairs, identifies missing or conflicting records, and forecasts maintenance and downtime with uncertainty. It must never claim exact breakdown dates or guaranteed savings. The frontend must not pretend this AI workflow is running before integration.

## Public website

Build Home, How it works, Pricing, About, Contact, Privacy and Terms, with consistent navigation and footer. Keep the homepage compact and outcome-focused.

Hero headline: **Know when to repair. Know when to replace.**
Supporting copy: Turn maintenance records into clearer fleet decisions. Understand repair costs, anticipate downtime and compare the economics of keeping, rotating or replacing vehicles.
Primary CTA: Explore the planner. Secondary CTA: See how it works.

Show an explanatory vehicle decision visual using labels and relationships, not invented fleet records or fabricated savings. Explain three outcomes: understand recurring repairs, plan maintenance spending, prioritise replacement. Show the four-step workflow: bring records together, understand vehicle history, compare options, decide what to do next. Include a short section for delivery, logistics and field-service fleets and a pricing summary. End with a meaningful CTA. Avoid duplicating sections.

## Planner experience

Use a simple application shell with Fleet, Records, Decisions and Settings. Do not add unnecessary modules. Start with a useful empty state inviting the user to add a vehicle. Empty states are instructions, not dummy content.

- Fleet: add, edit and remove vehicles with confirmation. Fields: vehicle identifier, optional registration, make/model, year, odometer and unit, currency, optional route intensity. Search and filter user-entered vehicles. Show actual derived totals only.
- Records: manually enter repair date, vehicle, description, category, cost, odometer, breakdown indicator and downtime days. Allow local CSV import with explicit column mapping, validation, duplicate review and a confirmation step. For PDFs or images, show selected file metadata only if useful; do not claim extraction. Never send files to an unconfigured service. Keep source filename or manual entry reference and record identifiers.
- Vehicle detail: show maintenance history, total recorded spending, repeat repair categories, observed downtime and data completeness. Charts use actual entered records. Missing information displays as not recorded, not zero. Allow users to correct categories and link records manually.
- Decisions: compare keep, rotate and replace over the same user-selected horizon. Let users enter low/high repair cost estimates, downtime ranges, downtime cost per day, replacement purchase price, resale proceeds, financing costs where applicable and route reassignment costs. Separate cash outlay from economic cost and downtime. Do not double count downtime or resale. Label assumptions and display calculations. A manual comparison is not an AI forecast. Do not assume rotation reduces costs without user evidence.
- Priorities: let users sort vehicles by recorded maintenance spend, downtime or user-entered projected cost. Explain the actual reason for the ranking and link to underlying records. Do not invent an AI risk score. Avoid recommending unsafe continued use of vehicles; maintenance and roadworthiness decisions remain with qualified professionals.
- Settings: currency, kilometres/miles, local data export and reset. Do not aggregate different currencies without an explicit conversion rate. Do not imply cross-device synchronisation.

## Frontend boundaries and architecture

Use Next.js App Router, TypeScript, Tailwind and accessible reusable components. Keep calculations in tested pure functions, typed domain models and repository interfaces separate from UI. Use session storage for entered records, with a clear local-data explanation and reset control. Do not persist raw uploaded files. Validate numeric inputs and CSV rows; prevent spreadsheet formula injection in exports. Use actual local state for supported interactions. No backend, database, authentication, AI API, payment integration or telematics integration. Hide unsupported actions rather than presenting fake success, fake processing, fake charts or disabled controls everywhere. Keep future integration interfaces internal, not public-facing development notes.

Future AI acceptance criteria: validate spending and downtime ranges on historical holdout periods, show source evidence and assumptions, distinguish observed from projected values, and test replacement priorities against actual subsequent costs. Insufficient data must reduce confidence rather than create precise predictions. This is an internal engineering requirement, not marketing copy.

## Pricing

Use a simple per-vehicle pricing model. Proposed launch pricing (owner approval required): $5 USD per vehicle/month, minimum $25/month; enterprise fleets receive a custom quote. Provide a functional fleet-size calculator, clear monthly total and explanation of included intended capabilities. Keep price and currency centrally configurable. Use an enquiry CTA until billing and paid features are operational; do not offer fake checkout, free trials or guaranteed service levels. Do not add complex tiers merely to fill a pricing grid.

## Complete public copy

About: “Fleetwise is built around a simple idea: fleet decisions should be based on the full cost of operating a vehicle, not just its next repair bill. We help commercial fleet operators understand maintenance history, compare operating costs and plan vehicle replacement with greater clarity. Our focus is practical, evidence-led decisions that keep businesses moving.” Add a concise explanation of the approach and CTA. Do not invent founders, customers, awards, locations or company history.

Contact: “Have a question about fleet planning, pricing or your business requirements? We would like to hear from you.” Include name, business email, company, fleet size (optional), enquiry topic and message only when a genuine delivery channel is configured. Validate inputs and show success only after actual acceptance. Otherwise use a verified email link if available. Do not invent an email address, phone number, response SLA or social profiles. Ask the owner privately for missing contact configuration; do not expose setup notes on the page.

Privacy: short professional policy, no visible date unless legally required, no table of contents, no development commentary. Cover information provided, purpose, browser-session storage and reset, hosting and actual communication providers, retention, sharing, security, applicable privacy rights and contact. Explicitly explain that manually entered fleet records remain in the browser and are not transmitted to Fleetwise servers, if verified against implementation. Selected files are not analysed unless implemented. Avoid claiming certifications, encryption guarantees or unverified provider practices. Include verified operator/contact details as required by applicable law. Do not publish a legally incomplete notice; obtain missing details privately. Do not promise a contact channel that cannot deliver.

Terms: concise sections on authorised business use, accuracy of inputs, estimates and human verification, acceptable use, intellectual property, liability and contact. Clarify that the planner does not certify vehicle safety or guarantee future costs. Only include actual billing/refund terms; obtain owner approval for legal operator, governing law and commercial terms before launch. No visible date unless required. No placeholder legal text.

## Completion checks

Every route must have finished, purposeful copy. No lorem ipsum, fake testimonials, fake customer logos, fictional financial or fleet data, “prototype”, “frontend only”, “coming soon”, “backend pending”, provisional brand disclaimers or release notes in public pages. Do not conceal material limitations; explain them briefly at the point of use. Verify mobile and desktop layouts, navigation, keyboard accessibility, forms, calculations, empty states, metadata and custom favicon. Deliver a polished frontend, not just a landing page. Report missing launch configuration privately to the owner.
