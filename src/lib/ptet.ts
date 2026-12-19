/**
 * 2026 Utah PTET and federal SALT cap math, shared by the calculator widget
 * and the server-rendered benchmark tables, so both always agree.
 *
 * This is an educational estimate, not tax advice. It leaves out the Utah
 * owner credit mechanics, the qualified business income deduction, the drop
 * in MAGI that the entity deduction itself causes, and the standard deduction
 * comparison.
 */
import { UTAH_INCOME_TAX } from "@/lib/site-config";

export type FilingStatus = "mfj" | "single" | "mfs";

export const FILING_STATUSES: readonly { value: FilingStatus; label: string }[] = [
  { value: "mfj", label: "Married Filing Jointly" },
  { value: "single", label: "Single" },
  { value: "mfs", label: "Married Filing Separately" },
];

export const FEDERAL_BRACKETS = [0.24, 0.32, 0.35, 0.37] as const;

/** Federal SALT cap figures for 2026, from Internal Revenue Code section 164(b). */
export const SALT_2026 = {
  /** Cap before the phase-out, by filing status. */
  baseCap: { mfj: 40_400, single: 40_400, mfs: 20_200 },
  /** Modified AGI where the phase-out starts. */
  threshold: { mfj: 505_000, single: 505_000, mfs: 252_500 },
  /** The cap never falls below this floor. */
  floor: { mfj: 10_000, single: 10_000, mfs: 5_000 },
  /** Share of MAGI above the threshold that is taken off the cap. */
  phaseOutRate: 0.3,
} as const satisfies {
  baseCap: Record<FilingStatus, number>;
  threshold: Record<FilingStatus, number>;
  floor: Record<FilingStatus, number>;
  phaseOutRate: number;
};

/** Utah PTET rate as a decimal: 4.45% becomes 0.0445. */
export const UTAH_PTET_RATE = Number.parseFloat(UTAH_INCOME_TAX.rate) / 100;

export interface PtetInputs {
  filingStatus: FilingStatus;
  /** Estimated 2026 modified adjusted gross income. */
  magi: number;
  /** Utah pass-through income from S-Corp or partnership K-1s. */
  passThroughIncome: number;
  /** Marginal federal rate as a decimal, for example 0.35. */
  federalRate: number;
  /** Utah property tax, wage withholding, and other non-business SALT. */
  otherSaltTaxes: number;
}

export interface PtetResult {
  baseCap: number;
  phaseOutReduction: number;
  /** Allowable individual SALT cap after the phase-out and floor. */
  saltCap: number;
  /** Utah PTET paid by the entity, at 4.45% of pass-through income. */
  ptetTax: number;
  /** Personal SALT deduction if the owner pays the Utah tax personally. */
  deductibleWithout: number;
  /** State and local tax that the cap blocks without the election. */
  nonDeductibleWithout: number;
  /** Personal SALT deduction plus the entity's PTET deduction. */
  deductibleWith: number;
  /** PTET that would otherwise be capped, now deducted by the entity. */
  extraDeduction: number;
  /** extraDeduction times the federal marginal rate. */
  federalSavings: number;
}

const clean = (value: number) =>
  Number.isFinite(value) && value > 0 ? value : 0;

/** Allowable 2026 individual SALT cap for a filing status and MAGI. */
export function saltCapFor(filingStatus: FilingStatus, magi: number) {
  const baseCap = SALT_2026.baseCap[filingStatus];
  const excess = Math.max(0, clean(magi) - SALT_2026.threshold[filingStatus]);
  const phaseOutReduction = excess * SALT_2026.phaseOutRate;
  const saltCap = Math.max(
    SALT_2026.floor[filingStatus],
    baseCap - phaseOutReduction,
  );
  return { baseCap, phaseOutReduction, saltCap };
}

export function calculatePtet(inputs: PtetInputs): PtetResult {
  const passThroughIncome = clean(inputs.passThroughIncome);
  const otherSaltTaxes = clean(inputs.otherSaltTaxes);
  const federalRate = clean(inputs.federalRate);

  const { baseCap, phaseOutReduction, saltCap } = saltCapFor(
    inputs.filingStatus,
    inputs.magi,
  );
  const ptetTax = passThroughIncome * UTAH_PTET_RATE;

  // Without the election, the owner pays the Utah tax on the K-1 income
  // personally, and it shares the capped SALT deduction with everything else.
  const personalSaltWithout = otherSaltTaxes + ptetTax;
  const deductibleWithout = Math.min(personalSaltWithout, saltCap);
  const nonDeductibleWithout = personalSaltWithout - deductibleWithout;

  // With the election, the entity deducts the PTET outside the personal cap.
  const deductibleWith = Math.min(otherSaltTaxes, saltCap) + ptetTax;
  const extraDeduction = Math.max(0, deductibleWith - deductibleWithout);

  return {
    baseCap,
    phaseOutReduction,
    saltCap,
    ptetTax,
    deductibleWithout,
    nonDeductibleWithout,
    deductibleWith,
    extraDeduction,
    federalSavings: extraDeduction * federalRate,
  };
}

/** Whole dollars with a dollar sign and commas, for example $11,125. */
export function formatUsd(value: number): string {
  return `$${Math.round(value).toLocaleString("en-US")}`;
}

/** 0.35 becomes "35%". */
export function formatRate(rate: number): string {
  return `${Math.round(rate * 100)}%`;
}

/** Calculator defaults: a Park City S-Corp owner past the SALT cliff. */
export const DEFAULT_PTET_INPUTS: PtetInputs = {
  filingStatus: "mfj",
  magi: 620_000,
  passThroughIncome: 250_000,
  federalRate: 0.35,
  otherSaltTaxes: 15_000,
};
