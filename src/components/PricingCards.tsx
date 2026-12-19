import Link from "next/link";
import { CheckIcon } from "@/components/visuals/icons";
import {
  formatPrice,
  getService,
  siteConfig,
  type PricingTier,
} from "@/lib/site-config";

const GRID: Readonly<Record<number, string>> = {
  1: "",
  2: "md:grid-cols-2",
  3: "lg:grid-cols-3",
};

/** Cards with an h3 each. Place inside a section that already has an h2. */
export function PricingCards({ tiers }: { tiers: readonly PricingTier[] }) {
  return (
    <ul className={`grid gap-6 ${GRID[tiers.length] ?? GRID[3]}`}>
      {tiers.map((tier) => (
        <li
          key={tier.id}
          className={`flex flex-col rounded-2xl border bg-paper p-6 sm:p-8 ${
            tier.badge
              ? "border-accent shadow-lg ring-1 shadow-ink/5 ring-accent"
              : "border-line shadow-sm"
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-xl">{tier.name}</h3>
            {tier.badge && (
              <span className="rounded-full bg-accent px-3 py-1 text-xs font-semibold text-paper">
                {tier.badge}
              </span>
            )}
          </div>
          <p className="mt-2 text-muted">{tier.bestFor}</p>

          <p className="mt-6 text-sm font-semibold text-muted">
            {tier.startingAt === null ? "Priced to fit" : "Starting at"}
          </p>
          <p className="mt-1 font-heading text-3xl font-bold text-ink">
            {formatPrice(tier)}
          </p>
          <p className="mt-1 text-sm text-muted">{tier.priceNote}</p>

          <ul className="mt-6 flex-1 space-y-3 border-t border-line pt-6 text-ink">
            {tier.scope.map((item) => (
              <li key={item} className="flex gap-3">
                <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent-strong">
                  <CheckIcon className="size-3" />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <Link href={siteConfig.cta.href} className="btn-primary mt-8 w-full">
            Get Your Exact Quote
            <span className="sr-only">{` for ${tier.name}`}</span>
          </Link>
          <Link
            href={getService(tier.serviceSlug).href}
            className="mt-2 inline-flex min-h-11 items-center justify-center font-semibold text-accent underline underline-offset-4 hover:text-accent-strong"
          >
            {getService(tier.serviceSlug).cue}
            <span className="sr-only">{` for ${tier.name}`}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
