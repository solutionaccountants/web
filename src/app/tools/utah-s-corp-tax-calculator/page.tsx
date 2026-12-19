import type { Metadata } from "next";
import { DataTable } from "@/components/DataTable";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { Prose, TextLink } from "@/components/Prose";
import { Section } from "@/components/Section";
import { UtahSCorpCalculator } from "@/components/UtahSCorpCalculator";
import { CtaBanner } from "@/components/visuals/CtaBanner";
import { FaqSection } from "@/components/visuals/FaqSection";
import { InlineCta } from "@/components/visuals/InlineCta";
import { formatUsd } from "@/lib/ptet";
import {
  calculateSCorp,
  DEFAULT_COMPLIANCE_COST,
  DEFAULT_S_CORP_INPUTS,
  defaultSalaryFor,
  formatSignedUsd,
  PAYROLL_2026,
} from "@/lib/s-corp";
import { webApplicationSchema, type Faq } from "@/lib/schema";
import {
  absoluteUrl,
  getResource,
  getTool,
  siteConfig,
  UTAH_INCOME_TAX,
} from "@/lib/site-config";

const page = getTool("/tools/utah-s-corp-tax-calculator");
const ptetTool = getTool("/tools/utah-ptet-calculator");
const ptetGuide = getResource("/resources/2026-utah-small-business-tax-ptet-guide");

const RATE = UTAH_INCOME_TAX.rate;
const YEAR = PAYROLL_2026.year;
const NEXT_YEAR = YEAR + 1;
const REVIEW = siteConfig.cta.label;
const BRAND = siteConfig.name.replace(/ LLC$/, "");
const WAGE_BASE = formatUsd(PAYROLL_2026.wageBase);
const AMT_SINGLE = formatUsd(PAYROLL_2026.additionalMedicareThreshold.single);
const AMT_MFJ = formatUsd(PAYROLL_2026.additionalMedicareThreshold.mfj);

// Absolute title, so the site name template is not appended.
const TITLE = `${YEAR} Utah S-Corp Tax Savings Calculator | ${BRAND}`;
const H1 = `${YEAR} Utah S-Corp Tax Savings Calculator`;
const DESCRIPTION = `Calculate your ${YEAR} Utah S-Corp self-employment tax savings using Utah's ${RATE} flat rate. Compare LLC vs. S-Corp and book a ${REVIEW}.`;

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

const D = DEFAULT_S_CORP_INPUTS;
const d = calculateSCorp(D);

const ANSWER_SUMMARY = `A Utah LLC should usually elect S-Corp status once net profit is consistently around $80,000 to $100,000 or more. At that level, paying a reasonable W-2 salary and taking the rest as distributions saves more federal self-employment tax than payroll and Form 1120-S costs. Utah's ${RATE} flat income tax stays the same either way, and the election unlocks Utah PTET.`;

const COMPARISON_ROWS = [
  [
    "Federal self-employment tax",
    `15.3% on 92.35% of all net profit up to the ${YEAR} Social Security wage base of ${WAGE_BASE}, then 2.9% Medicare above it, plus 0.9% Additional Medicare Tax above ${AMT_SINGLE} single or ${AMT_MFJ} married filing jointly.`,
    "15.3% FICA only on the owner's reasonable W-2 salary, split between the company and the owner. K-1 distributions carry no self-employment tax.",
  ],
  [
    `Utah ${RATE} flat income tax`,
    `${RATE} of net profit, reported on the owner's Utah TC-40.`,
    `${RATE} of salary plus K-1 income on the owner's TC-40. The S-Corp also files a Utah TC-20S. The rate does not change.`,
  ],
  [
    "Payroll requirements",
    "None for the owner. Owner draws are not wages.",
    "The owner goes on payroll: federal and Utah withholding, quarterly Form 941, Utah withholding and unemployment insurance filings, and a year-end W-2.",
  ],
  [
    "Utah PTET eligibility",
    "Not eligible. A disregarded single-member LLC cannot make the Utah PTET election.",
    `Eligible. The S-Corp can pay the ${RATE} Utah tax through TAP by December 31 and deduct it outside the federal SALT cap.`,
  ],
  [
    "Form 2553 deadlines",
    "Nothing to file. The LLC keeps its default tax status.",
    `Due 2 months and 15 days after the tax year begins: March 15, ${NEXT_YEAR} for a calendar-year ${NEXT_YEAR} election. Late election relief is available under Rev. Proc. 2013-30.`,
  ],
  [
    "Federal business return",
    "Schedule C on the owner's Form 1040.",
    "Form 1120-S with owner K-1s, due March 15 for calendar-year companies.",
  ],
] as const;

// Benchmarks: single filer, 45% salary, default compliance cost.
const BENCHMARKS = [
  { owner: "Kimball Junction consultant", profit: 80_000 },
  { owner: "Heber City contractor", profit: 100_000 },
  { owner: "Park City design studio", profit: 150_000 },
  { owner: "Salt Lake Valley agency", profit: 250_000 },
  { owner: "Summit County medical practice", profit: 400_000 },
] as const;

const BENCHMARK_ROWS = BENCHMARKS.map(({ owner, profit }) => {
  const result = calculateSCorp({
    filingStatus: "single",
    netProfit: profit,
    salary: defaultSalaryFor(profit),
    complianceCost: DEFAULT_COMPLIANCE_COST,
  });
  return [
    `${formatUsd(profit)} (${owner})`,
    formatUsd(result.salary),
    formatUsd(result.seTax),
    formatUsd(result.payrollTax),
    formatSignedUsd(result.netSavings),
  ];
});

const FAQS: readonly Faq[] = [
  {
    question: "What is a reasonable salary for a Utah S-Corp owner?",
    answer:
      "Reasonable compensation is what the business would pay someone else to do your job, based on your duties, hours, experience, and Utah pay data. Many owners land between 35% and 60% of profit, but no percentage is a safe harbor. We document the figure with a reasonable compensation study so it holds up if the IRS asks.",
  },
  {
    question: "At what profit does an S-Corp election make sense in Utah?",
    answer:
      "The election usually becomes clearly worthwhile once net profit holds steady around $80,000 to $100,000 or more. Below that, payroll service, Form 1120-S preparation, and extra bookkeeping can absorb most of the self-employment tax savings, especially when the salary is a large share of profit. Run the calculator with your own salary and costs.",
  },
  {
    question: `Does an S-Corp election lower my Utah income tax in ${YEAR}?`,
    answer: `Not directly. Utah taxes S-Corp profit at the same ${RATE} flat rate it applies to LLC profit, whether it reaches you as salary or K-1 distributions. The Utah benefit is indirect: an S-Corp can make the Utah PTET election, paying the ${RATE} tax at the entity level so it is deducted federally outside the SALT cap.`,
  },
  {
    question: `When is the Form 2553 deadline for a ${NEXT_YEAR} S-Corp election?`,
    answer: `For a calendar-year LLC that wants S-Corp status starting January 1, ${NEXT_YEAR}, Form 2553 is due by March 15, ${NEXT_YEAR}, and it can be filed any time during ${YEAR}. A new business has 2 months and 15 days from the start of its first tax year. A missed deadline may still qualify for Rev. Proc. 2013-30 relief.`,
  },
  {
    question: "Do I need a CPA or accountant to make an S-Corp election in Utah?",
    answer:
      "Not legally. Any owner can file Form 2553 with the IRS. Most owners still get help, because the election only pays off with a defensible salary, working payroll, and clean books for the 1120-S. Whether you hire a Utah CPA or our Park City accounting team, document reasonable compensation before the first paycheck.",
  },
];

export default function UtahSCorpCalculatorPage() {
  return (
    <>
      <PageHero
        trail={[
          { name: "Resources", path: "/resources" },
          { name: "S-Corp Tax Calculator", path: page.href },
        ]}
        eyebrow={`Free tool for ${YEAR} and ${NEXT_YEAR} Utah tax planning`}
        title={H1}
        intro={`Compare ${YEAR} federal self-employment tax as a single-member LLC with S-Corp payroll tax on a reasonable owner salary, net of payroll and Form 1120-S costs. Built by our Park City team for owners in Park City, Kimball Junction, Summit County, Heber City and the Wasatch Back, and the Greater Salt Lake Valley.`}
        answerQuestion={`How much can a Utah S-Corp election save in ${YEAR}?`}
        answer={`An owner with ${formatUsd(D.netProfit)} of net profit pays about ${formatUsd(d.seTax)} of self-employment tax as an LLC. As an S-Corp paying a ${formatUsd(d.salary)} salary, payroll tax falls to about ${formatUsd(d.payrollTax)}, for roughly ${formatUsd(d.netSavings)} of net savings after ${formatUsd(d.complianceCost)} of compliance costs.`}
        secondaryCta={{ label: `Open the ${YEAR} Utah PTET savings calculator`, href: ptetTool.href }}
      />

      <Section
        id="calculator"
        heading={`Estimate your ${YEAR} Utah S-Corp tax savings`}
        intro="Move a slider or type a figure and the results update instantly. The salary follows 45% of profit until you change it."
      >
        <UtahSCorpCalculator />
        <div
          role="note"
          className="mt-8 max-w-3xl rounded-2xl border border-line bg-stone p-6 leading-relaxed text-muted"
        >
          <p className="font-heading text-lg font-bold text-ink">Educational estimate</p>
          <p className="mt-2">
            Estimates are for educational planning only and do not constitute
            tax advice. Schedule a {REVIEW} for a personalized reasonable
            compensation study. Figures use the {YEAR} Social Security wage
            base of {WAGE_BASE} and Utah&apos;s {RATE} flat rate as of
            December {YEAR}.
          </p>
        </div>
      </Section>

      <Section
        id="when-to-elect"
        tone="stone"
        heading="When should a Utah LLC elect S-Corp status?"
      >
        <div className="max-w-3xl rounded-2xl border border-l-4 border-line border-l-accent bg-paper p-6 shadow-sm">
          <p className="text-lg leading-relaxed text-ink">{ANSWER_SUMMARY}</p>
        </div>
        <Prose>
          <p className="mt-8">
            The savings come from one rule. As a single-member LLC, every
            dollar of profit is subject to self-employment tax. As an S-Corp,
            only the salary carries payroll tax, and the remaining profit
            reaches you as K-1 distributions. The salary has to be reasonable
            for the work you do, which is why the reasonable salary input
            matters more than any other number in the calculator.
          </p>
        </Prose>
      </Section>

      <Section
        id="llc-vs-s-corp"
        heading={`Utah LLC vs. S-Corp in ${YEAR}`}
        intro="How the same Utah business is taxed and administered under each status."
      >
        <DataTable
          caption={`Utah LLC vs. S-Corp in ${YEAR}`}
          columns={["Topic", "Single-member LLC (default status)", "LLC taxed as an S-Corp"]}
          rows={COMPARISON_ROWS}
          minWidth="min-w-[52rem]"
        />
      </Section>

      <Section
        id="benchmarks"
        tone="stone"
        heading={`${YEAR} Utah S-Corp tax savings benchmarks`}
        intro={`Pre-calculated estimates for five owner profiles. Each assumes a single filer, a salary of 45% of profit, and ${formatUsd(DEFAULT_COMPLIANCE_COST)} of yearly compliance costs.`}
      >
        <DataTable
          caption={`Estimated ${YEAR} self-employment tax savings from an S-Corp election by net profit`}
          columns={[
            "Net business profit",
            "Owner salary (45%)",
            "LLC self-employment tax",
            "S-Corp payroll tax",
            "Net estimated savings",
          ]}
          rows={BENCHMARK_ROWS}
          minWidth="min-w-[52rem]"
        />
        <Prose>
          <p className="mt-8">
            Savings grow with profit, then flatten. Once net self-employment
            income passes the {WAGE_BASE} wage base, the LLC stops paying the
            12.4% Social Security portion on the excess, so each extra dollar
            of profit saves only the 2.9% Medicare portion. Higher earners
            usually gain more from pairing the S-Corp with the Utah PTET
            election than from the payroll tax savings alone.
          </p>
        </Prose>
        <InlineCta text="Your salary and costs will differ from these benchmarks. We set a documented reasonable salary from your books and Utah pay data, then show the savings on your real numbers." />
      </Section>

      <Section
        id="form-2553-deadlines"
        heading={`${YEAR} and ${NEXT_YEAR} Form 2553 deadlines and late election relief`}
        intro="An LLC becomes an S-Corp by filing IRS Form 2553. Utah follows the federal election, so there is no separate Utah form."
      >
        <Prose>
          <h3>{YEAR} tax year</h3>
          <p>
            For a calendar-year LLC to be taxed as an S-Corp from January 1,{" "}
            {YEAR}, Form 2553 was due March 16, {YEAR}, because March 15 fell
            on a Sunday. If you meant to elect for {YEAR} and missed that date,
            late election relief below may still make {YEAR} your first S-Corp
            year.
          </p>
          <h3>{NEXT_YEAR} tax year</h3>
          <p>
            For S-Corp status from January 1, {NEXT_YEAR}, file Form 2553 any
            time during {YEAR}, or by March 15, {NEXT_YEAR} at the latest.
            Filing before year end lets payroll start with the first January
            paycheck, so the reasonable salary is paid evenly through{" "}
            {NEXT_YEAR}. A business that starts in {NEXT_YEAR} has 2 months and
            15 days from the start of its first tax year. An LLC that files
            Form 2553 is treated as electing corporate status at the same
            time, so it does not also need Form 8832.
          </p>
          <h3>Late election relief under Rev. Proc. 2013-30</h3>
          <p>
            The IRS grants relief for a late Form 2553 when the business
            intended to be an S-Corp from the requested date, the only problem
            is that the form was late, there is reasonable cause, and the
            request is made within 3 years and 75 days of the intended
            effective date. The form is marked &ldquo;FILED PURSUANT TO REV.
            PROC. 2013-30&rdquo; at the top and includes a reasonable cause
            statement signed under penalties of perjury. Owners must report
            their income consistently with S-Corp status for every affected
            year.
          </p>
          <p>
            To plan the election alongside the year-end PTET payment, read
            our{" "}
            <TextLink href={ptetGuide.href}>
              {YEAR} Utah small business tax rates, PTET deadline, and SALT cap
              guide
            </TextLink>
            .
          </p>
        </Prose>
      </Section>

      <Section id="faq" tone="stone" heading="Utah S-Corp calculator questions">
        <div className="max-w-3xl">
          <FaqSection faqs={FAQS} />
        </div>
      </Section>

      <Section id="next-steps" heading={`${NEXT_YEAR} Utah tax planning for S-Corps`}>
        <Prose>
          <p>
            An S-Corp election works best as part of a full plan. If your
            S-Corp profit is high enough to push you past the SALT cap, run
            the{" "}
            <TextLink href={ptetTool.href}>{ptetTool.label}</TextLink> next.
            A reasonable salary and a clean 1120-S both depend on accurate
            books, which our{" "}
            <TextLink href="/services/bookkeeping">
              monthly bookkeeping and financial reporting service
            </TextLink>{" "}
            delivers each month, and our{" "}
            <TextLink href="/services/payroll-compliance">
              payroll and compliance service
            </TextLink>{" "}
            runs the owner salary on schedule. See flat monthly fees for both
            on our{" "}
            <TextLink href="/pricing">
              transparent accounting and tax pricing page
            </TextLink>
            , or{" "}
            <TextLink href={siteConfig.cta.href}>
              request a {REVIEW} for your S-Corp election
            </TextLink>
            .
          </p>
        </Prose>
      </Section>

      <CtaBanner
        title={`Find out if an S-Corp election pays for your business in ${NEXT_YEAR}`}
        description="Our Park City team reviews your books and last return, sets a documented reasonable salary, and confirms the Form 2553 timing. The review is free, and you keep the written summary."
        label={`Schedule Your ${REVIEW}`}
        href={siteConfig.cta.href}
      />
      <JsonLd
        data={webApplicationSchema({
          path: page.href,
          name: H1,
          description: DESCRIPTION,
          features: [
            `${YEAR} self-employment tax with the ${WAGE_BASE} Social Security wage base`,
            "S-Corp payroll tax on a reasonable owner salary",
            "0.9% Additional Medicare Tax by filing status",
            `Utah ${RATE} flat income tax and PTET eligibility note`,
            "Net savings after payroll and Form 1120-S costs",
          ],
        })}
      />
    </>
  );
}
