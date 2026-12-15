import { CardFrame } from "./CardFrame";

interface Phase {
  name: string;
  detail: string;
  outputs: readonly string[];
}

const PHASES: readonly Phase[] = [
  {
    name: "Diagnostic & Fixed Quote",
    detail:
      "We open your file, count the months and accounts that are behind, and list what is wrong.",
    outputs: ["Books health findings", "Written scope", "Fixed project fee"],
  },
  {
    name: "Historical Reconciliation & Tax-Ready Cleanup",
    detail:
      "We match every account to its statements, oldest month first, and correct errors as we find them.",
    outputs: [
      "Reconciled accounts",
      "Duplicates removed",
      "Tax-ready statements",
    ],
  },
  {
    name: "Smooth Handoff to Monthly Close",
    detail:
      "We lock the corrected periods, walk you through the results, and move you to a steady monthly routine.",
    outputs: ["Plain-English summary", "Closed prior periods", "Monthly close plan"],
  },
];

/** Three-phase project outline for the bookkeeping cleanup page. */
export function BooksRescueCard() {
  return (
    <CardFrame
      title="3-Phase Books Rescue"
      subtitle="From months behind to a steady monthly close"
      badge="Sample project"
      caption="Illustrative example. Your own scope, fee, and timeline are confirmed in writing before the work begins."
    >
      <ol className="divide-y divide-line">
        {PHASES.map((phase, index) => (
          <li key={phase.name} className="flex gap-4 px-5 py-5">
            <span
              aria-hidden="true"
              className="flex size-9 shrink-0 items-center justify-center rounded-full bg-accent font-bold text-paper"
            >
              {index + 1}
            </span>
            <div className="min-w-0">
              <p className="text-xs font-semibold tracking-wide text-accent uppercase">
                Phase {index + 1}
              </p>
              <p className="mt-0.5 font-semibold text-ink">{phase.name}</p>
              <p className="mt-1 text-sm leading-relaxed text-muted">
                {phase.detail}
              </p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {phase.outputs.map((output) => (
                  <li
                    key={output}
                    className="rounded-full border border-line bg-stone px-2.5 py-1 text-xs font-medium text-ink"
                  >
                    {output}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </CardFrame>
  );
}
