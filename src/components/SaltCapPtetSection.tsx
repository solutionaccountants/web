import { DataTable } from "@/components/DataTable";
import { Prose } from "@/components/Prose";
import { Section } from "@/components/Section";
import {
  calculatePtet,
  formatRate,
  formatUsd,
  SALT_2026,
  type PtetInputs,
} from "@/lib/ptet";
import { UTAH_INCOME_TAX } from "@/lib/site-config";

const RATE = UTAH_INCOME_TAX.rate;
const YEAR = UTAH_INCOME_TAX.year;

/** The 2025 starting figures set by the One Big Beautiful Bill Act. */
const BASE_CAP_2025 = 40_000;
const THRESHOLD_2025 = 500_000;

const CAP = formatUsd(SALT_2026.baseCap.mfj);
const THRESHOLD = formatUsd(SALT_2026.threshold.mfj);
const FLOOR = formatUsd(SALT_2026.floor.mfj);
/** MAGI where the cap reaches the floor: threshold plus (cap minus floor) / 30%. */
const FLOOR_MAGI = formatUsd(
  SALT_2026.threshold.mfj +
    (SALT_2026.baseCap.mfj - SALT_2026.floor.mfj) / SALT_2026.phaseOutRate,
);

// Example: married owners past the floor, with Park City property tax.
const EXAMPLE: PtetInputs = {
  filingStatus: "mfj",
  magi: 700_000,
  passThroughIncome: 250_000,
  federalRate: 0.37,
  otherSaltTaxes: 15_000,
};
const example = calculatePtet(EXAMPLE);

const ROWS = [
  [
    `MAGI under ${THRESHOLD}, total state and local taxes under ${CAP}`,
    CAP,
    "Low. Utah tax on K-1 income already fits under the personal cap, so the election adds little or no federal deduction.",
  ],
  [
    `MAGI under ${THRESHOLD}, Park City property tax plus Utah income tax above ${CAP}`,
    CAP,
    "Moderate. PTET moves the Utah tax outside the cap, which frees personal room for property tax.",
  ],
  [
    `MAGI between ${THRESHOLD} and ${FLOOR_MAGI}`,
    `${CAP} falling to ${FLOOR} (30% of MAGI above ${THRESHOLD})`,
    "High. The PTET is deducted outside the cap, and the lower K-1 income also lowers MAGI, which raises the personal cap.",
  ],
  [
    `MAGI above ${FLOOR_MAGI}`,
    `${FLOOR} floor`,
    "Highest. Park City property tax alone often fills the floor, so nearly every dollar of PTET becomes new federal deduction.",
  ],
] as const;

/**
 * How the expanded federal SALT cap changes the Utah PTET decision. Shared by
 * the PTET guide and the PTET calculator so both pages state the same figures.
 */
export function SaltCapPtetSection({ tone }: { tone?: "paper" | "stone" }) {
  return (
    <Section
      id="salt-cap-ptet"
      tone={tone}
      heading="How the 2026 $40,000 Federal SALT Cap Affects Utah PTET Elections"
      intro={`Short answer: the larger SALT cap does not make the Utah PTET election obsolete. For owners above ${formatUsd(THRESHOLD_2025)} of MAGI, or owners whose Park City property tax already fills the cap, electing PTET at ${RATE} is still one of the largest year-end federal tax savings available.`}
    >
      <Prose>
        <h3>1. The cap rose to {formatUsd(BASE_CAP_2025)}, then phases down</h3>
        <p>
          The One Big Beautiful Bill Act raised the federal SALT deduction cap
          from $10,000 to {formatUsd(BASE_CAP_2025)} for 2025 through 2029,
          with a 1% increase each year, so the {YEAR} cap is {CAP}. For
          taxpayers with modified adjusted gross income (MAGI) above{" "}
          {formatUsd(THRESHOLD_2025)} ({THRESHOLD} for {YEAR}), the cap phases
          down by 30% of the excess until it reaches a {FLOOR} floor at about{" "}
          {FLOOR_MAGI}. Married filing separately returns use half of each
          figure, and the cap returns to $10,000 for 2030.
        </p>
        <h3>2. Why owners above {formatUsd(THRESHOLD_2025)} still elect PTET</h3>
        <p>
          Utah PTET is paid and deducted by the S-Corp or partnership, not on
          the owner&apos;s Schedule A, so the personal SALT cap never limits
          it. The 2025 law left this entity-level deduction in place. Owners
          whose cap has shrunk toward {FLOOR}, and owners whose Park City or
          Deer Valley property tax already uses up the cap, get almost no
          personal deduction for Utah income tax. Electing PTET at {RATE}{" "}
          turns that tax back into a full federal deduction.
        </p>
      </Prose>
      <div className="mt-8">
        <DataTable
          caption={`How the ${YEAR} federal SALT cap changes the value of a ${RATE} Utah PTET election, single and married filing jointly`}
          columns={[
            "Owner situation",
            `${YEAR} personal SALT cap`,
            `Federal value of electing Utah PTET at ${RATE}`,
          ]}
          rows={ROWS}
          minWidth="min-w-[48rem]"
        />
      </div>
      <Prose>
        <p className="mt-8">
          Example: married owners with {formatUsd(EXAMPLE.magi)} of MAGI,{" "}
          {formatUsd(EXAMPLE.passThroughIncome)} of S-Corp K-1 income, and{" "}
          {formatUsd(EXAMPLE.otherSaltTaxes)} of Park City property tax are
          held to the {formatUsd(example.saltCap)} floor. Their S-Corp pays{" "}
          {formatUsd(example.ptetTax)} of Utah PTET at {RATE} and deducts it,
          which saves about {formatUsd(example.federalSavings)} of federal tax
          in a {formatRate(EXAMPLE.federalRate)} bracket. This is a simplified
          illustration, not advice for your return.
        </p>
      </Prose>
    </Section>
  );
}
