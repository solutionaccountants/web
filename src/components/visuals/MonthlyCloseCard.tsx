import { CardFrame } from "./CardFrame";

interface Step {
  label: string;
  detail: string;
  itemsLabel?: string;
  items?: readonly string[];
}

const STEPS: readonly Step[] = [
  {
    label: "Collect",
    detail:
      "Bank, credit card, and payroll activity comes in, and any missing receipt or invoice goes on one short list for you.",
  },
  {
    label: "Reconcile",
    detail: "Each account is matched to its statement, line by line.",
    itemsLabel: "Reconciled every month",
    items: [
      "Business checking and savings",
      "Credit cards",
      "Loans and lines of credit",
      "Payroll liabilities",
      "Sales and lodging tax liabilities",
    ],
  },
  {
    label: "Review",
    detail:
      "We check categories, flag anything unusual, and prepare accrual and cash views when your business needs both.",
  },
  {
    label: "Deliver",
    detail:
      "Reports arrive with a short note on what changed and what needs a decision.",
    itemsLabel: "Delivered every month",
    items: ["Profit & Loss", "Balance Sheet", "Cash Flow Statement"],
  },
];

/** Illustrative month-end cadence for the bookkeeping service page. */
export function MonthlyCloseCard() {
  return (
    <CardFrame
      title="Monthly Close Cadence"
      subtitle="The same four steps, every month"
      badge="Sample cadence"
      caption="Illustrative example. Exact timing and the accounts we reconcile are confirmed with you when we start."
    >
      <ol className="divide-y divide-line">
        {STEPS.map((step, index) => (
          <li key={step.label} className="flex gap-4 px-5 py-4">
            <span
              aria-hidden="true"
              className="flex size-8 shrink-0 items-center justify-center rounded-full bg-accent font-bold text-paper"
            >
              {index + 1}
            </span>
            <div className="min-w-0">
              <p className="font-semibold text-ink">
                <span className="sr-only">{`Step ${index + 1}: `}</span>
                {step.label}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-muted">
                {step.detail}
              </p>
              {step.items && (
                <>
                  <p className="mt-3 text-xs font-semibold tracking-wide text-muted uppercase">
                    {step.itemsLabel}
                  </p>
                  <ul className="mt-2 flex flex-wrap gap-2">
                    {step.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-line bg-stone px-2.5 py-1 text-xs font-medium text-ink"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          </li>
        ))}
      </ol>
    </CardFrame>
  );
}
