import { AlertIcon } from "./icons";
import { CardFrame } from "./CardFrame";

interface Risk {
  trigger: string;
  risk: string;
}

const RISKS: readonly Risk[] = [
  {
    trigger: "RSUs vested or a large bonus was paid",
    risk: "Flat-rate federal withholding may fall well short of your real rate.",
  },
  {
    trigger: "You lived, worked, or owned property in more than one state",
    risk: "A missed nonresident return or credit can mean tax paid twice.",
  },
  {
    trigger: "K-1s arrive from two or more entities",
    risk: "Late forms, basis limits, and passive loss rules change the result.",
  },
  {
    trigger: "You rent a second home or short-term rental",
    risk: "Average stay, personal use, and your own involvement drive the tax treatment.",
  },
  {
    trigger: "You sold a business, stock, or real estate this year",
    risk: "A one-time gain can call for an estimated payment well before April.",
  },
];

/** Self-check of common triggers for the high-earner tax page. */
export function HighEarnerRiskCard() {
  return (
    <CardFrame
      title="High-Earner Tax Risk Checklist"
      subtitle="Two or more of these usually call for a plan"
      badge="Self-check"
      caption="General information, not tax advice. Whether an item affects you depends on your own facts, which we review with you."
    >
      <ul className="divide-y divide-line">
        {RISKS.map(({ trigger, risk }) => (
          <li key={trigger} className="flex gap-3 px-5 py-4">
            <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full border border-amber-300 bg-amber-50 text-amber-900">
              <AlertIcon className="size-3.5" />
            </span>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-ink">{trigger}</p>
              <p className="mt-1 text-sm leading-relaxed text-muted">{risk}</p>
            </div>
          </li>
        ))}
      </ul>
    </CardFrame>
  );
}
