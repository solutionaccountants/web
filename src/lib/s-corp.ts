/**
 * 2026 Utah S-Corp self-employment and payroll tax math, shared by the
 * calculator widget and the server-rendered benchmark tables, so both agree.
 *
 * This is an educational estimate, not tax advice. It compares federal
 * self-employment tax for a single-member LLC with FICA on an S-Corp owner
 * salary. It leaves out the income tax effect of the deduction for half of
 * self-employment tax and the employer FICA deduction, the qualified business
 * income deduction, unemployment taxes, other wages the owner earns, and
 * retirement plan contributions.
 */
import { UTAH_INCOME_TAX } from "@/lib/site-config";

export type SCorpFilingStatus = "single" | "mfj";

export const S_CORP_FILING_STATUSES: readonly {
  value: SCorpFilingStatus;
  label: string;
}[] = [
  { value: "single", label: "Single" },
  { value: "mfj", label: "Married Filing Jointly" },
];

/**
 * Federal payroll and self-employment tax figures for 2026. The wage base is
 * the Social Security taxable maximum published by the Social Security
 * Administration for 2026. Check it every October, when SSA announces the
 * next year's figure.
 */
export const PAYROLL_2026 = {
  year: 2026,
  /** Social Security (OASDI) wage base. */
  wageBase: 184_500,
  /** Combined employer and employee Social Security rate. */
  oasdiRate: 0.124,
  /** Combined employer and employee Medicare rate. */
  medicareRate: 0.029,
  /** Employee-only Additional Medicare Tax rate. */
  additionalMedicareRate: 0.009,
  /** Share of net self-employment profit subject to SE tax. */
  seIncomeFactor: 0.9235,
  /** Additional Medicare Tax thresholds by filing status. Not indexed. */
  additionalMedicareThreshold: { single: 200_000, mfj: 250_000 },
} as const satisfies {
  year: number;
  wageBase: number;
  oasdiRate: number;
  medicareRate: number;
  additionalMedicareRate: number;
  seIncomeFactor: number;
  additionalMedicareThreshold: Record<SCorpFilingStatus, number>;
};

/** Slider range for projected net business profit. */
export const PROFIT_RANGE = { min: 40_000, max: 1_000_000, step: 5_000 } as const;

/** Default owner salary as a share of net profit. */
export const DEFAULT_SALARY_SHARE = 0.45;

/** Default yearly cost of payroll service plus Form 1120-S preparation. */
export const DEFAULT_COMPLIANCE_COST = 2_500;

/** Utah's flat income tax rate as a decimal: 4.45% becomes 0.0445. */
export const UTAH_RATE = Number.parseFloat(UTAH_INCOME_TAX.rate) / 100;

export interface SCorpInputs {
  filingStatus: SCorpFilingStatus;
  /** Projected annual net business profit before any owner salary. */
  netProfit: number;
  /** Reasonable W-2 salary paid to the owner by the S-Corp. */
  salary: number;
  /** Yearly payroll service and Form 1120-S preparation cost. */
  complianceCost: number;
}

export interface SCorpResult {
  /** Net profit times 92.35%. */
  seIncome: number;
  seSocialSecurity: number;
  seMedicare: number;
  seAdditionalMedicare: number;
  /** Total federal self-employment tax as a single-member LLC. */
  seTax: number;
  /** Salary after it is capped at net profit. */
  salary: number;
  payrollSocialSecurity: number;
  payrollMedicare: number;
  payrollAdditionalMedicare: number;
  /** Combined employer and employee FICA on the salary. */
  payrollTax: number;
  /** Employer half of FICA, a deduction for the S-Corp. */
  employerFica: number;
  /** Profit left for K-1 distributions, free of SE tax. */
  distributions: number;
  /** seTax minus payrollTax. */
  grossSavings: number;
  complianceCost: number;
  /** grossSavings minus complianceCost. Can be negative. */
  netSavings: number;
  /** Utah tax on the net profit at the flat rate. The same either way. */
  utahTax: number;
}

const clean = (value: number) =>
  Number.isFinite(value) && value > 0 ? value : 0;

export function calculateSCorp(inputs: SCorpInputs): SCorpResult {
  const P = PAYROLL_2026;
  const netProfit = clean(inputs.netProfit);
  const salary = Math.min(clean(inputs.salary), netProfit);
  const complianceCost = clean(inputs.complianceCost);
  const threshold = P.additionalMedicareThreshold[inputs.filingStatus];

  // Single-member LLC: SE tax on 92.35% of profit. Social Security stops at
  // the wage base; Medicare does not.
  const seIncome = netProfit * P.seIncomeFactor;
  const seSocialSecurity = Math.min(seIncome, P.wageBase) * P.oasdiRate;
  const seMedicare = seIncome * P.medicareRate;
  const seAdditionalMedicare =
    Math.max(0, seIncome - threshold) * P.additionalMedicareRate;
  const seTax = seSocialSecurity + seMedicare + seAdditionalMedicare;

  // S-Corp: FICA on the salary only. Distributions carry no payroll tax.
  const payrollSocialSecurity = Math.min(salary, P.wageBase) * P.oasdiRate;
  const payrollMedicare = salary * P.medicareRate;
  const payrollAdditionalMedicare =
    Math.max(0, salary - threshold) * P.additionalMedicareRate;
  const payrollTax =
    payrollSocialSecurity + payrollMedicare + payrollAdditionalMedicare;
  const employerFica = (payrollSocialSecurity + payrollMedicare) / 2;
  const distributions = Math.max(0, netProfit - salary - employerFica);

  const grossSavings = seTax - payrollTax;

  return {
    seIncome,
    seSocialSecurity,
    seMedicare,
    seAdditionalMedicare,
    seTax,
    salary,
    payrollSocialSecurity,
    payrollMedicare,
    payrollAdditionalMedicare,
    payrollTax,
    employerFica,
    distributions,
    grossSavings,
    complianceCost,
    netSavings: grossSavings - complianceCost,
    utahTax: netProfit * UTAH_RATE,
  };
}

/** Default salary for a profit figure, rounded to the nearest $500. */
export function defaultSalaryFor(netProfit: number): number {
  return Math.round((clean(netProfit) * DEFAULT_SALARY_SHARE) / 500) * 500;
}

/** Calculator defaults: $150,000 of profit and a 45% salary. */
export const DEFAULT_S_CORP_INPUTS: SCorpInputs = {
  filingStatus: "single",
  netProfit: 150_000,
  salary: defaultSalaryFor(150_000),
  complianceCost: DEFAULT_COMPLIANCE_COST,
};

/** Whole dollars with a sign for negatives, for example -$1,250. */
export function formatSignedUsd(value: number): string {
  const rounded = Math.round(value);
  const body = `$${Math.abs(rounded).toLocaleString("en-US")}`;
  return rounded < 0 ? `-${body}` : body;
}
