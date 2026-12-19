"use client";

import Link from "next/link";
import { useState } from "react";
import {
  calculatePtet,
  DEFAULT_PTET_INPUTS,
  FEDERAL_BRACKETS,
  FILING_STATUSES,
  formatRate,
  formatUsd,
  SALT_2026,
  UTAH_PTET_RATE,
  type FilingStatus,
} from "@/lib/ptet";
import { siteConfig, UTAH_INCOME_TAX } from "@/lib/site-config";

type MoneyField = "magi" | "passThroughIncome" | "otherSaltTaxes";

const MONEY_FIELDS: readonly {
  name: MoneyField;
  label: string;
  hint: string;
}[] = [
  {
    name: "magi",
    label: "Estimated 2026 modified adjusted gross income (MAGI)",
    hint: "All household income for the year, including the K-1 income below.",
  },
  {
    name: "passThroughIncome",
    label: "Estimated 2026 Utah pass-through business income",
    hint: "Your share of S-Corp or partnership profit from your K-1.",
  },
  {
    name: "otherSaltTaxes",
    label: "Other non-business state and local taxes paid",
    hint: "For example, Utah property tax plus Utah income tax withheld from W-2 wages.",
  },
];

const RATE = UTAH_INCOME_TAX.rate;

const fieldClass =
  "mt-2 block min-h-11 w-full rounded-md border border-muted bg-paper px-3 py-2.5 text-base text-ink";

/** Parses what the visitor typed, ignoring "$" and commas. Empty counts as 0. */
const toNumber = (text: string) => {
  const value = Number(text.replace(/[$,\s]/g, ""));
  return Number.isFinite(value) && value > 0 ? value : 0;
};

/**
 * Interactive 2026 Utah PTET and SALT cap estimator. It renders on the server
 * with the default inputs, so the results are in the HTML before it hydrates.
 */
export function UtahPtetCalculator() {
  const [filingStatus, setFilingStatus] = useState<FilingStatus>(
    DEFAULT_PTET_INPUTS.filingStatus,
  );
  const [federalRate, setFederalRate] = useState(DEFAULT_PTET_INPUTS.federalRate);
  const [money, setMoney] = useState<Record<MoneyField, string>>({
    magi: String(DEFAULT_PTET_INPUTS.magi),
    passThroughIncome: String(DEFAULT_PTET_INPUTS.passThroughIncome),
    otherSaltTaxes: String(DEFAULT_PTET_INPUTS.otherSaltTaxes),
  });

  const result = calculatePtet({
    filingStatus,
    federalRate,
    magi: toNumber(money.magi),
    passThroughIncome: toNumber(money.passThroughIncome),
    otherSaltTaxes: toNumber(money.otherSaltTaxes),
  });
  const floor = SALT_2026.floor[filingStatus];
  const threshold = SALT_2026.threshold[filingStatus];

  const headline = [
    {
      label: "Your 2026 allowable individual SALT cap",
      value: formatUsd(result.saltCap),
      note:
        result.saltCap === floor
          ? `At the ${formatUsd(floor)} floor`
          : result.phaseOutReduction > 0
            ? `Reduced by ${formatUsd(result.phaseOutReduction)} because MAGI is above ${formatUsd(threshold)}`
            : `Full cap, MAGI is at or below ${formatUsd(threshold)}`,
    },
    {
      label: `Estimated Utah PTET payment due by December 31, 2026 (at ${RATE})`,
      value: formatUsd(result.ptetTax),
      note: "Paid by the entity through Utah TAP",
    },
    {
      label: "Estimated federal tax savings from the PTET election",
      value: formatUsd(result.federalSavings),
      note: `${formatUsd(result.extraDeduction)} of extra deduction at ${formatRate(federalRate)}`,
    },
  ];

  const breakdown = [
    ["Base 2026 SALT cap for your filing status", formatUsd(result.baseCap)],
    ["Phase-out reduction (30% of MAGI above the threshold)", formatUsd(result.phaseOutReduction)],
    ["SALT you could deduct without PTET", formatUsd(result.deductibleWithout)],
    ["SALT blocked by the cap without PTET", formatUsd(result.nonDeductibleWithout)],
    ["Total deduction with PTET (personal SALT plus entity PTET)", formatUsd(result.deductibleWith)],
  ] as const;

  return (
    <div className="grid items-start gap-8 lg:grid-cols-5">
      <form
        aria-labelledby="ptet-inputs-heading"
        onSubmit={(event) => event.preventDefault()}
        className="rounded-2xl border border-line bg-paper p-6 shadow-sm sm:p-8 lg:col-span-2"
      >
        <h3 id="ptet-inputs-heading" className="text-xl">
          Your 2026 numbers
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Results update as you type. Defaults show a Park City S-Corp owner
          past the SALT cap cliff.
        </p>

        <div className="mt-6 space-y-6">
          <div>
            <label htmlFor="ptet-filing-status" className="block font-semibold text-ink">
              Filing status
            </label>
            <select
              id="ptet-filing-status"
              name="filingStatus"
              value={filingStatus}
              onChange={(event) => setFilingStatus(event.target.value as FilingStatus)}
              className={fieldClass}
            >
              {FILING_STATUSES.map((status) => (
                <option key={status.value} value={status.value}>
                  {status.label}
                </option>
              ))}
            </select>
          </div>

          {MONEY_FIELDS.map((field) => (
            <div key={field.name}>
              <label htmlFor={`ptet-${field.name}`} className="block font-semibold text-ink">
                {field.label}
              </label>
              <p id={`ptet-${field.name}-hint`} className="mt-1 text-sm text-muted">
                {field.hint}
              </p>
              <div className="relative">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 left-3 mt-1 -translate-y-1/2 text-muted"
                >
                  $
                </span>
                <input
                  id={`ptet-${field.name}`}
                  name={field.name}
                  type="number"
                  inputMode="numeric"
                  min={0}
                  step={1000}
                  value={money[field.name]}
                  aria-describedby={`ptet-${field.name}-hint`}
                  onChange={(event) =>
                    setMoney((current) => ({ ...current, [field.name]: event.target.value }))
                  }
                  className={`${fieldClass} pl-7`}
                />
              </div>
            </div>
          ))}

          <div>
            <label htmlFor="ptet-federal-rate" className="block font-semibold text-ink">
              Estimated 2026 marginal federal tax bracket
            </label>
            <select
              id="ptet-federal-rate"
              name="federalRate"
              value={federalRate}
              onChange={(event) => setFederalRate(Number(event.target.value))}
              className={fieldClass}
            >
              {FEDERAL_BRACKETS.map((rate) => (
                <option key={rate} value={rate}>
                  {formatRate(rate)}
                </option>
              ))}
            </select>
          </div>
        </div>
      </form>

      <section
        data-surface="dark"
        aria-labelledby="ptet-results-heading"
        className="rounded-2xl bg-accent-strong p-6 text-on-dark shadow-sm sm:p-8 lg:col-span-3"
      >
        <h3 id="ptet-results-heading" className="text-xl">
          Results summary
        </h3>
        <p className="mt-2 text-sm text-on-dark-muted">
          Educational estimate only, not formal tax advice.
        </p>

        <dl aria-live="polite" className="mt-6 grid gap-4 sm:grid-cols-3">
          {headline.map((item) => (
            <div key={item.label} className="flex flex-col rounded-xl bg-white/5 p-4">
              <dt className="text-sm leading-snug text-on-dark-muted">{item.label}</dt>
              <dd className="order-first mb-2 font-heading text-3xl font-bold text-on-dark">
                {item.value}
              </dd>
              <dd className="mt-2 text-sm text-on-dark-accent">{item.note}</dd>
            </div>
          ))}
        </dl>

        <dl className="mt-6 divide-y divide-white/15 border-y border-white/15 text-sm">
          {breakdown.map(([label, value]) => (
            <div key={label} className="flex items-baseline justify-between gap-4 py-2.5">
              <dt className="text-on-dark-muted">{label}</dt>
              <dd className="shrink-0 font-semibold text-on-dark">{value}</dd>
            </div>
          ))}
        </dl>

        {result.federalSavings === 0 && (
          <p className="mt-4 text-sm leading-relaxed text-on-dark-muted">
            Your state and local taxes already fit under your SALT cap, so the
            election adds no federal deduction in this estimate.
          </p>
        )}

        <div role="note" className="mt-6 rounded-xl border border-on-dark-accent/40 p-4 text-sm leading-relaxed">
          <p className="font-semibold text-on-dark">
            Strict deadline: December 31, 2026
          </p>
          <p className="mt-1 text-on-dark-muted">
            Calendar-year entities must pay the {RATE} PTET through Utah&apos;s
            Taxpayer Access Point (TAP) by December 31, 2026. A filing
            extension does not extend the payment, and a late payment does not
            count as PTET for 2026.
          </p>
        </div>

        <Link
          href={siteConfig.cta.href}
          className="mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-md bg-on-dark-accent px-6 py-3 text-center text-lg font-bold text-ink transition-colors hover:bg-on-dark sm:w-auto"
        >
          Book Your Free Tax and Books Review
        </Link>
        <p className="mt-4 text-xs text-on-dark-muted">
          PTET rate {(UTAH_PTET_RATE * 100).toFixed(2)}% under Utah Code
          59-10-1403.2. SALT figures from Internal Revenue Code section 164(b).
        </p>
      </section>
    </div>
  );
}
