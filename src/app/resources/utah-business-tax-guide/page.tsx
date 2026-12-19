import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { ItemList } from "@/components/ItemList";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { CtaBanner } from "@/components/visuals/CtaBanner";
import { FaqSection } from "@/components/visuals/FaqSection";
import { ArrowRightIcon } from "@/components/visuals/icons";
import { articleSchema, type Faq } from "@/lib/schema";
import { absoluteUrl, siteConfig, UTAH_INCOME_TAX } from "@/lib/site-config";

const [guide] = siteConfig.resources;
const TITLE = `${UTAH_INCOME_TAX.year} Utah Small Business Tax & Bookkeeping Guide`;
const FULL_TITLE = `${UTAH_INCOME_TAX.year} Utah Small Business Tax & Bookkeeping Guide for Park City & Salt Lake Owners`;
const DESCRIPTION = `Plain answers on Utah's ${UTAH_INCOME_TAX.rate} flat income tax, the PTET election, S-Corp versus LLC, estimated tax dates, and QuickBooks or Xero cleanup, from a Park City accounting team.`;
const RATE = UTAH_INCOME_TAX.rate;
const YEAR = UTAH_INCOME_TAX.year;

// Real dates for the Article schema. Update dateModified when the guide is revised.
const DATE_PUBLISHED = "2026-12-15";
const DATE_MODIFIED = "2026-12-15";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: absoluteUrl(guide.href) },
  openGraph: {
    type: "article",
    url: absoluteUrl(guide.href),
    siteName: siteConfig.name,
    title: `${TITLE} | ${siteConfig.name}`,
    description: DESCRIPTION,
    publishedTime: DATE_PUBLISHED,
    modifiedTime: DATE_MODIFIED,
  },
};

const TOC = [
  { id: "utah-income-tax-rate", label: `Utah's ${RATE} flat income tax` },
  { id: "ptet", label: "The Utah PTET election" },
  { id: "s-corp-vs-llc", label: "S-Corp vs. LLC in Utah" },
  { id: "tax-calendar", label: "Estimated tax and year-end calendar" },
  { id: "cleanup-signs", label: "Five signs your books need a cleanup" },
  { id: "faq", label: "Frequently asked questions" },
] as const;

interface PtetFit {
  title: string;
  points: readonly string[];
}

const PTET_FIT: readonly PtetFit[] = [
  {
    title: "Usually worth modeling",
    points: [
      "S-Corp and partnership owners whose state and local tax already reaches the federal cap",
      "Owners with large Utah profit and a high federal bracket",
      "Entities with enough cash to pay the tax before December 31",
    ],
  },
  {
    title: "Often not worth it, or not allowed",
    points: [
      "Single-member LLCs taxed as sole proprietors, which cannot elect",
      "Owners whose personal deductions are still under the cap",
      "Entities that would be short on cash in the fourth quarter",
    ],
  },
];

interface CompareRow {
  topic: string;
  llc: string;
  scorp: string;
}

const COMPARE_ROWS: readonly CompareRow[] = [
  {
    topic: "How the owner is paid",
    llc: "Takes draws. All net profit is earned income.",
    scorp: "Takes a W-2 salary through payroll, plus distributions.",
  },
  {
    topic: "Self-employment tax",
    llc: "Owed on essentially all net profit.",
    scorp: "Owed through payroll on the salary only. Distributions are not subject to it.",
  },
  {
    topic: "Payroll required",
    llc: "No, if the owner is the only worker.",
    scorp: "Yes, for the owner and every employee.",
  },
  {
    topic: "Federal business return",
    llc: "None for a single-member LLC (Schedule C).",
    scorp: "Form 1120-S and a K-1 for each owner.",
  },
  {
    topic: "Utah business return",
    llc: "None for a single-member LLC.",
    scorp: "Utah S-Corp return, with the TC-75 election if PTET is chosen.",
  },
  {
    topic: "Utah PTET election",
    llc: "Not available to a disregarded single-member LLC.",
    scorp: "Available.",
  },
];

interface CalendarRow {
  when: string;
  due: string;
  work: string;
}

const CALENDAR_ROWS: readonly CalendarRow[] = [
  {
    when: "January 15",
    due: "Fourth-quarter federal estimated payment, plus the matching Utah prepayment",
    work: "We true up the last payment against the year-end projection.",
  },
  {
    when: "January 31",
    due: "W-2s and 1099-NECs to workers and contractors, and fourth-quarter payroll returns",
    work: "We prepare and file them from payroll and vendor records.",
  },
  {
    when: "March 15",
    due: "S-Corp and partnership returns and K-1s, or an extension",
    work: "We file the federal and Utah returns and send each owner a K-1.",
  },
  {
    when: "April 15",
    due: "Individual and C-Corporation returns or extensions, and the first-quarter estimated payment",
    work: "We file, then reset the year's payments from real profit.",
  },
  {
    when: "June 15",
    due: "Second-quarter estimated payment",
    work: "We run a mid-year projection and adjust the plan.",
  },
  {
    when: "September 15",
    due: "Third-quarter estimated payment, and extended S-Corp and partnership returns",
    work: "We review entity structure, owner pay, and deductions.",
  },
  {
    when: "October 15",
    due: "Extended individual returns",
    work: "We file the final extended returns.",
  },
  {
    when: "November and early December",
    due: "No filing, but the best window for planning",
    work: "We run the final projection and model the PTET election.",
  },
  {
    when: "December 31",
    due: "Utah PTET payment and election, year-end purchases, retirement plan setup, and final payroll",
    work: "We confirm each decision and close the year.",
  },
];

const CLOSE_CHECKLIST: readonly string[] = [
  "Reconcile every bank, credit card, and loan account through December 31",
  "Clear every uncategorized transaction and suspense balance",
  "Match payroll reports to the payroll tax returns and the general ledger",
  "Collect a W-9 from every contractor and confirm 1099 totals",
  "Update the fixed asset list for purchases and disposals",
  "Record owner draws, distributions, and loans correctly, then lock the year",
];

interface Sign {
  title: string;
  body: string;
}

const SIGNS: readonly Sign[] = [
  {
    title: "Your accounts do not reconcile to the statements",
    body: "If a bank or credit card account has not been reconciled in 60 days, or the ending balance differs from the statement, every report built on it is suspect.",
  },
  {
    title: "Uncategorized and suspense balances keep growing",
    body: "Large balances in uncategorized income, uncategorized expense, or a catch-all account mean your profit cannot be trusted and your deductions cannot be supported.",
  },
  {
    title: "Balances look wrong on the balance sheet",
    body: "Negative inventory, receivables older than 90 days that no one is chasing, a stuck undeposited funds account, or payroll liabilities that do not match your filings point to errors underneath.",
  },
  {
    title: "Owner and business money are mixed",
    body: "Personal spending coded as business expenses, owner draws booked as costs, or loans recorded as income all distort profit, and they invite questions on an audit.",
  },
  {
    title: "Duplicates and gaps appear in the feeds",
    body: "A bank feed connected twice, payment processor payouts booked both gross and net, or months with no activity at all produce profit swings that have no business explanation.",
  },
];

const FAQS: readonly Faq[] = [
  {
    question: `What is Utah's income tax rate for ${YEAR}?`,
    answer: `Utah taxes income at a flat ${RATE} for tax years beginning in ${YEAR}. The same rate applies to individuals, corporations, and the pass-through entity tax election. Utah has no local income tax. Rates can change in the annual legislative session, so we confirm the current rate each spring.`,
  },
  {
    question: "Does Utah tax capital gains at a different rate?",
    answer: `No. Utah taxes capital gains at the same flat ${RATE} rate as other income, so the lower federal long-term capital gains rates do not carry over to the Utah return. Federal tax on the same gain is calculated separately.`,
  },
  {
    question: "Who can elect the Utah pass-through entity tax?",
    answer:
      "S-Corps and partnerships, including LLCs taxed as either one, can elect. Single-member LLCs that are disregarded for tax cannot. The election covers every owner, and it cannot be reversed once made for the year, so it should be modeled before December 31.",
  },
  {
    question: "How much salary should an S-Corp owner take?",
    answer:
      "The IRS expects a reasonable salary for the work the owner actually does, comparable to what the business would pay someone else in that role. It depends on duties, hours, industry pay data, and company profit. A very low salary beside large distributions is a common audit trigger, so we document the figure each year.",
  },
  {
    question: "How often should QuickBooks or Xero be reconciled?",
    answer:
      "Every month, soon after the month ends. Monthly reconciliation catches duplicate transactions and missing deposits while the details are fresh, and it means year-end is a review instead of a repair project.",
  },
];

/** Direct-answer callout, written so it can be quoted on its own. */
function DirectAnswer({
  label = "Direct answer",
  tone = "stone",
  children,
}: {
  label?: string;
  tone?: "stone" | "paper";
  children: ReactNode;
}) {
  return (
    <div
      className={`rounded-2xl border border-l-4 border-line border-l-accent p-6 ${tone === "stone" ? "bg-stone" : "bg-paper"}`}
    >
      <p className="text-sm font-semibold tracking-wide text-accent uppercase">
        {label}
      </p>
      <p className="mt-2 text-lg leading-relaxed text-ink">{children}</p>
    </div>
  );
}

const tableWrapper = "overflow-x-auto rounded-2xl border border-line bg-paper";
const headCell = "px-4 py-3 text-left text-sm font-semibold sm:px-5";
const bodyCell = "px-4 py-4 align-top sm:px-5";

export default function UtahBusinessTaxGuidePage() {
  return (
    <>
      <PageHero
        trail={[
          { name: "Resources", path: "/resources" },
          { name: "Utah Business Tax Guide", path: guide.href },
        ]}
        eyebrow={`Guide for ${YEAR}`}
        title={FULL_TITLE}
        intro="Clear answers to the Utah tax and bookkeeping questions Park City and Salt Lake business owners ask us most, with the numbers and dates to act on."
        answerQuestion="What should a Utah business owner know for 2026?"
        answer={`Utah taxes income at a flat ${RATE}. S-Corps and partnerships can elect to pay that tax at the entity level through the PTET election by December 31. An S-Corp election tends to save self-employment tax once net profit is consistently near $80,000 to $100,000, and federal estimated payments are due April 15, June 15, September 15, and January 15.`}
        cta={{ label: "Book Your Free Tax and Books Review", href: "/free-review" }}
      />

      <Section
        id="overview"
        heading="In this guide"
        intro={`Written by the Utah CPAs on our Park City team and last reviewed in December ${YEAR}. Figures apply to tax year ${YEAR}.`}
      >
        <div className="grid gap-8 lg:grid-cols-2">
          <nav aria-label="Guide sections">
            <ol className="space-y-2">
              {TOC.map((item, index) => (
                <li key={item.id} className="flex gap-3">
                  <span
                    aria-hidden="true"
                    className="flex size-7 shrink-0 items-center justify-center rounded-full bg-accent text-sm font-bold text-paper"
                  >
                    {index + 1}
                  </span>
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
            <p className="font-heading text-lg font-bold text-ink">
              Informational only
            </p>
            <p className="mt-2">
              This guide is general information, not tax, legal, or accounting
              advice. Tax strategy depends on individual facts and
              circumstances, and rules and rates change. Talk with a qualified
              professional about your own situation before you act.
            </p>
          </div>
        </div>
      </Section>

      <Section
        id="utah-income-tax-rate"
        tone="stone"
        heading={`What is Utah's income tax rate in ${YEAR}?`}
      >
        <div className="max-w-3xl space-y-6">
          <DirectAnswer tone="paper">
            {`Utah taxes income at a flat ${RATE} for tax years beginning in ${YEAR}. The rate is the same for individuals, corporations, and pass-through entities, and it applies to business profit and capital gains alike.`}
          </DirectAnswer>
          <div className="space-y-6 leading-relaxed text-muted">
            <div>
              <h3 className="text-xl text-ink">What it means for business owners</h3>
              <p className="mt-2">
                Profit from an S-Corp, partnership, or LLC normally passes
                through to the owners, who pay Utah tax on their personal
                returns. Because the rate is flat, a larger income does not move
                you into a higher Utah bracket. On $200,000 of Utah taxable
                income, the tax is about $8,900 before credits, and Utah&apos;s
                taxpayer credit phases out as income rises, so high earners
                usually see little of it.
              </p>
            </div>
            <div>
              <h3 className="text-xl text-ink">What it means for capital gains</h3>
              <p className="mt-2">
                Utah has no separate capital gains rate. A $100,000 long-term
                gain adds about $4,450 of Utah tax at the flat rate. The lower
                federal long-term rates do not carry over, and federal tax on
                the same gain is figured separately.
              </p>
            </div>
          </div>
        </div>
      </Section>

      <Section
        id="ptet"
        heading="What is the Utah Pass-Through Entity Tax (PTET) election?"
      >
        <div className="max-w-3xl space-y-6">
          <DirectAnswer>
            {`The Utah PTET election lets an S-Corp or partnership pay Utah income tax at the entity level, at ${RATE}, instead of the owners paying it personally. The entity generally deducts the tax as a business expense, which sidesteps the federal cap on state and local tax (SALT) deductions, and the owners claim a Utah credit. The election is made with Utah Form TC-75, and the payment is due by December 31 for calendar-year entities.`}
          </DirectAnswer>
          <div className="space-y-6 leading-relaxed text-muted">
            <div>
              <h3 className="text-xl text-ink">Who benefits</h3>
              <p className="mt-2">
                The federal SALT deduction for individuals is capped at $40,400
                for most filers in 2026, and the cap shrinks for households
                with income above $505,000. Owners who already reach the cap
                through property tax or other state tax get no federal benefit
                from the Utah tax they pay personally. When the entity pays it
                instead, the deduction is not limited by that cap.
              </p>
            </div>
            <div>
              <h3 className="text-xl text-ink">An illustration</h3>
              <p className="mt-2">
                Suppose an S-Corp earns $600,000 of Utah profit. At {RATE}, the
                entity pays about $26,700 of PTET. If the owners are already at
                the SALT cap and in a 37 percent federal bracket, the entity
                deduction could reduce their federal tax by about $9,900. This
                is an illustration only. The real result depends on your
                bracket, your other deductions, and your cash.
              </p>
            </div>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {PTET_FIT.map((group) => (
              <div
                key={group.title}
                className="rounded-2xl border border-t-4 border-line border-t-accent bg-paper p-6"
              >
                <h3 className="mb-4 text-lg">{group.title}</h3>
                <ItemList items={group.points} variant="dot" />
              </div>
            ))}
          </div>
          <div className="space-y-4 leading-relaxed text-muted">
            <h3 className="text-xl text-ink">The December 31 deadline</h3>
            <p>
              For calendar-year entities, the election and the payment need to
              be completed by December 31, and the election cannot be reversed
              or refunded for that year. That makes the fall the right time to
              project profit and decide. Our{" "}
              <Link
                href="/services/tax-planning-preparation"
                className="font-semibold text-ink underline decoration-accent decoration-2 underline-offset-4 hover:text-accent"
              >
                Utah tax planning and PTET strategy service
              </Link>{" "}
              includes this review for S-Corp and partnership clients.
            </p>
          </div>
        </div>
      </Section>

      <Section
        id="s-corp-vs-llc"
        tone="stone"
        heading="S-Corp vs. LLC in Utah: when does the S-Corp election save money?"
      >
        <div className="max-w-4xl space-y-6">
          <DirectAnswer tone="paper">
            An LLC is a legal structure, and an S-Corp is a tax election an LLC
            can make. The election starts saving self-employment tax once net
            profit is consistently near $80,000 to $100,000, because the owner
            pays payroll tax on a reasonable salary and not on the full profit.
            Savings must outweigh the added cost of payroll and a separate
            return.
          </DirectAnswer>

          <div className={tableWrapper} role="region" aria-labelledby="compare-caption" tabIndex={0}>
            <table className="w-full min-w-[40rem] border-collapse text-base">
              <caption id="compare-caption" className="sr-only">
                Default LLC compared with an LLC taxed as an S-Corp
              </caption>
              <thead data-surface="dark" className="bg-accent-strong text-on-dark">
                <tr>
                  <th scope="col" className={headCell}>
                    Topic
                  </th>
                  <th scope="col" className={headCell}>
                    LLC taxed by default
                  </th>
                  <th scope="col" className={headCell}>
                    LLC taxed as an S-Corp
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {COMPARE_ROWS.map((row) => (
                  <tr key={row.topic}>
                    <th scope="row" className={`${bodyCell} text-left font-semibold text-ink`}>
                      {row.topic}
                    </th>
                    <td className={`${bodyCell} text-muted`}>{row.llc}</td>
                    <td className={`${bodyCell} text-muted`}>{row.scorp}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="space-y-6 leading-relaxed text-muted">
            <div>
              <h3 className="text-xl text-ink">An example</h3>
              <p className="mt-2">
                A consultant with $150,000 of net profit pays about $21,200 of
                self-employment tax as a default LLC. As an S-Corp that pays a
                $70,000 salary and takes the other $80,000 as a distribution,
                payroll tax on the salary is about $10,700. The difference is
                roughly $10,500 before the added costs of payroll, a separate
                return, and more bookkeeping. These are rounded figures that
                ignore other effects, so projecting your real numbers matters.
              </p>
            </div>
            <div>
              <h3 className="text-xl text-ink">How reasonable W-2 compensation works</h3>
              <p className="mt-2">
                An owner who works in the business must be paid a reasonable
                salary for that work before taking distributions. Reasonable
                means close to what the company would pay someone else to do
                the same job, based on duties, hours, local and industry pay,
                and company profit. The salary should run through regular
                payroll with withholding. Taking little or no salary beside
                large distributions is one of the most common reasons an
                S-Corp draws scrutiny, so we document the figure every year.
              </p>
            </div>
          </div>
        </div>
      </Section>

      <Section
        id="tax-calendar"
        heading="Quarterly estimated tax and year-end close calendar"
      >
        <div className="space-y-6">
          <div className="max-w-3xl">
            <DirectAnswer>
              Calendar-year taxpayers generally pay federal estimated tax on
              April 15, June 15, September 15, and January 15, and S-Corp and
              partnership returns are generally due March 15. Dates shift when
              they fall on a weekend or holiday, and Utah deadlines generally
              follow the federal calendar.
            </DirectAnswer>
          </div>

          <div className={tableWrapper} role="region" aria-labelledby="calendar-caption" tabIndex={0}>
            <table className="w-full min-w-[44rem] border-collapse text-base">
              <caption id="calendar-caption" className="sr-only">
                Annual tax and year-end close calendar for calendar-year Utah businesses
              </caption>
              <thead data-surface="dark" className="bg-accent-strong text-on-dark">
                <tr>
                  <th scope="col" className={headCell}>
                    When
                  </th>
                  <th scope="col" className={headCell}>
                    What is due
                  </th>
                  <th scope="col" className={headCell}>
                    What our team does
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {CALENDAR_ROWS.map((row) => (
                  <tr key={row.when} className="even:bg-stone">
                    <th scope="row" className={`${bodyCell} text-left font-semibold whitespace-nowrap text-ink`}>
                      {row.when}
                    </th>
                    <td className={`${bodyCell} text-ink`}>{row.due}</td>
                    <td className={`${bodyCell} text-muted`}>{row.work}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="grid items-start gap-8 lg:grid-cols-2">
            <div className="max-w-xl leading-relaxed text-muted">
              <h3 className="text-xl text-ink">Your year-end close checklist</h3>
              <p className="mt-2">
                A clean close in early January makes every return in the table
                above faster and cheaper. Work through these six items before
                the books go to your tax preparer.
              </p>
            </div>
            <ItemList items={CLOSE_CHECKLIST} />
          </div>
        </div>
      </Section>

      <Section
        id="cleanup-signs"
        tone="stone"
        heading="5 signs your QuickBooks or Xero file needs a pre-tax cleanup"
        intro="If two or more of these sound familiar, fix the file before your return is prepared, not after."
      >
        <ol className="grid gap-6 md:grid-cols-2">
          {SIGNS.map((sign, index) => (
            <li
              key={sign.title}
              className="flex gap-4 rounded-2xl border border-line bg-paper p-6"
            >
              <span
                aria-hidden="true"
                className="flex size-9 shrink-0 items-center justify-center rounded-full bg-accent font-bold text-paper"
              >
                {index + 1}
              </span>
              <div>
                <h3 className="text-lg">{sign.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{sign.body}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-8 max-w-3xl text-lg leading-relaxed text-muted">
          Our{" "}
          <Link
            href="/services/bookkeeping-cleanup"
            className="font-semibold text-ink underline decoration-accent decoration-2 underline-offset-4 hover:text-accent"
          >
            bookkeeping cleanup service
          </Link>{" "}
          brings a file that is months behind back to reconciled, tax-ready
          books for a fixed project fee.
        </p>
      </Section>

      <Section
        id="faq"
        heading="Frequently asked questions"
        intro="Short answers to the questions we hear most from Utah owners."
      >
        <div className="max-w-3xl">
          <FaqSection faqs={FAQS} />
        </div>
      </Section>

      <Section
        id="local-help"
        tone="stone"
        heading="Where we apply this guide"
        intro="The same rules play out differently in each part of our region."
      >
        <ul className="grid gap-6 md:grid-cols-3">
          {siteConfig.locations.map((place) => (
            <li
              key={place.slug}
              className="group relative flex flex-col rounded-2xl border border-line bg-paper p-6 transition-shadow focus-within:shadow-lg hover:shadow-lg"
            >
              <h3 className="text-lg">
                <Link
                  href={place.href}
                  className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-offset-8"
                >
                  {place.label}
                </Link>
              </h3>
              <p className="mt-3 flex-1 leading-relaxed text-muted">
                {place.summary}
              </p>
              <span
                aria-hidden="true"
                className="mt-5 inline-flex items-center gap-2 font-semibold text-accent group-hover:text-accent-strong"
              >
                See this area
                <ArrowRightIcon />
              </span>
            </li>
          ))}
        </ul>
        <div
          role="note"
          className="mt-10 max-w-3xl rounded-2xl border border-line bg-paper p-6 leading-relaxed text-muted"
        >
          <p>
            <strong className="text-ink">Disclaimer.</strong> This guide is for
            informational purposes only and does not create an accountant and
            client relationship. Tax strategy depends on individual facts and
            circumstances, and the figures here may change after December{" "}
            {YEAR}. Contact a qualified professional before making a tax
            decision.
          </p>
        </div>
      </Section>

      <CtaBanner
        title="Find out which of these strategies fit your business"
        description="Our Park City team reviews your prior-year return, your QuickBooks or Xero file, and your entity setup, then shows you where the savings and risks are. You keep the written summary at no cost and with no obligation."
        href="/free-review"
      />
      <JsonLd
        data={articleSchema({
          path: guide.href,
          headline: FULL_TITLE,
          description: DESCRIPTION,
          datePublished: DATE_PUBLISHED,
          dateModified: DATE_MODIFIED,
        })}
      />
    </>
  );
}
