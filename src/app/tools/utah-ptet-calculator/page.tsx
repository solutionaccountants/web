import type { Metadata } from "next";
import { DataTable } from "@/components/DataTable";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { Prose, TextLink } from "@/components/Prose";
import { SaltCapPtetSection } from "@/components/SaltCapPtetSection";
import { Section } from "@/components/Section";
import { UtahPtetCalculator } from "@/components/UtahPtetCalculator";
import { CtaBanner } from "@/components/visuals/CtaBanner";
import { FaqSection } from "@/components/visuals/FaqSection";
import { InlineCta } from "@/components/visuals/InlineCta";
import {
  calculatePtet,
  DEFAULT_PTET_INPUTS,
  FILING_STATUSES,
  formatRate,
  formatUsd,
  SALT_2026,
  type PtetInputs,
} from "@/lib/ptet";
import { webApplicationSchema, type Faq } from "@/lib/schema";
import {
  absoluteUrl,
  getResource,
  getTool,
  siteConfig,
  UTAH_INCOME_TAX,
} from "@/lib/site-config";

const page = getTool("/tools/utah-ptet-calculator");
const guide = getResource("/resources/2026-utah-small-business-tax-ptet-guide");

const RATE = UTAH_INCOME_TAX.rate;
const YEAR = UTAH_INCOME_TAX.year;
// Absolute title, 50 to 60 characters, so the site name template is not appended.
const TITLE = `${YEAR} Utah PTET & SALT Cap Savings Calculator | Park City`;
const H1 = `${YEAR} Utah PTET & SALT Cap Savings Calculator`;
// 145 to 158 characters.
const DESCRIPTION = `Free ${YEAR} Utah PTET calculator: estimate your SALT cap after the $505,000 phase-out, the ${RATE} PTET due December 31, and your federal tax savings.`;

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: absoluteUrl(page.href) },
  openGraph: {
    type: "website",
    url: absoluteUrl(page.href),
    siteName: siteConfig.name,
    title: H1,
    description: DESCRIPTION,
  },
};

const MFJ = "mfj" as const;
const statusLabel = (value: PtetInputs["filingStatus"]) =>
  FILING_STATUSES.find((status) => status.value === value)?.label ?? value;

// Worked example: the calculator's default inputs, step by step.
const D = DEFAULT_PTET_INPUTS;
const d = calculatePtet(D);
const dFloor = SALT_2026.floor[D.filingStatus];
const dThreshold = SALT_2026.threshold[D.filingStatus];
const WORKED_ROWS = [
  ["Base 2026 SALT cap", `Set by law for ${statusLabel(D.filingStatus)}`, formatUsd(d.baseCap)],
  [
    "Phase-out reduction",
    `(${formatUsd(D.magi)} MAGI minus ${formatUsd(dThreshold)}) x 30%`,
    formatUsd(d.phaseOutReduction),
  ],
  [
    "Allowable individual SALT cap",
    `The larger of ${formatUsd(dFloor)} or ${formatUsd(d.baseCap)} minus ${formatUsd(d.phaseOutReduction)}`,
    formatUsd(d.saltCap),
  ],
  [
    `Utah PTET at ${RATE}`,
    `${formatUsd(D.passThroughIncome)} pass-through income x ${RATE}`,
    formatUsd(d.ptetTax),
  ],
  [
    "SALT deductible without PTET",
    `The smaller of ${formatUsd(D.otherSaltTaxes)} + ${formatUsd(d.ptetTax)} or the ${formatUsd(d.saltCap)} cap`,
    formatUsd(d.deductibleWithout),
  ],
  [
    "Total deduction with PTET",
    `The smaller of ${formatUsd(D.otherSaltTaxes)} or the cap, plus ${formatUsd(d.ptetTax)} deducted by the entity`,
    formatUsd(d.deductibleWith),
  ],
  [
    "Extra federal deduction",
    `${formatUsd(d.deductibleWith)} minus ${formatUsd(d.deductibleWithout)}`,
    formatUsd(d.extraDeduction),
  ],
  [
    "Estimated federal tax savings",
    `${formatUsd(d.extraDeduction)} x ${formatRate(D.federalRate)} marginal rate`,
    formatUsd(d.federalSavings),
  ],
] as const;

// Benchmarks: married filing jointly, $15,000 of other state and local taxes.
const SCENARIOS: readonly { owner: string; inputs: PtetInputs }[] = [
  {
    owner: "Heber City consultant S-Corp",
    inputs: { filingStatus: MFJ, passThroughIncome: 150_000, magi: 300_000, federalRate: 0.24, otherSaltTaxes: 15_000 },
  },
  {
    owner: "Park City professional services S-Corp",
    inputs: { filingStatus: MFJ, passThroughIncome: 250_000, magi: 620_000, federalRate: 0.35, otherSaltTaxes: 15_000 },
  },
  {
    owner: "Salt Lake Valley partnership owner",
    inputs: { filingStatus: MFJ, passThroughIncome: 400_000, magi: 800_000, federalRate: 0.37, otherSaltTaxes: 15_000 },
  },
  {
    owner: "Summit County multi-entity owner",
    inputs: { filingStatus: MFJ, passThroughIncome: 600_000, magi: 1_000_000, federalRate: 0.37, otherSaltTaxes: 15_000 },
  },
];

const SCENARIO_ROWS = SCENARIOS.map(({ owner, inputs }) => {
  const result = calculatePtet(inputs);
  return [
    `${formatUsd(inputs.passThroughIncome)} (${owner})`,
    `${formatUsd(inputs.magi)} MAGI, ${formatRate(inputs.federalRate)} bracket`,
    formatUsd(result.saltCap),
    formatUsd(result.ptetTax),
    formatUsd(result.extraDeduction),
    formatUsd(result.federalSavings),
  ];
});

const largest = calculatePtet(SCENARIOS[SCENARIOS.length - 1].inputs);

const FAQS: readonly Faq[] = [
  {
    question: "How does the Utah PTET election lower my 2026 federal tax?",
    answer: `Without the election, Utah income tax on your K-1 income is a personal itemized deduction that shares the capped SALT deduction with your property tax. With the election, your S-Corp or partnership pays the ${RATE} Utah tax itself and deducts it as a business expense, outside the individual SALT cap. You then claim a Utah credit for the tax the entity paid, so your Utah bill stays about the same while your federal taxable income falls.`,
  },
  {
    question: "Why does the calculator show $0 of federal savings for some owners?",
    answer: `If your property tax, wage withholding, and Utah tax on K-1 income all fit under your allowable SALT cap, you can already deduct them personally, so moving the Utah tax to the entity adds no new deduction in this estimate. Savings appear once your state and local taxes exceed the cap, which happens quickly once modified AGI passes ${formatUsd(SALT_2026.threshold.mfj)} and the cap shrinks toward ${formatUsd(SALT_2026.floor.mfj)}.`,
  },
  {
    question: `When is the ${YEAR} Utah PTET payment due?`,
    answer: `A calendar-year S-Corp or partnership must pay the PTET electronically through Utah's Taxpayer Access Point (TAP), with the SALT Report (TC-75), on or before December 31, ${YEAR}. A filing extension does not extend the payment, and tax paid after December 31 does not count as ${YEAR} PTET. The timely payment is the election, and it cannot be refunded.`,
  },
  {
    question: "What SALT cap applies if I am married filing separately?",
    answer: `For ${YEAR}, married filing separately returns get half of each figure: a ${formatUsd(SALT_2026.baseCap.mfs)} base cap, a phase-out that starts at ${formatUsd(SALT_2026.threshold.mfs)} of modified AGI, and a ${formatUsd(SALT_2026.floor.mfs)} floor. The calculator switches to these figures when you choose Married Filing Separately.`,
  },
  {
    question: "Is this calculator tax advice?",
    answer:
      "No. It is an educational estimate. It does not model the Utah owner credit calculation, the qualified business income deduction, the drop in MAGI that the entity deduction itself causes, the standard deduction comparison, or owners with several entities or states. Use it to see whether the election is worth a closer look, then have the numbers modeled from your actual books before December 31.",
  },
];

export default function UtahPtetCalculatorPage() {
  return (
    <>
      <PageHero
        trail={[
          { name: "Resources", path: "/resources" },
          { name: "PTET & SALT Calculator", path: page.href },
        ]}
        eyebrow={`Free tool for tax year ${YEAR}`}
        title={H1}
        intro={`Estimate your ${YEAR} federal SALT cap, the ${RATE} Utah pass-through entity tax (PTET) your S-Corp or partnership would pay by December 31, and the federal tax the election could save. Built by our Park City team for owners in Park City, Summit County, Wasatch County, Heber City, and the Salt Lake Valley.`}
        answerQuestion={`How much can the Utah PTET election save in ${YEAR}?`}
        answer={`The federal savings equal the PTET that the SALT cap would otherwise block, times your federal bracket. A married Park City S-Corp owner with ${formatUsd(D.passThroughIncome)} of K-1 income and ${formatUsd(D.magi)} of MAGI pays about ${formatUsd(d.ptetTax)} of PTET and saves about ${formatUsd(d.federalSavings)} of federal tax at ${formatRate(D.federalRate)}.`}
        secondaryCta={{ label: `Read the ${YEAR} Utah PTET and SALT guide`, href: guide.href }}
      />

      <Section
        id="calculator"
        heading={`Estimate your ${YEAR} Utah PTET savings`}
        intro="Change any input and the results update instantly. Nothing you enter leaves your browser."
      >
        <UtahPtetCalculator />
        <div
          role="note"
          className="mt-8 max-w-3xl rounded-2xl border border-line bg-stone p-6 leading-relaxed text-muted"
        >
          <p className="font-heading text-lg font-bold text-ink">Educational estimate</p>
          <p className="mt-2">
            This calculator is general information, not tax, legal, or
            accounting advice. It uses {YEAR} federal SALT figures and
            Utah&apos;s {RATE} PTET rate as of December {YEAR}. Your result
            depends on your own facts, so talk with a qualified professional
            before you make or skip a PTET payment.
          </p>
        </div>
      </Section>

      <Section
        id="how-it-works"
        tone="stone"
        heading="How the calculator works"
        intro="Every figure comes from four steps. Here they are, using the calculator's default inputs."
      >
        <Prose>
          <ol className="list-decimal space-y-3 pl-6">
            <li>
              <strong>SALT cap.</strong> The {YEAR} cap is{" "}
              {formatUsd(SALT_2026.baseCap.mfj)} ({formatUsd(SALT_2026.baseCap.mfs)}{" "}
              married filing separately). It falls by 30% of modified AGI above{" "}
              {formatUsd(SALT_2026.threshold.mfj)} ({formatUsd(SALT_2026.threshold.mfs)}{" "}
              separately), but never below {formatUsd(SALT_2026.floor.mfj)} (
              {formatUsd(SALT_2026.floor.mfs)} separately).
            </li>
            <li>
              <strong>PTET amount.</strong> Utah pass-through income times{" "}
              {RATE}, under Utah Code 59-10-1403.2 as amended by {YEAR} S.B. 60
              and H.B. 77.
            </li>
            <li>
              <strong>Deduction without and with the election.</strong> Without
              it, the Utah tax on your K-1 income joins your other state and
              local taxes inside the cap. With it, the entity deducts the PTET
              outside the cap.
            </li>
            <li>
              <strong>Federal savings.</strong> The extra deduction the election
              unlocks, times your marginal federal bracket.
            </li>
          </ol>
        </Prose>
        <div className="mt-8">
          <DataTable
            caption={`Worked example: ${statusLabel(D.filingStatus)}, ${formatUsd(D.magi)} MAGI, ${formatUsd(D.passThroughIncome)} Utah pass-through income, ${formatUsd(D.otherSaltTaxes)} other state and local taxes, ${formatRate(D.federalRate)} federal bracket`}
            columns={["Step", "Formula", "Result"]}
            rows={WORKED_ROWS}
            minWidth="min-w-[48rem]"
          />
        </div>
      </Section>

      <Section
        id="benchmarks"
        heading={`${YEAR} Utah PTET savings benchmarks for Park City and Salt Lake Valley owners`}
        intro={`Pre-calculated estimates for four common owner profiles. Each assumes married filing jointly and ${formatUsd(15_000)} of other state and local taxes.`}
      >
        <DataTable
          caption={`Estimated ${YEAR} Utah PTET payment and federal tax savings by Utah pass-through income`}
          columns={[
            "Utah pass-through income",
            "Assumed MAGI and federal bracket",
            "Allowable SALT cap",
            `Utah PTET at ${RATE}`,
            "Extra federal deduction",
            "Estimated federal savings",
          ]}
          rows={SCENARIO_ROWS}
          minWidth="min-w-[56rem]"
        />
        <Prose>
          <p className="mt-8">
            The pattern is consistent. Below the {formatUsd(SALT_2026.threshold.mfj)}{" "}
            threshold, an owner with modest property tax usually has room under
            the full {formatUsd(SALT_2026.baseCap.mfj)} cap, so the election saves
            little or nothing federally. Past the cliff, the cap drops to the{" "}
            {formatUsd(SALT_2026.floor.mfj)} floor and almost every dollar of
            PTET becomes new deduction: at {formatUsd(SCENARIOS[SCENARIOS.length - 1].inputs.passThroughIncome)}{" "}
            of K-1 income, about {formatUsd(largest.federalSavings)} of federal
            tax.
          </p>
        </Prose>
        <InlineCta text="Your numbers will differ from these benchmarks. We project full-year profit from your books, model the election, and tell you exactly what to pay through TAP before December 31." />
      </Section>

      <SaltCapPtetSection tone="stone" />

      <Section
        id="deadline"
        heading={`The December 31, ${YEAR} PTET payment deadline`}
      >
        <Prose>
          <p>
            Most tax deadlines can be extended. This one cannot. Utah counts
            only PTET remitted on or before the last day of the entity&apos;s
            taxable year, which is December 31, {YEAR} for calendar-year S-Corps
            and partnerships. Payment goes through the Taxpayer Access Point
            (TAP) together with the electronic SALT Report (TC-75), and the
            timely payment is itself the election.
          </p>
          <p>
            Because the payment is irrevocable and cannot be refunded, size it
            from a full-year profit projection, and make sure the business has
            the cash in December. Owners who would otherwise make a fourth
            quarter Utah estimated payment personally can usually shift that
            amount to the entity instead of paying twice.
          </p>
          <p>
            For the full rules, the SALT phase-out table, and the year-end
            compliance calendar, read our{" "}
            <TextLink href={guide.href}>
              {YEAR} Utah small business tax rates, PTET deadline, and SALT cap
              guide
            </TextLink>
            . To have the election modeled and paid on time, see our{" "}
            <TextLink href="/services/tax-planning-preparation">
              Utah tax planning, PTET, and multi-state compliance service
            </TextLink>
            , or the{" "}
            <TextLink href="/services/individual-high-earner-tax">
              high-earner and multi-state individual tax service
            </TextLink>{" "}
            for owners near the SALT cliff. Local owners can also meet us at
            our{" "}
            <TextLink href="/locations/park-city">
              Park City accounting office in Kimball Junction
            </TextLink>
            .
          </p>
        </Prose>
      </Section>

      <Section id="faq" tone="stone" heading="Utah PTET calculator questions">
        <div className="max-w-3xl">
          <FaqSection faqs={FAQS} />
        </div>
      </Section>

      <CtaBanner
        title={`Lock in your ${YEAR} PTET decision before December 31`}
        description="Our Park City team reviews your year-to-date books, projects your income against the SALT phase-out, and confirms the PTET amount to pay through TAP. The review is free, and you keep the written summary."
        href={siteConfig.cta.href}
      />
      <JsonLd
        data={webApplicationSchema({
          path: page.href,
          name: H1,
          description: DESCRIPTION,
          features: [
            `${YEAR} federal SALT cap phase-out above $505,000 of MAGI`,
            `Utah PTET at ${RATE} under Utah Code 59-10-1403.2`,
            "Estimated federal tax savings by marginal bracket",
            "Married filing jointly, single, and married filing separately",
          ],
        })}
      />
    </>
  );
}
