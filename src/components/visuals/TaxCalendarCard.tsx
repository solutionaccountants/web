import { CardFrame } from "./CardFrame";

interface Quarter {
  tag: string;
  name: string;
  months: string;
  work: readonly string[];
  deadline: string;
}

const QUARTERS: readonly Quarter[] = [
  {
    tag: "Q1",
    name: "Filing",
    months: "January to March",
    work: [
      "Prepare and file S-Corp and partnership returns",
      "Prepare personal and corporate returns, or file extensions",
    ],
    deadline:
      "Business returns generally due March 15. Personal and C-Corp returns generally due April 15.",
  },
  {
    tag: "Q2",
    name: "Mid-Year Strategy",
    months: "April to June",
    work: [
      "Compare profit so far with the first projection",
      "Reset estimated payments for the rest of the year",
      "Review big purchases and hiring before they happen",
    ],
    deadline: "Estimated payments generally due April 15 and June 15.",
  },
  {
    tag: "Q3",
    name: "Entity & Deduction Check",
    months: "July to September",
    work: [
      "Review entity structure and owner salary",
      "Confirm deductions are documented and none are missed",
      "Plan equipment and retirement contribution timing",
    ],
    deadline:
      "Estimated payment and extended business returns generally due September 15.",
  },
  {
    tag: "Q4",
    name: "Year-End Projection",
    months: "October to December",
    work: [
      "Run the final projection with real year-to-date numbers",
      "Make year-end moves before December 31",
      "Prepare W-2 and 1099 filings",
    ],
    deadline: "Final estimated payment generally due January 15.",
  },
];

/** Illustrative four-quarter planning calendar for the tax service page. */
export function TaxCalendarCard() {
  return (
    <CardFrame
      title="Year-Round Tax Calendar"
      subtitle="Four checkpoints, so April is never the first time we talk"
      badge="Sample calendar"
      caption="Typical deadlines for calendar-year taxpayers. Dates move for weekends and holidays, and Utah deadlines generally follow the federal calendar."
    >
      <ol className="divide-y divide-line">
        {QUARTERS.map((quarter) => (
          <li key={quarter.tag} className="flex gap-4 px-5 py-4">
            <span
              aria-hidden="true"
              className="flex h-8 w-11 shrink-0 items-center justify-center rounded-md bg-accent text-sm font-bold text-paper"
            >
              {quarter.tag}
            </span>
            <div className="min-w-0">
              <p className="font-semibold text-ink">
                {`${quarter.tag} ${quarter.name}`}
                <span className="ml-2 text-sm font-normal text-muted">
                  {quarter.months}
                </span>
              </p>
              <ul className="mt-2 space-y-1 text-sm text-ink">
                {quarter.work.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span
                      aria-hidden="true"
                      className="mt-2 size-1.5 shrink-0 rounded-full bg-accent"
                    />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-3 rounded-md bg-stone px-3 py-2 text-xs leading-relaxed text-muted">
                {quarter.deadline}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </CardFrame>
  );
}
