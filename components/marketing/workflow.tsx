const steps = [
  {
    n: "01",
    title: "Upload your fleet records",
    body: "Bring together workshop invoices, maintenance records, mileage readings and breakdown logs in one place.",
    icon: UploadIcon,
    tone: "forest",
  },
  {
    n: "02",
    title: "Let AI understand your fleet",
    body: "AI analyses maintenance records, identifies recurring repairs and builds a comprehensive cost and downtime history for each vehicle.",
    icon: UnderstandIcon,
    tone: "lime",
  },
  {
    n: "03",
    title: "Forecast costs and downtime",
    body: "Understand expected maintenance expenses, potential downtime and which vehicles are becoming increasingly expensive to operate.",
    icon: ForecastIcon,
    tone: "amber",
  },
  {
    n: "04",
    title: "Repair, rotate or replace",
    body: "Compare the financial and operational impact of keeping, reassigning or replacing vehicles and make informed decisions backed by fleet data.",
    icon: DecisionIcon,
    tone: "asphalt",
  },
] as const;

export function WorkflowSteps({
  heading = "From fleet records to a replacement decision",
  intro = "afozfleet.com is designed to turn workshop history into a clearer view of cost, downtime and the next vehicle decision.",
}: {
  heading?: string;
  intro?: string;
}) {
  return (
    <div>
      <div className="max-w-2xl">
        <h2 className="font-display text-[1.65rem] font-semibold tracking-[-0.03em] md:text-[1.9rem]">
          {heading}
        </h2>
        <p className="mt-2 text-[15px] leading-7 text-slate">{intro}</p>
      </div>

      <ol className="relative mt-6 grid gap-3 md:grid-cols-2 xl:grid-cols-4 xl:gap-4">
        <span
          aria-hidden="true"
          className="absolute top-[2.15rem] right-10 left-10 hidden h-px bg-[linear-gradient(90deg,#243D32_0%,#C8F36B_38%,#c4a15a_68%,#202822_100%)] xl:block"
        />
        {steps.map((step, index) => (
          <li
            key={step.n}
            className="relative rounded-[12px] border border-line bg-white p-5 shadow-[0_1px_0_rgba(32,40,34,0.03)]"
          >
            {index < steps.length - 1 ? (
              <span
                aria-hidden="true"
                className="absolute top-full left-8 h-3 w-px bg-line md:hidden"
              />
            ) : null}
            <div className="flex items-center justify-between gap-3">
              <span
                className={`relative z-10 inline-flex h-12 w-12 items-center justify-center rounded-[12px] ${
                  step.tone === "lime"
                    ? "bg-lime text-forest"
                    : step.tone === "amber"
                      ? "bg-[#f3e2b8] text-amber"
                      : step.tone === "asphalt"
                        ? "bg-asphalt text-lime"
                        : "bg-forest text-lime"
                }`}
              >
                <step.icon />
              </span>
              <span className="font-display text-sm font-semibold tracking-[0.08em] text-forest">
                {step.n}
              </span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold tracking-[-0.02em]">{step.title}</h3>
            <p className="mt-2 text-[15px] leading-6 text-slate">{step.body}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

function UploadIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
      <path d="M6 15.5h10" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M11 13.5V5.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M8 8.2 11 5.2l3 3" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M5 17.5h12" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

function UnderstandIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
      <circle cx="11" cy="11" r="3.2" stroke="currentColor" strokeWidth="1.7" />
      <path d="M11 4.2v2.1M11 15.7v2.1M4.2 11h2.1M15.7 11h2.1" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M6.4 6.4l1.5 1.5M14.1 14.1l1.5 1.5M15.6 6.4l-1.5 1.5M7.9 14.1l-1.5 1.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

function ForecastIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
      <path d="M4.5 16.5h13" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M6.5 13.5V10M11 13.5V7.5M15.5 13.5V9" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M6.2 8.2 10 6.2l3.2 1.8 3.3-3.2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function DecisionIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
      <path d="M11 17.5V11" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M11 11 6 6.2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M11 11V5.2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M11 11 16 6.2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}
