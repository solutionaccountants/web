"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { formatUsd } from "@/lib/ptet";
import {
  calculateSCorp,
  DEFAULT_COMPLIANCE_COST,
  DEFAULT_S_CORP_INPUTS,
  defaultSalaryFor,
  formatSignedUsd,
  PAYROLL_2026,
  PROFIT_RANGE,
  S_CORP_FILING_STATUSES,
  type SCorpFilingStatus,
} from "@/lib/s-corp";
import { siteConfig, UTAH_INCOME_TAX } from "@/lib/site-config";

const RATE = UTAH_INCOME_TAX.rate;
const YEAR = PAYROLL_2026.year;

const fieldClass =
  "mt-2 block min-h-11 w-full rounded-md border border-muted bg-paper px-3 py-2.5 text-base text-ink";
const sliderClass = "mt-3 block h-11 w-full cursor-pointer accent-accent";

/** Parses what the visitor typed, ignoring "$" and commas. Empty counts as 0. */
const toNumber = (text: string) => {
  const value = Number(text.replace(/[$,\s]/g, ""));
  return Number.isFinite(value) && value > 0 ? value : 0;
};

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

interface MoneyInputProps {
  id: string;
  name: string;
  value: string;
  hintId?: string;
  onChange: (text: string) => void;
}

/** Numeric dollar input with a visual "$" prefix. The label is outside. */
function MoneyInput({ id, name, value, hintId, onChange }: MoneyInputProps) {
  return (
    <div className="relative">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-3 mt-1 -translate-y-1/2 text-muted"
      >
        $
      </span>
      <input
        id={id}
        name={name}
        type="number"
        inputMode="numeric"
        min={0}
        step={1000}
        value={value}
        aria-describedby={hintId}
        onChange={(event) => onChange(event.target.value)}
        className={`${fieldClass} pl-7`}
      />
    </div>
  );
}

/**
 * Interactive 2026 Utah S-Corp tax savings estimator. It renders on the
 * server with the default inputs, so the results are in the HTML before it
 * hydrates.
 */
export function UtahSCorpCalculator() {
  const uid = useId();
  const ids = {
    profit: `${uid}-profit`,
    profitLabel: `${uid}-profit-label`,
    profitHint: `${uid}-profit-hint`,
    salary: `${uid}-salary`,
    salaryLabel: `${uid}-salary-label`,
    salaryHint: `${uid}-salary-hint`,
    status: `${uid}-status`,
    statusHint: `${uid}-status-hint`,
    cost: `${uid}-cost`,
    costHint: `${uid}-cost-hint`,
    inputsHeading: `${uid}-inputs-heading`,
    resultsHeading: `${uid}-results-heading`,
  };

  const [filingStatus, setFilingStatus] = useState<SCorpFilingStatus>(
    DEFAULT_S_CORP_INPUTS.filingStatus,
  );
  const [profitText, setProfitText] = useState(String(DEFAULT_S_CORP_INPUTS.netProfit));
  // null means the salary follows 45% of profit until the visitor sets it.
  const [salaryText, setSalaryText] = useState<string | null>(null);
  const [costText, setCostText] = useState(String(DEFAULT_COMPLIANCE_COST));

  const netProfit = toNumber(profitText);
  const salaryInput = salaryText === null ? defaultSalaryFor(netProfit) : toNumber(salaryText);
  const salaryShown = salaryText ?? String(defaultSalaryFor(netProfit));

  const result = calculateSCorp({
    filingStatus,
    netProfit,
    salary: salaryInput,
    complianceCost: toNumber(costText),
  });

  const salaryShare = netProfit > 0 ? result.salary / netProfit : 0;
  const threshold = PAYROLL_2026.additionalMedicareThreshold[filingStatus];
  const statusLabel =
    S_CORP_FILING_STATUSES.find((status) => status.value === filingStatus)?.label ?? "";
  const profitSliderValue = clamp(netProfit, PROFIT_RANGE.min, PROFIT_RANGE.max);
  const salarySliderMax = Math.max(netProfit, 1_000);

  const headline = [
    {
      label: "Single-member LLC self-employment tax",
      value: formatUsd(result.seTax),
      note: `15.3% on 92.35% of profit up to the ${formatUsd(PAYROLL_2026.wageBase)} wage base`,
    },
    {
      label: "S-Corp payroll tax on your salary",
      value: formatUsd(result.payrollTax),
      note: `Employer and employee FICA on a ${formatUsd(result.salary)} salary`,
    },
    {
      label: "Net estimated annual savings",
      value: formatSignedUsd(result.netSavings),
      note: `After ${formatUsd(result.complianceCost)} of payroll and 1120-S costs`,
    },
  ];

  const breakdown = [
    ["Net self-employment income (92.35% of profit)", formatUsd(result.seIncome)],
    ["LLC Social Security tax (12.4%, capped at the wage base)", formatUsd(result.seSocialSecurity)],
    ["LLC Medicare tax (2.9%) plus Additional Medicare (0.9%)", formatUsd(result.seMedicare + result.seAdditionalMedicare)],
    ["S-Corp Social Security tax on salary (12.4%)", formatUsd(result.payrollSocialSecurity)],
    ["S-Corp Medicare tax on salary (2.9%) plus Additional Medicare (0.9%)", formatUsd(result.payrollMedicare + result.payrollAdditionalMedicare)],
    ["K-1 distributions with no self-employment tax", formatUsd(result.distributions)],
    ["Gross payroll tax savings before compliance costs", formatSignedUsd(result.grossSavings)],
    [`Utah income tax at the ${RATE} flat rate (same either way)`, formatUsd(result.utahTax)],
  ] as const;

  const summary =
    result.netSavings > 0
      ? `At ${formatUsd(netProfit)} of profit and a ${formatUsd(result.salary)} salary, an S-Corp election could save about ${formatUsd(result.netSavings)} a year after compliance costs.`
      : `At ${formatUsd(netProfit)} of profit and a ${formatUsd(result.salary)} salary, compliance costs outweigh the payroll tax savings, so an S-Corp election is unlikely to pay off yet.`;

  return (
    <div className="grid items-start gap-8 lg:grid-cols-5">
      <form
        aria-labelledby={ids.inputsHeading}
        onSubmit={(event) => event.preventDefault()}
        className="rounded-2xl border border-line bg-paper p-6 shadow-sm sm:p-8 lg:col-span-2"
      >
        <h3 id={ids.inputsHeading} className="text-xl">
          Your {YEAR} numbers
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Results update as you type or move a slider. Nothing you enter
          leaves your browser.
        </p>

        <div className="mt-6 space-y-7">
          <div>
            <label id={ids.profitLabel} htmlFor={ids.profit} className="block font-semibold text-ink">
              Projected annual net business profit
            </label>
            <p id={ids.profitHint} className="mt-1 text-sm text-muted">
              Profit before any owner salary, from {formatUsd(PROFIT_RANGE.min)}{" "}
              to {formatUsd(PROFIT_RANGE.max)}.
            </p>
            <MoneyInput
              id={ids.profit}
              name="netProfit"
              value={profitText}
              hintId={ids.profitHint}
              onChange={setProfitText}
            />
            <input
              type="range"
              aria-labelledby={ids.profitLabel}
              aria-describedby={ids.profitHint}
              aria-valuetext={formatUsd(profitSliderValue)}
              min={PROFIT_RANGE.min}
              max={PROFIT_RANGE.max}
              step={PROFIT_RANGE.step}
              value={profitSliderValue}
              onChange={(event) => setProfitText(event.target.value)}
              className={sliderClass}
            />
          </div>

          <div>
            <label id={ids.salaryLabel} htmlFor={ids.salary} className="block font-semibold text-ink">
              Estimated reasonable owner salary
            </label>
            <p id={ids.salaryHint} className="mt-1 text-sm leading-relaxed text-muted">
              The IRS requires an S-Corp owner who works in the business to
              take reasonable compensation: roughly what you would pay someone
              else to do your job, based on duties, hours, and local pay. The
              default is 45% of profit.
            </p>
            <MoneyInput
              id={ids.salary}
              name="salary"
              value={salaryShown}
              hintId={ids.salaryHint}
              onChange={setSalaryText}
            />
            <input
              type="range"
              aria-labelledby={ids.salaryLabel}
              aria-describedby={ids.salaryHint}
              aria-valuetext={`${formatUsd(result.salary)}, ${Math.round(salaryShare * 100)}% of profit`}
              min={0}
              max={salarySliderMax}
              step={500}
              value={clamp(salaryInput, 0, salarySliderMax)}
              onChange={(event) => setSalaryText(event.target.value)}
              className={sliderClass}
            />
            <div className="mt-1 flex flex-wrap items-center justify-between gap-2 text-sm text-muted">
              <span>{Math.round(salaryShare * 100)}% of profit</span>
              {salaryText !== null && (
                <button
                  type="button"
                  onClick={() => setSalaryText(null)}
                  className="min-h-11 font-semibold text-accent underline underline-offset-4 hover:text-accent-strong"
                >
                  Reset salary to 45% of profit
                </button>
              )}
            </div>
            {salaryInput > netProfit && (
              <p className="mt-2 text-sm font-semibold text-ink">
                Salary is capped at your net profit in this estimate.
              </p>
            )}
            {netProfit > 0 && salaryShare < 0.3 && (
              <p className="mt-2 text-sm font-semibold text-ink">
                A salary under 30% of profit invites IRS scrutiny. Document
                how you set it.
              </p>
            )}
          </div>

          <div>
            <label htmlFor={ids.status} className="block font-semibold text-ink">
              Filing status
            </label>
            <p id={ids.statusHint} className="mt-1 text-sm text-muted">
              Sets the 0.9% Additional Medicare Tax threshold:{" "}
              {formatUsd(PAYROLL_2026.additionalMedicareThreshold.single)} single,{" "}
              {formatUsd(PAYROLL_2026.additionalMedicareThreshold.mfj)} married
              filing jointly.
            </p>
            <select
              id={ids.status}
              name="filingStatus"
              value={filingStatus}
              aria-describedby={ids.statusHint}
              onChange={(event) => setFilingStatus(event.target.value as SCorpFilingStatus)}
              className={fieldClass}
            >
              {S_CORP_FILING_STATUSES.map((status) => (
                <option key={status.value} value={status.value}>
                  {status.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor={ids.cost} className="block font-semibold text-ink">
              Annual S-Corp compliance cost
            </label>
            <p id={ids.costHint} className="mt-1 text-sm text-muted">
              Payroll service plus Form 1120-S and Utah TC-20S preparation.
            </p>
            <MoneyInput
              id={ids.cost}
              name="complianceCost"
              value={costText}
              hintId={ids.costHint}
              onChange={setCostText}
            />
          </div>
        </div>
      </form>

      <section
        data-surface="dark"
        aria-labelledby={ids.resultsHeading}
        className="rounded-2xl bg-accent-strong p-6 text-on-dark shadow-sm sm:p-8 lg:col-span-3"
      >
        <h3 id={ids.resultsHeading} className="text-xl">
          Results summary
        </h3>
        <p aria-live="polite" aria-atomic="true" className="mt-2 leading-relaxed text-on-dark">
          {summary}
        </p>

        <dl className="mt-6 grid gap-4 sm:grid-cols-3">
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

        <div role="note" className="mt-6 rounded-xl border border-on-dark-accent/40 p-4 text-sm leading-relaxed">
          <p className="font-semibold text-on-dark">
            Utah&apos;s {YEAR} flat income tax rate: {RATE}
          </p>
          <p className="mt-1 text-on-dark-muted">
            An S-Corp election saves federal self-employment tax. It does not
            change the {RATE} Utah rate on your profit. It does make the
            business eligible for the Utah PTET election, which can lower
            federal income tax for {statusLabel.toLowerCase()} filers whose
            state and local taxes exceed the SALT cap.
          </p>
        </div>

        <Link
          href={siteConfig.cta.href}
          className="mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-md bg-on-dark-accent px-6 py-3 text-center text-lg font-bold text-ink transition-colors hover:bg-on-dark sm:w-auto"
        >
          Book Your {siteConfig.cta.label}
        </Link>
        <p className="mt-4 text-xs leading-relaxed text-on-dark-muted">
          Estimates are for educational planning only and do not constitute tax
          advice. Schedule a {siteConfig.cta.label} for a personalized
          reasonable compensation study. Additional Medicare Tax above{" "}
          {formatUsd(threshold)} assumes no other wages.
        </p>
      </section>
    </div>
  );
}
