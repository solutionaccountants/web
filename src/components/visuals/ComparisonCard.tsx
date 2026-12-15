import { CheckIcon, CrossIcon } from "./icons";

export interface ComparisonRow {
  topic: string;
  reactive: string;
  proactive: string;
}

interface ComparisonCardProps {
  /** Heading for the approach we argue against, on the left. */
  reactiveTitle?: string;
  /** Heading for our approach, on the right. */
  proactiveTitle?: string;
  rows?: readonly ComparisonRow[];
}

const YEAR_ROUND_ROWS: readonly ComparisonRow[] = [
  {
    topic: "Tax surprises",
    reactive:
      "You learn what you owe after the year ends, when it is too late to change it.",
    proactive:
      "We project your tax during the year and adjust early, so April holds no shocks.",
  },
  {
    topic: "Ledger clarity",
    reactive:
      "Books are cleaned up once a year, in a rush, just before the return is due.",
    proactive:
      "Accounts are reconciled every month, so your numbers are current and trustworthy.",
  },
  {
    topic: "Communication speed",
    reactive:
      "Questions wait in a queue until the busy season is over, then get a short reply.",
    proactive:
      "You have a team that knows your business and answers in plain English, all year.",
  },
  {
    topic: "Cash flow visibility",
    reactive:
      "You guess at cash and set aside tax money without a number to base it on.",
    proactive:
      "Monthly reports and forecasts show what you can spend, save, and set aside for tax.",
  },
];

/** Two-column contrast. Defaults to year-end filing versus year-round accounting. */
export function ComparisonCard({
  reactiveTitle = "Reactive Year-End Filing",
  proactiveTitle = "Proactive Year-Round Accounting with Solution Accountants",
  rows = YEAR_ROUND_ROWS,
}: ComparisonCardProps) {
  return (
    <div className="grid overflow-hidden rounded-2xl border border-line bg-paper shadow-lg shadow-ink/5 md:grid-cols-2">
      <section aria-labelledby="comparison-reactive" className="bg-stone p-6 sm:p-8">
        <h3
          id="comparison-reactive"
          className="font-heading text-xl font-bold text-muted"
        >
          {reactiveTitle}
        </h3>
        <ul className="mt-6 space-y-6">
          {rows.map((row) => (
            <li key={row.topic} className="flex gap-3">
              <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-red-100 text-red-800">
                <CrossIcon className="size-3.5" />
              </span>
              <div>
                <p className="font-semibold text-ink">{row.topic}</p>
                <p className="mt-1 text-muted">{row.reactive}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section
        aria-labelledby="comparison-proactive"
        className="border-t-4 border-accent bg-paper p-6 sm:p-8 md:border-t-0 md:border-l-4"
      >
        <h3
          id="comparison-proactive"
          className="font-heading text-xl font-bold text-accent-strong"
        >
          {proactiveTitle}
        </h3>
        <ul className="mt-6 space-y-6">
          {rows.map((row) => (
            <li key={row.topic} className="flex gap-3">
              <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent-strong">
                <CheckIcon className="size-3.5" />
              </span>
              <div>
                <p className="font-semibold text-ink">{row.topic}</p>
                <p className="mt-1 text-muted">{row.proactive}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
