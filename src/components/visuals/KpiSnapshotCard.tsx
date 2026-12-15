import type { ReactNode } from "react";
import { CardFrame } from "./CardFrame";

// Example figures, in thousands of dollars, shown only to illustrate the layout.
const PROFIT_BY_MONTH = [
  { month: "Jul", value: 18 },
  { month: "Aug", value: 21 },
  { month: "Sep", value: 19 },
  { month: "Oct", value: 26 },
  { month: "Nov", value: 29 },
  { month: "Dec", value: 31 },
] as const;

const TAX_RESERVE = { saved: 38_400, target: 42_000 };

function Tile({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="rounded-xl border border-line bg-paper p-4">
      <p className="text-sm font-semibold text-muted">{label}</p>
      {children}
    </div>
  );
}

/** Illustrative owner dashboard for the advisory service page. */
export function KpiSnapshotCard() {
  const peak = Math.max(...PROFIT_BY_MONTH.map((point) => point.value));
  const reservePercent = Math.round(
    (TAX_RESERVE.saved / TAX_RESERVE.target) * 100,
  );
  const profitSummary = PROFIT_BY_MONTH.map(
    (point) => `${point.month} ${point.value} thousand dollars`,
  ).join(", ");

  return (
    <CardFrame
      title="Executive KPI Snapshot"
      subtitle="Four numbers that show where the business stands"
      badge="Sample dashboard"
      caption="Illustrative example with made-up figures. Your dashboard uses your own books and the metrics that fit how your business earns money."
    >
      <div className="grid gap-4 bg-stone p-4 sm:grid-cols-2">
        <Tile label="Gross Margin">
          <p className="mt-2 font-heading text-3xl font-bold text-ink">58.4%</p>
          <p className="mt-1 text-sm text-accent-strong">
            Up 2.1 points from last quarter
          </p>
        </Tile>

        <Tile label="Operating Cash Runway">
          <p className="mt-2 font-heading text-3xl font-bold text-ink">
            5.2 months
          </p>
          <p className="mt-1 text-sm text-muted">
            $250,000 in cash against $48,000 of monthly costs
          </p>
        </Tile>

        <Tile label="Tax Reserve Target">
          <p className="mt-2 font-heading text-3xl font-bold text-ink">
            {reservePercent}% funded
          </p>
          <div
            role="progressbar"
            aria-label="Tax reserve funded"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={reservePercent}
            className="mt-3 h-2.5 overflow-hidden rounded-full bg-line"
          >
            <div
              className="h-full rounded-full bg-accent"
              style={{ width: `${reservePercent}%` }}
            />
          </div>
          <p className="mt-2 text-sm text-muted">
            $38,400 set aside of a $42,000 target
          </p>
        </Tile>

        <Tile label="Net Profit Trend">
          <div
            role="img"
            aria-label={`Net profit by month: ${profitSummary}.`}
            className="mt-3 flex h-24 items-end gap-2"
          >
            {PROFIT_BY_MONTH.map((point) => (
              <div
                key={point.month}
                aria-hidden="true"
                className="flex h-full flex-1 flex-col justify-end"
              >
                <div
                  className="rounded-t bg-accent"
                  style={{ height: `${(point.value / peak) * 100}%` }}
                />
              </div>
            ))}
          </div>
          <div aria-hidden="true" className="mt-1 flex gap-2">
            {PROFIT_BY_MONTH.map((point) => (
              <span
                key={point.month}
                className="flex-1 text-center text-xs text-muted"
              >
                {point.month}
              </span>
            ))}
          </div>
          <p className="mt-2 text-sm text-muted">
            From $18,000 in July to $31,000 in December
          </p>
        </Tile>
      </div>
    </CardFrame>
  );
}
