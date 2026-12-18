interface Step {
  title: string;
  description: string;
  outputs: readonly string[];
}

const STEPS: readonly Step[] = [
  {
    title: "Free Tax and Books Review",
    description:
      "We inspect your prior-year return and your current books, then explain what we find in plain English.",
    outputs: ["Prior-year return check", "Books health snapshot"],
  },
  {
    title: "Custom Cleanup & Tax Roadmap",
    description:
      "You get a clear flat-scope proposal, and we onboard you onto QuickBooks or Xero.",
    outputs: ["Flat-scope proposal", "QuickBooks or Xero onboarding"],
  },
  {
    title: "Year-Round Execution",
    description:
      "We deliver monthly financials, proactive tax planning, and compliance filings on schedule.",
    outputs: ["Monthly financials", "Tax planning and compliance"],
  },
];

/** Three-step switching workflow. The page supplies the surrounding h2. */
export function ProcessDiagram() {
  return (
    <div className="relative">
      {/* Connector behind the step badges, from the first badge to the last. */}
      <div
        aria-hidden="true"
        className="absolute top-6 right-[16.667%] left-[16.667%] hidden border-t-2 border-dashed border-muted/40 md:block"
      />
      <ol className="relative grid gap-6 md:grid-cols-3">
        {STEPS.map((step, index) => (
          <li
            key={step.title}
            className="rounded-2xl border border-line bg-paper p-6 text-left shadow-sm md:text-center"
          >
            <span
              aria-hidden="true"
              className="flex size-12 items-center justify-center rounded-full bg-accent-strong font-heading text-lg font-bold text-on-dark ring-8 ring-stone md:mx-auto"
            >
              {index + 1}
            </span>
            <p className="mt-4 text-sm font-semibold text-accent">
              Step {index + 1}
            </p>
            <h3 className="mt-1 text-xl">{step.title}</h3>
            <p className="mt-3 text-muted">{step.description}</p>
            <ul className="mt-5 flex flex-wrap gap-2 md:justify-center">
              {step.outputs.map((output) => (
                <li
                  key={output}
                  className="rounded-full border border-line bg-stone px-3 py-1 text-sm font-medium text-ink"
                >
                  {output}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </div>
  );
}
