import { CheckIcon, AlertIcon, EyeIcon, SparkIcon } from "./icons";

type Status = "on-track" | "review" | "attention" | "opportunity";

interface Check {
  area: string;
  status: Status;
  takeaway: string;
}

// Status text is always shown next to its icon, so color is never the only cue.
const STATUS_STYLES: Record<
  Status,
  { label: string; pill: string; icon: typeof CheckIcon }
> = {
  "on-track": {
    label: "On track",
    pill: "border-accent/40 bg-accent/10 text-accent-strong",
    icon: CheckIcon,
  },
  review: {
    label: "Worth a look",
    pill: "border-amber-300 bg-amber-50 text-amber-900",
    icon: EyeIcon,
  },
  attention: {
    label: "Needs attention",
    pill: "border-red-300 bg-red-50 text-red-800",
    icon: AlertIcon,
  },
  opportunity: {
    label: "Opportunity",
    pill: "border-blue-300 bg-blue-50 text-info",
    icon: SparkIcon,
  },
};

const CHECKS: readonly Check[] = [
  {
    area: "Prior-Year Return Check",
    status: "review",
    takeaway:
      "Two deductions on last year's return do not match the ledger. We confirm them before they repeat.",
  },
  {
    area: "S-Corp / Entity Efficiency",
    status: "opportunity",
    takeaway:
      "Profit is high enough that an S-Corp election is worth modeling against your current structure.",
  },
  {
    area: "QuickBooks & Xero Reconciliation Health",
    status: "attention",
    takeaway:
      "Several months of bank activity are unreconciled, so the reports cannot be trusted yet.",
  },
  {
    area: "Utah Quarterly Tax Alignment",
    status: "on-track",
    takeaway:
      "Estimated payments line up with year-to-date profit, so April brings no surprise.",
  },
];

/** A static, illustrative scorecard of what the Free Tax & Books Review inspects. */
export function DiagnosticPreviewCard() {
  const flagged = CHECKS.filter((check) => check.status !== "on-track").length;

  return (
    <figure className="m-0 overflow-hidden rounded-2xl border border-line bg-paper shadow-xl shadow-ink/10">
      <div
        data-surface="dark"
        className="flex items-start justify-between gap-4 bg-accent-strong px-5 py-4 text-on-dark"
      >
        <div>
          <p className="font-heading text-lg font-bold">
            Free Tax &amp; Books Review
          </p>
          <p className="mt-0.5 text-sm text-on-dark-muted">
            {CHECKS.length} checks, {flagged} worth discussing
          </p>
        </div>
        <span className="shrink-0 rounded-full border border-on-dark-muted px-2.5 py-1 text-xs font-semibold text-on-dark">
          Sample scorecard
        </span>
      </div>

      <ul className="divide-y divide-line">
        {CHECKS.map((check) => {
          const { label, pill, icon: Icon } = STATUS_STYLES[check.status];
          return (
            <li key={check.area} className="px-5 py-4">
              <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
                <p className="font-semibold text-ink">{check.area}</p>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${pill}`}
                >
                  <Icon className="size-3.5" />
                  {label}
                </span>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">
                {check.takeaway}
              </p>
            </li>
          );
        })}
      </ul>

      <figcaption className="border-t border-line bg-stone px-5 py-3 text-xs leading-relaxed text-muted">
        Illustrative example. Your review ends with a plain-English summary of
        your own results and clear next steps.
      </figcaption>
    </figure>
  );
}
