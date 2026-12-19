import type { Metadata } from "next";
import { DataTable } from "@/components/DataTable";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { Prose, TextLink } from "@/components/Prose";
import { SaltCapPtetSection } from "@/components/SaltCapPtetSection";
import { Section } from "@/components/Section";
import { CtaBanner } from "@/components/visuals/CtaBanner";
import { FaqSection } from "@/components/visuals/FaqSection";
import { InlineCta } from "@/components/visuals/InlineCta";
import { articleSchema, type Faq } from "@/lib/schema";
import {
  absoluteUrl,
  getResource,
  siteConfig,
  UTAH_INCOME_TAX,
} from "@/lib/site-config";

const page = getResource("/resources/2026-utah-small-business-tax-ptet-guide");
const [mainGuide] = siteConfig.resources;

const RATE = UTAH_INCOME_TAX.rate;
const YEAR = UTAH_INCOME_TAX.year;
// Absolute title, 50 to 60 characters, so the site name template is not appended.
const TITLE = `${YEAR} Utah Small Business Tax Rates, PTET & SALT Guide`;
const FULL_TITLE = `${YEAR} Utah Small Business Tax Rates, PTET Election Deadline & SALT Cap Phase-Out`;
// 145 to 158 characters.
const DESCRIPTION = `${YEAR} Utah tax data: the ${RATE} flat rate, the HB 77 PTET election and its December 31 TAP deadline, and the $505,000 SALT cap cliff for Park City S-Corps.`;

// Real dates for the Article schema. Update dateModified when figures change.
const DATE_PUBLISHED = "2026-12-18";
const DATE_MODIFIED = "2026-12-18";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: absoluteUrl(page.href) },
  openGraph: {
    type: "article",
    url: absoluteUrl(page.href),
    siteName: siteConfig.name,
    title: TITLE,
    description: DESCRIPTION,
    publishedTime: DATE_PUBLISHED,
    modifiedTime: DATE_MODIFIED,
  },
};

const KEY_FIGURES = [
  { figure: RATE, label: `Utah flat income tax rate for ${YEAR}, individuals and corporations` },
  { figure: "Dec 31, 2026", label: "PTET payment deadline for calendar-year entities, paid through TAP" },
  { figure: "$505,000", label: "Modified AGI where the federal SALT cap starts to shrink" },
  { figure: "$40,400", label: `Federal SALT cap for ${YEAR} before the phase-out` },
] as const;

const TOC = [
  { id: "utah-rate-history", label: "Utah income tax rate history, 2023 to 2026" },
  { id: "salt-cliff", label: "The 2026 SALT cap phase-out and the $505,000 cliff" },
  { id: "salt-cap-ptet", label: "How the $40,000 SALT cap affects Utah PTET elections" },
  { id: "ptet-rules", label: "Utah PTET election rules after H.B. 77" },
  { id: "illustrative-math", label: "Illustrative math for a Park City S-Corp" },
  { id: "compliance-calendar", label: "2026 federal and Utah compliance calendar" },
  { id: "planning-checklist", label: "Park City S-Corp tax planning checklist" },
  { id: "sources", label: "Key sources and official references" },
  { id: "faq", label: "Frequently asked questions" },
] as const;

// Table (a): Utah's rate cuts. One rate for every taxpayer and income level.
const RATE_HISTORY_ROWS = [
  ["2023", "4.65%", "Individuals, corporations, and the PTET election", "2023 H.B. 54"],
  ["2024", "4.55%", "Individuals, corporations, and the PTET election", "2024 H.B. 106"],
  ["2025", "4.50%", "Individuals, corporations, and the PTET election", "2025 H.B. 106"],
  [
    "2026",
    RATE,
    "Individuals, corporations, and the PTET election, with no separate bracket for high incomes",
    "2026 S.B. 60, retroactive to January 1, 2026",
  ],
] as const;

// Table (b): cap = $40,400 less 30% of MAGI above $505,000, never below $10,000.
const SALT_ROWS = [
  ["$480,000", "$0", "$40,400"],
  ["$505,000 (phase-out starts; $252,500 for married filing separately)", "$0", "$40,400"],
  ["$550,000", "$13,500", "$26,900"],
  ["$605,000", "$30,000", "$10,400"],
  ["$606,334 and above", "$30,400 (capped)", "$10,000 floor ($5,000 for married filing separately)"],
] as const;

// Table (c): Utah Code 59-10-1403.2 as amended by 2026 H.B. 77.
const PTET_ROWS = [
  [
    "Rate",
    `${RATE} of the entity's voluntary taxable income, the same rate as the individual income tax (Utah Code 59-10-1403.2).`,
  ],
  [
    "Sunset status",
    "Extended indefinitely. 2026 H.B. 77 struck the language that limited the election to taxable years beginning on or before December 31, 2025, so it continues for 2026 and later years.",
  ],
  [
    "Who can elect",
    "Pass-through entities that are not disregarded: S-Corps, partnerships, and LLCs taxed as either. A single-member LLC taxed as a sole proprietor cannot elect.",
  ],
  [
    "Owner credit carryforward",
    "Up to 10 years for any owner credit that exceeds Utah tax for the year, extended from 5 years by 2025 legislation. Carrybacks are not allowed.",
  ],
  [
    "Payment deadline",
    "On or before the last day of the entity's taxable year: December 31, 2026 for calendar-year entities. A filing extension does not extend it, and amounts paid after it do not count as PTET.",
  ],
  [
    "How to pay",
    "Electronically through Utah's Taxpayer Access Point (TAP) at tap.tax.utah.gov, together with the electronic SALT Report (TC-75).",
  ],
  [
    "Reversal",
    "A timely payment is an irrevocable election for that year and is not refundable.",
  ],
  [
    "Illustrative math",
    `$200,000 of Utah pass-through income times ${RATE} is $8,900 of entity-level tax. It reduces federal K-1 income directly, outside the individual SALT cap.`,
  ],
] as const;

// Worked example: MFJ owners, $600,000 S-Corp profit, $20,000 other income.
// PTET = 600,000 x 0.0445 = 26,700. MAGI falls to 593,300.
// Cap after PTET = 40,400 - 0.30 x (593,300 - 505,000) = 13,910.
// Federal effect at an assumed 35% bracket = 26,700 x 0.35 = 9,345.
const EXAMPLE_ROWS = [
  ["S-Corp profit on the owners' K-1", "$600,000", "$573,300"],
  [`Utah tax paid by the entity at ${RATE}`, "$0", "$26,700"],
  ["Modified AGI (with $20,000 of other income)", "$620,000", "$593,300"],
  ["Allowable personal SALT cap", "$10,000 (floor)", "$13,910"],
  [
    "Where the Utah income tax is deducted",
    "On the personal return, inside the $10,000 cap shared with property tax",
    "By the entity, outside the personal cap",
  ],
  [
    "Estimated federal tax effect at an assumed 35% bracket",
    "Baseline",
    "About $9,345 less federal tax",
  ],
] as const;

// Table (d). Jan 31, 2027 is a Sunday, so 1099-NEC moves to Feb 1. Utah
// TC-20S and TC-65 follow the fourth-month rule, so they share April 15.
const CALENDAR_ROWS = [
  [
    "December 31, 2026",
    "Utah PTET payment through TAP, with the SALT Report (TC-75), for calendar-year S-Corps and partnerships. Also the placed-in-service deadline for 2026 Section 179 expensing (up to $2,560,000) and 100% bonus depreciation.",
    "Calendar-year S-Corps, partnerships, and any business buying equipment",
  ],
  [
    "February 1, 2027",
    "2026 Form 1099-NEC due to recipients and to the IRS. The reporting threshold is $2,000 for payments made in 2026, up from $600.",
    "Any business that paid contractors",
  ],
  [
    "March 15, 2027",
    "Federal Form 1120-S and Form 1065 returns, or a federal extension, for calendar-year entities.",
    "S-Corps and partnerships",
  ],
  [
    "April 15, 2027",
    "Individual Form 1040 and Utah TC-40. Utah TC-20S (S-Corp) and TC-65 (partnership) returns are also due this day for calendar-year entities.",
    "Owners, S-Corps, and partnerships",
  ],
] as const;

const FAQS: readonly Faq[] = [
  {
    question: "Does the Utah PTET election still exist after 2025?",
    answer:
      "Yes. The election originally applied only to taxable years beginning on or before December 31, 2025. 2026 H.B. 77 removed that end date, so S-Corps and partnerships can elect for 2026 and later years unless the Legislature changes the law again.",
  },
  {
    question: "What is the Utah PTET payment deadline for 2026?",
    answer:
      "The tax must be paid on or before the last day of the entity's taxable year, which is December 31, 2026 for a calendar-year S-Corp or partnership. Payment is made electronically through Taxpayer Access Point (TAP) with the SALT Report (TC-75). An extension to file the return does not extend this date, and late payments do not count as PTET.",
  },
  {
    question: "At what income does the 2026 SALT cap start to phase out?",
    answer:
      "The $40,400 federal SALT cap begins to shrink once modified adjusted gross income passes $505,000, or $252,500 for married filing separately. It falls by 30 cents for each dollar above the threshold until it reaches the $10,000 floor at about $606,333.",
  },
  {
    question: "Is Utah's 4.45% rate the same for corporations and high earners?",
    answer: `Yes. Under 2026 S.B. 60, Utah taxes individuals, C corporations, and electing pass-through entities at the same flat ${RATE}. Utah has no separate bracket for incomes above $1 million.`,
  },
  {
    question: "Does the SALT phase-out matter if I take the standard deduction?",
    answer:
      "Usually not. The SALT cap only limits itemized deductions. Owners whose itemized deductions would be smaller than the standard deduction are not affected by the cap or the phase-out, although the PTET entity deduction can still lower their federal taxable income.",
  },
];

export default function UtahPtetSaltGuide2026Page() {
  return (
    <>
      <PageHero
        trail={[
          { name: "Resources", path: "/resources" },
          { name: `${YEAR} PTET & SALT Guide`, path: page.href },
        ]}
        eyebrow={`Tax data for ${YEAR}`}
        title={FULL_TITLE}
        intro={`For ${YEAR}, Utah taxes income at a flat ${RATE}, down from 4.50%, and H.B. 77 made the PTET election permanent. The federal SALT cap is $40,400 but shrinks by 30% of MAGI above $505,000, to a $10,000 floor. Electing PTET and paying through TAP by December 31 moves Utah tax outside that cap, lowering federal tax for owners at the cap.`}
        answerQuestion={`What changed for Utah small business taxes in ${YEAR}?`}
        answer={`S.B. 60 cut Utah's flat rate from 4.50% to ${RATE}, retroactive to January 1, ${YEAR}. H.B. 77 removed the 2025 end date on the PTET election. Owners whose income sits between $505,000 and $606,333 lose 30 cents of SALT deduction for each extra dollar, which makes the entity-level PTET deduction more valuable.`}
        cta={{ label: "Book Your Free Tax and Books Review", href: siteConfig.cta.href }}
      />

      <Section
        id="overview"
        heading={`${YEAR} figures at a glance`}
        intro={`Prepared by the Utah CPAs on our Park City team for owners in Park City, Summit County, Wasatch County, Heber City, and the Salt Lake Valley. Last reviewed December ${YEAR}.`}
      >
        <dl className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {KEY_FIGURES.map((item) => (
            <div
              key={item.label}
              className="flex flex-col rounded-2xl border border-t-4 border-line border-t-accent bg-stone p-6"
            >
              <dt className="text-sm leading-relaxed text-muted">{item.label}</dt>
              <dd className="order-first mb-2 font-heading text-3xl font-bold text-ink">
                {item.figure}
              </dd>
            </div>
          ))}
        </dl>
        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          <nav aria-label="Guide sections">
            <ol className="list-decimal space-y-2 pl-6 marker:font-bold marker:text-accent">
              {TOC.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="inline-flex min-h-8 items-center font-semibold text-ink underline decoration-accent decoration-2 underline-offset-4 hover:text-accent"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <div
            role="note"
            className="rounded-2xl border border-line bg-stone p-6 leading-relaxed text-muted"
          >
            <p className="font-heading text-lg font-bold text-ink">Informational only</p>
            <p className="mt-2">
              This page is general information, not tax, legal, or accounting
              advice. Figures reflect Utah and federal law as of December{" "}
              {YEAR}. Your result depends on your own facts, so talk with a
              qualified professional before you act.
            </p>
          </div>
        </div>
      </Section>

      <Section
        id="utah-rate-history"
        tone="stone"
        heading="Utah income tax rate history, 2023 to 2026"
        intro={`Utah has cut its flat rate four years in a row. The ${YEAR} rate is ${RATE} for individuals and corporations alike.`}
      >
        <Prose>
          <p>
            Utah uses one flat income tax rate for everyone. The same
            percentage applies to wages, S-Corp and partnership profit, capital
            gains, C corporation income, and the pass-through entity tax.
            There is no separate millionaire bracket and no local income tax,
            so a Park City owner with $2 million of income pays the same Utah
            rate as one with $80,000.
          </p>
          <p>
            In {YEAR}, the Legislature passed S.B. 60, which lowered the rate
            from 4.50% to {RATE} and made the change retroactive to January 1,{" "}
            {YEAR}. Because the cut applies to the whole year, owners who based
            their estimated payments on 4.50% may have paid slightly more than
            they owe, and the difference comes back on the return.
          </p>
        </Prose>
        <div className="mt-8">
          <DataTable
            caption="Utah flat income tax rate by tax year, 2023 to 2026"
            columns={["Tax year", "Utah rate", "Applies to", "Law that set the rate"]}
            rows={RATE_HISTORY_ROWS}
            minWidth="min-w-[48rem]"
          />
        </div>
        <Prose>
          <p className="mt-8">
            What a 0.05 point cut is worth: on $500,000 of Utah taxable income,
            moving from 4.50% to {RATE} saves $250. The rate cut is helpful but
            small. For most profitable owners, the bigger {YEAR} decisions are
            the PTET election and how the federal SALT phase-out interacts
            with it.
          </p>
        </Prose>
      </Section>

      <Section
        id="salt-cliff"
        heading={`The ${YEAR} SALT cap phase-out: the $505,000 cliff`}
        intro="The federal cap on state and local tax deductions is $40,400 for 2026, but it shrinks quickly for higher incomes."
      >
        <Prose>
          <p>
            Federal law caps the itemized deduction for state and local taxes
            (SALT), which includes Utah income tax and Summit County or Wasatch
            County property tax. For {YEAR}, the cap is $40,400 for single and
            married filing jointly returns, and $20,200 for married filing
            separately. Once modified adjusted gross income (MAGI) passes
            $505,000, the cap is reduced by 30% of the excess, but never below
            $10,000.
          </p>
        </Prose>
        <div className="mt-8">
          <DataTable
            caption={`${YEAR} federal SALT cap by modified AGI, single and married filing jointly`}
            columns={["Modified AGI", "Reduction (30% of MAGI above $505,000)", "Allowable SALT cap"]}
            rows={SALT_ROWS}
          />
        </div>
        <div
          role="note"
          className="mt-8 max-w-3xl rounded-2xl border border-l-4 border-line border-l-accent bg-stone p-6 leading-relaxed text-ink"
        >
          <p>
            <strong>The cliff in one sentence.</strong> Between $505,000 and
            $606,333 of MAGI, each additional dollar of income cuts your SALT
            deduction by 30 cents, until the cap reaches the $10,000 floor.
          </p>
        </div>
        <Prose>
          <h3>Why the cliff raises your real marginal rate</h3>
          <p>
            If your state and local taxes already exceed the cap, each extra
            dollar of income in the phase-out band costs you twice: tax on the
            dollar itself, and tax on the 30 cents of deduction you lose. In a
            35% federal bracket, the lost deduction adds about 10.5 cents of
            federal tax per dollar, for an effective federal marginal rate near
            45.5% across that $101,333 band. Above about $606,333, the floor
            applies and the extra cost stops.
          </p>
          <h3>Who in Park City lands in the band</h3>
          <p>
            Business owners with a strong year, a large capital gain, or a sale
            of a rental property often cross $505,000 for a single year. Park
            City property tax bills alone can approach or exceed $10,000, which
            means many owners in the band are already above the floor before
            any Utah income tax is counted. Timing income, retirement
            contributions, and the PTET election can all move MAGI.
          </p>
        </Prose>
      </Section>

      <SaltCapPtetSection tone="stone" />

      <Section
        id="ptet-rules"
        heading="Utah PTET election rules for 2026 after H.B. 77"
        intro="The pass-through entity tax lets an S-Corp or partnership pay Utah income tax at the entity level, where the federal SALT cap does not apply."
      >
        <Prose>
          <p>
            Utah created the PTET election in 2022 as a response to the federal
            SALT cap. The entity pays Utah tax on its owners&apos; share of
            income, deducts that tax as a business expense on the federal
            return, and each owner claims a Utah credit for the tax paid on
            their behalf. The original law ended the election after taxable
            years beginning in 2025. In {YEAR}, H.B. 77 removed that end date.
          </p>
        </Prose>
        <div className="mt-8">
          <DataTable
            caption={`Utah pass-through entity tax (PTET) election rules for ${YEAR}`}
            columns={["Rule", `What applies for ${YEAR}`]}
            rows={PTET_ROWS}
          />
        </div>
        <Prose>
          <h3>The December 31 rule is strict</h3>
          <p>
            Most tax deadlines can be extended. This one cannot. The statute
            counts only tax remitted on or before the last day of the
            entity&apos;s taxable year, so a calendar-year S-Corp that pays on
            January 2, 2027 has not made a {YEAR} PTET payment. Because the
            payment is also the election, and a timely payment cannot be
            refunded, the decision has to be modeled in November and early
            December, using a projection of full-year profit.
          </p>
          <h3>Cash matters as much as tax</h3>
          <p>
            The entity has to have the cash on hand in December. For an S-Corp
            with $600,000 of profit, that is $26,700 leaving the business
            account before year-end. Owners who would otherwise make a fourth
            quarter Utah estimated payment personally can usually shift that
            amount to the entity instead of paying twice.
          </p>
        </Prose>
        <InlineCta text="Not sure whether a PTET payment makes sense before December 31? We project your full-year profit, model the SALT phase-out, and tell you what to pay through TAP." />
      </Section>

      <Section
        id="illustrative-math"
        tone="stone"
        heading="Illustrative math: PTET for a Park City S-Corp above the cliff"
        intro="A simplified example with round numbers. It shows the mechanics, not your result."
      >
        <Prose>
          <p>
            Assume a married couple filing jointly owns one Utah S-Corp with
            $600,000 of profit, has $20,000 of other income, pays $9,000 of
            Park City property tax, and is in a 35% federal bracket. Without
            the election, their MAGI is $620,000, which is past the cliff, so
            their SALT cap is the $10,000 floor and their Utah income tax adds
            nothing to their federal deduction.
          </p>
        </Prose>
        <div className="mt-8">
          <DataTable
            caption="Illustrative 2026 comparison for married owners of a Utah S-Corp with $600,000 of profit, with and without the PTET election"
            columns={["Item", "Owners pay Utah tax personally", "Entity elects PTET"]}
            rows={EXAMPLE_ROWS}
            minWidth="min-w-[48rem]"
          />
        </div>
        <Prose>
          <p className="mt-8">
            With the election, the S-Corp pays $26,700 ($600,000 times{" "}
            {RATE}) and deducts it, so the owners&apos; K-1 income and MAGI
            both fall by $26,700. At 35%, that is about $9,345 less federal
            tax. Utah tax is roughly unchanged, because the owners claim a
            credit for what the entity paid.
          </p>
          <p>
            The lower MAGI also pulls the couple back into the phase-out band,
            where their personal SALT cap rises from $10,000 to $13,910. In
            this example their remaining personal SALT (mostly the $9,000
            property tax) stays under $10,000 either way, so the higher cap
            adds little. Owners with larger property tax bills, or several
            Utah and out-of-state properties, can see a further benefit.
          </p>
          <p>
            This is an illustration only. It ignores Utah&apos;s own addition
            and credit calculations, the qualified business income deduction,
            and other items that affect real returns. To run the same math on
            your own filing status, income, and bracket, use our free{" "}
            <TextLink href="/tools/utah-ptet-calculator">
              2026 Utah PTET and SALT cap savings calculator
            </TextLink>
            .
          </p>
        </Prose>
      </Section>

      <Section
        id="compliance-calendar"
        heading="Key 2026 federal and Utah small business compliance calendar"
        intro="The dates that matter most for closing tax year 2026, for calendar-year businesses."
      >
        <DataTable
          caption="Key 2026 federal and Utah small business tax deadlines, December 31, 2026 to April 15, 2027"
          columns={["Date", "What is due", "Who it applies to"]}
          rows={CALENDAR_ROWS}
          minWidth="min-w-[48rem]"
        />
        <Prose>
          <p className="mt-8">
            Two of these dates cannot be fixed later. A PTET payment made after
            December 31 does not count for 2026, and equipment that is ordered
            but not placed in service by December 31 does not qualify for 2026
            Section 179 expensing or bonus depreciation. Cash-basis entities
            also deduct the PTET payment in the year they pay it, which is one
            more reason to pay in December. Accurate books make all of this
            easier: if your QuickBooks or Xero file is behind, our{" "}
            <TextLink href="/services/bookkeeping-cleanup">
              QuickBooks and Xero bookkeeping cleanup service
            </TextLink>{" "}
            can bring it current before year-end.
          </p>
        </Prose>
      </Section>

      <Section
        id="planning-checklist"
        tone="stone"
        heading="Park City S-Corp tax planning checklist for 2026"
      >
        <Prose>
          <ol className="list-decimal space-y-3 pl-6">
            <li>
              <strong>Close the books through November.</strong> A reliable
              year-to-date profit figure is the starting point for every
              decision below.
            </li>
            <li>
              <strong>Project full-year MAGI.</strong> Include K-1 income,
              capital gains, and any property sale, then see where you land
              against $505,000 and $606,333.
            </li>
            <li>
              <strong>Model PTET with and without the election.</strong> Compare
              federal tax, Utah tax, and cash, using your actual bracket.
            </li>
            <li>
              <strong>Confirm the owner salary.</strong> A reasonable W-2
              salary supports the S-Corp election and changes how much profit
              flows to the K-1. Test it in our{" "}
              <TextLink href="/tools/utah-s-corp-tax-calculator">
                2026 Utah S-Corp tax savings calculator
              </TextLink>
              .
            </li>
            <li>
              <strong>Pay through TAP before December 31.</strong> Leave time
              for the payment to clear, and file the electronic SALT Report
              (TC-75).
            </li>
          </ol>
          <p>
            Our{" "}
            <TextLink href="/services/tax-planning-preparation">
              Utah tax planning and preparation service
            </TextLink>{" "}
            runs this checklist for S-Corp and partnership clients, and the{" "}
            <TextLink href="/services/individual-high-earner-tax">
              high earner individual tax service
            </TextLink>{" "}
            covers owners near the SALT cliff. For the broader picture, read
            the{" "}
            <TextLink href={mainGuide.href}>{mainGuide.label}</TextLink>, or see
            how we work with owners through our{" "}
            <TextLink href="/locations/park-city">
              Park City accounting office
            </TextLink>
            . Monthly packages are listed on our{" "}
            <TextLink href="/pricing">
              accounting and tax planning pricing page
            </TextLink>
            , and you can{" "}
            <TextLink href={siteConfig.cta.href}>
              book a free tax and books review
            </TextLink>{" "}
            to have this checklist run on your own numbers.
          </p>
        </Prose>
      </Section>

      <Section
        id="sources"
        heading="Key sources and official references"
        intro="Utah figures come from the enrolled bills, the Utah Code, and the Utah State Tax Commission. Federal figures come from the Internal Revenue Code and IRS guidance for 2026."
      >
        <Prose>
          <ul className="list-disc space-y-3 pl-6">
            <li>
              <TextLink href="https://le.utah.gov/Session/2026/bills/enrolled/SB0060.pdf">
                2026 S.B. 60 enrolled text (Utah income tax rate cut)
              </TextLink>
            </li>
            <li>
              <TextLink href="https://le.utah.gov/Session/2026/bills/enrolled/HB0077.pdf">
                2026 H.B. 77 enrolled text (PTET end date removed)
              </TextLink>
            </li>
            <li>
              <TextLink href="https://le.utah.gov/xcode/Title59/Chapter10/C59-10-S1403.2_2026050620260506.html">
                Utah Code 59-10-1403.2 (pass-through entity tax election)
              </TextLink>
            </li>
            <li>
              <TextLink href="https://tax.utah.gov/training/salt-faq">
                Utah State Tax Commission SALT report questions and answers
              </TextLink>
            </li>
            <li>
              <TextLink href="https://files.tax.utah.gov/tax/forms/current/tc-20sinst.pdf">
                Utah TC-20S instructions (PTET credit carryforward)
              </TextLink>
            </li>
            <li>
              <TextLink href="https://tap.tax.utah.gov">
                Utah Taxpayer Access Point (TAP), where PTET is paid
              </TextLink>
            </li>
            <li>
              <TextLink href="https://www.irs.gov/irb/2025-45_IRB">
                IRS Internal Revenue Bulletin 2025-45, with Rev. Proc. 2025-32
                (2026 inflation adjustments, including Section 179)
              </TextLink>
            </li>
            <li>
              <TextLink href="https://www.irs.gov/newsroom/one-big-beautiful-bill-provisions">
                IRS guidance on the One Big Beautiful Bill provisions (SALT cap,
                bonus depreciation, and the $2,000 Form 1099 threshold)
              </TextLink>
            </li>
          </ul>
          <p>
            Federal SALT figures are the {YEAR} amounts under Internal Revenue
            Code section 164(b): a $40,400 cap, a $505,000 MAGI threshold, a
            30% reduction, and a $10,000 floor. The cap is scheduled to return
            to $10,000 for 2030.
          </p>
        </Prose>
      </Section>

      <Section id="faq" tone="stone" heading="Frequently asked questions">
        <div className="max-w-3xl">
          <FaqSection faqs={FAQS} />
        </div>
      </Section>

      <CtaBanner
        title={`Decide on your ${YEAR} PTET payment before December 31`}
        description="Our Park City team reviews your year-to-date books, projects your income against the SALT phase-out, and shows whether the PTET election saves you money. The review is free, and you keep the written summary."
        href={siteConfig.cta.href}
      />
      <JsonLd
        data={articleSchema({
          path: page.href,
          headline: FULL_TITLE,
          description: DESCRIPTION,
          datePublished: DATE_PUBLISHED,
          dateModified: DATE_MODIFIED,
        })}
      />
    </>
  );
}
