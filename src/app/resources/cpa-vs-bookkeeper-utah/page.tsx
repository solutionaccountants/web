import type { Metadata } from "next";
import { DataTable } from "@/components/DataTable";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { Prose, TextLink } from "@/components/Prose";
import { Section } from "@/components/Section";
import { CtaBanner } from "@/components/visuals/CtaBanner";
import { FaqSection } from "@/components/visuals/FaqSection";
import { InlineCta } from "@/components/visuals/InlineCta";
import { articleSchema, type Faq } from "@/lib/schema";
import {
  absoluteUrl,
  formatPrice,
  getPricingTier,
  getResource,
  siteConfig,
  UTAH_INCOME_TAX,
} from "@/lib/site-config";

const page = getResource("/resources/cpa-vs-bookkeeper-utah");
const ptetGuide = getResource("/resources/2026-utah-small-business-tax-ptet-guide");

const bookkeeping = getPricingTier("bookkeeping-essentials");
const businessTax = getPricingTier("business-tax-planning");
const cleanup = getPricingTier("cleanup-project");

const { rate: RATE, year: YEAR } = UTAH_INCOME_TAX;
const REVIEW = siteConfig.cta.label;
const { address, phone, phoneHref, email } = siteConfig;

const usd = (amount: number) => `$${amount.toLocaleString("en-US")}`;

// Our bundled starting rate: monthly bookkeeping plus business tax, both from PRICING_TIERS.
const BUNDLED_MONTHLY = (bookkeeping.startingAt ?? 0) + (businessTax.startingAt ?? 0);
const BUNDLED_ANNUAL = BUNDLED_MONTHLY * 12;

// Absolute title, 55 to 60 characters, so the site name template is not appended.
const TITLE = `CPA vs. Bookkeeper in Utah: Costs & When to Switch (${YEAR})`;
const H1 = "CPA vs. Bookkeeper in Utah: What Your Business Actually Needs";
// 145 to 155 characters.
const DESCRIPTION = `Compare a standalone bookkeeper vs. a Utah CPA firm. See ${YEAR} Park City cost ranges, tax-readiness gaps, and our 4-step checklist to switch cleanly.`;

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
  {
    figure: `${usd(BUNDLED_MONTHLY)}/mo`,
    label: "Our starting rate for monthly bookkeeping and business tax together",
  },
  { figure: "3 years", label: "Of prior returns and depreciation schedules to collect before you switch" },
  { figure: "March 15", label: "Federal S-Corp and partnership return deadline, when split-vendor cleanups surface" },
  { figure: "Dec 31", label: `Last day to act on ${YEAR} S-Corp salary and Utah PTET decisions` },
] as const;

const TOC = [
  { id: "comparison", label: "Standalone bookkeeper vs. in-house hire vs. bundled Utah CPA firm" },
  { id: "hidden-cost", label: "The hidden cost of separating your bookkeeper and CPA" },
  { id: "switch", label: "How to switch CPA firms in Utah without disruption" },
  { id: "faq", label: "Frequently asked questions" },
] as const;

/*
 * Cost ranges are typical 2026 market figures for Park City, Summit County,
 * the Wasatch Back, and the Salt Lake Valley, gathered from engagements and
 * local job postings. Review them every January.
 */
const COMPARISON_ROWS = [
  [
    "Typical annual cost in Utah",
    "$3,600 to $12,000 a year for monthly books, plus $1,500 to $5,000 for a separate business tax return.",
    "$50,000 to $75,000 a year in salary, payroll taxes, and benefits for a full-charge bookkeeper, plus an outside tax preparer.",
    `About $9,000 to $30,000 a year for monthly books, the business return, and year-round planning. Our own bundle starts at ${usd(BUNDLED_ANNUAL)} a year.`,
  ],
  [
    "Licensing and IRS representation",
    "No Utah license is required. A bookkeeper cannot represent you in an IRS audit or collection case unless they are also a CPA, enrolled agent, or attorney.",
    "The same as a standalone bookkeeper. The employee keeps your books but cannot sign as your representative before the IRS or the Utah State Tax Commission.",
    "CPAs are licensed by the Utah Division of Professional Licensing and hold unlimited practice rights before the IRS. Our CPAs answer IRS and Utah State Tax Commission notices and represent clients in audits.",
  ],
  [
    "Year-round tax planning (S-Corp and PTET)",
    "Not part of the role. S-Corp salary and Utah PTET questions wait until a preparer sees the books after year end.",
    "Rarely. An in-house bookkeeper records payroll and distributions but does not model the tax result of changing them.",
    `Built in. Reasonable salary reviews, quarterly projections, and the ${RATE} Utah PTET election are modeled before December 31.`,
  ],
  [
    "Year-end cleanup risk",
    "Moderate to high. The chart of accounts often does not map to the return, so the preparer reclassifies entries in February and March.",
    "Moderate. Quality depends on one person, and a resignation in the fourth quarter can leave the year unreconciled.",
    "Low. The team that closes the books each month prepares the return, so year end is a review, not a rebuild.",
  ],
  [
    "Best fit by revenue stage",
    "Sole proprietors and single-member LLCs under about $250,000 in revenue with no payroll.",
    "Established companies above about $5 million in revenue with daily billing, payables, and inventory work.",
    "S-Corps, partnerships, and growing owner-run companies from about $250,000 to $5 million in revenue.",
  ],
] as const;

const SWITCH_STEPS: readonly { title: string; body: string }[] = [
  {
    title: "Request your prior 3 years of returns and depreciation schedules",
    body: "Ask your current firm for complete copies of your last three federal and Utah returns (Form 1120-S with TC-20S, Form 1065 with TC-65, or Form 1040 with TC-40), every K-1, the Form 4562 depreciation detail, and the fixed asset register. You own these records.",
  },
  {
    title: "Transfer QuickBooks or Xero admin access",
    body: "Keep yourself as the primary admin in QuickBooks Online or the subscriber in Xero. Remove the old firm's accountant user, invite your new team, and download a backup of the file and its audit log the same day.",
  },
  {
    title: `Run a ${REVIEW} diagnostic`,
    body: "We read the returns, test every bank, card, and loan reconciliation, check how owner draws and payroll are recorded, and compare your entity setup with your profit. You get a written summary of gaps and a fixed-fee scope.",
  },
  {
    title: "Onboard with zero missed Utah quarterly deadlines",
    body: "Before the handoff date, we list every federal and Utah filing due in the next two quarters, confirm who files each one, and sign IRS Form 2848 and Utah TC-737 powers of attorney so our CPAs can see your tax accounts and speak for you.",
  },
];

const DEADLINE_ROWS = [
  [
    "Federal estimated income tax",
    "April 15, June 15, September 15, and January 15",
    "The new firm recalculates the next payment from current books, not last year's return.",
  ],
  [
    "Federal payroll tax return, Form 941",
    "April 30, July 31, October 31, and January 31",
    "Confirm whether your payroll provider or your old firm files it this quarter.",
  ],
  [
    "Utah sales and use tax, quarterly filers",
    "Last day of the month after the quarter ends",
    "Keep the same TAP login and location codes; only the preparer changes.",
  ],
  [
    "Utah withholding tax payments, quarterly filers",
    "Last day of the month after the quarter ends",
    "Match each payment to payroll before the annual reconciliation is due in January.",
  ],
] as const;

const FAQS: readonly Faq[] = [
  {
    question: "Do I need a CPA or a bookkeeper for my Utah small business?",
    answer:
      "Most growing Utah businesses need both skills. A bookkeeper records and reconciles transactions every month. A CPA uses those numbers to plan taxes, choose the right entity, file returns, and represent you before the IRS. Once you have payroll, an S-Corp, or profit above about $80,000, having one team do both usually costs less.",
  },
  {
    question: "How much does a bookkeeper cost compared with a CPA firm in Park City?",
    answer: `A standalone bookkeeper in Park City typically costs $300 to $1,000 a month, and a separate business return adds $1,500 to $5,000. A bundled firm usually runs $9,000 to $30,000 a year with planning included. Our monthly bookkeeping starts at ${formatPrice(bookkeeping)}, and business tax with year-round strategy starts at ${formatPrice(businessTax)}.`,
  },
  {
    question: "Can a bookkeeper prepare and file my business taxes in Utah?",
    answer:
      "A bookkeeper with an IRS preparer tax identification number can legally prepare returns for pay. Unless they are also a CPA, enrolled agent, or attorney, they generally cannot represent you in an audit or collection case, and most do not offer S-Corp salary or Utah PTET planning during the year. Our CPAs handle both.",
  },
  {
    question: "How do I switch CPA firms in Utah in the middle of the year?",
    answer: `Collect three years of returns and depreciation schedules, keep primary admin rights to QuickBooks or Xero, and remove the old firm's user. Then book a ${REVIEW} so the new team can map every quarterly deadline before the handoff. Switching mid-year leaves months to change your tax outcome.`,
  },
  {
    question: "Is outsourced bookkeeping cheaper than an in-house bookkeeper in Utah?",
    answer:
      "For most businesses under about $5 million in revenue, yes. A full-charge bookkeeper in the Salt Lake Valley or Park City costs $50,000 to $75,000 a year with payroll taxes and benefits, and you still pay a tax preparer. Outsourced monthly bookkeeping with tax included usually costs a fraction of that.",
  },
];

export default function CpaVsBookkeeperUtahPage() {
  return (
    <>
      <PageHero
        trail={[
          { name: "Resources", path: "/resources" },
          { name: "CPA vs. Bookkeeper in Utah", path: page.href },
        ]}
        eyebrow={`${YEAR} comparison and switcher guide`}
        title={H1}
        intro="Prepared by the Utah CPAs on our Park City team for owners in Park City, Summit County, Heber City and the Wasatch Back, and the Greater Salt Lake Valley who are deciding who should keep their books, who should handle their taxes, and whether it is time to switch."
        answerQuestion="What is the difference between a CPA and a bookkeeper?"
        answer="A bookkeeper records your daily transactions and reconciles your accounts. A Utah CPA is a licensed professional who plans your taxes, optimizes your entity, signs your returns, and can represent you before the IRS. When books and tax live under one roof, your chart of accounts already maps to your return, S-Corp and PTET decisions happen before December 31, and Park City owners skip the March cleanup bill."
        cta={{ label: "Schedule Your Free Tax and Books Review", href: siteConfig.cta.href }}
        secondaryCta={{ label: "Compare bundled bookkeeping and tax pricing", href: "/pricing" }}
      />

      <Section
        id="overview"
        heading={`${YEAR} CPA and bookkeeper figures at a glance`}
        intro={`Last reviewed December ${YEAR}. Our starting rates come from our published pricing.`}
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
              advice. Cost ranges are typical for our region and vary with
              transaction volume, payroll, and number of entities. Confirm
              credentials with the Utah Division of Professional Licensing and
              talk with a qualified professional before you act.
            </p>
          </div>
        </div>
      </Section>

      <Section
        id="comparison"
        tone="stone"
        heading="Standalone bookkeeper vs. in-house hire vs. bundled Utah CPA firm"
        intro="Three ways Utah owners staff their accounting, compared on the five things that decide what you really pay over a year."
      >
        <DataTable
          caption={`Standalone bookkeeper vs. in-house hire vs. bundled Utah CPA firm: ${YEAR} cost, licensing, tax planning, cleanup risk, and best fit`}
          columns={["What you are comparing", "Standalone bookkeeper", "In-house bookkeeper hire", "Bundled Utah CPA firm"]}
          rows={COMPARISON_ROWS}
          minWidth="min-w-[60rem]"
        />
        <Prose>
          <h3>Outsourced bookkeeping vs. an in-house bookkeeper in Utah</h3>
          <p>
            An in-house bookkeeper makes sense when someone has to be in the
            building every day: entering bills, chasing receivables, counting
            inventory. Below about $5 million in revenue, most of that work
            fits in a few hours a week, and a salaried hire costs several times
            what outsourced monthly books do. An outsourced team also does not
            leave in the middle of tax season, and it brings a reviewer who
            checks the work before it reaches your return.
          </p>
          <h3>Bundled bookkeeping and tax prep in Park City</h3>
          <p>
            Bundling does not mean one person does everything. It means the
            bookkeeper and the tax preparer share one file, one chart of
            accounts, and one calendar. At our firm, the bookkeepers who close
            your month work beside the Utah CPAs who plan and sign your return.
            Our Park City team prices it as two flat
            fees: monthly bookkeeping from {formatPrice(bookkeeping)} and
            business tax with year-round strategy from{" "}
            {formatPrice(businessTax)}, or {usd(BUNDLED_MONTHLY)} a month
            together. See how each package scales on our{" "}
            <TextLink href="/pricing">transparent pricing and monthly packages page</TextLink>
            , and what the monthly close includes on our{" "}
            <TextLink href="/services/bookkeeping">
              monthly bookkeeping and financial reporting service
            </TextLink>{" "}
            page.
          </p>
        </Prose>
      </Section>

      <Section
        id="hidden-cost"
        heading="The hidden cost of separating your bookkeeper and CPA"
        intro="Two separate vendors look cheaper on paper. The bill arrives in March, when the books and the return have to agree."
      >
        <Prose>
          <h3>Mismatched charts of accounts</h3>
          <p>
            A bookkeeper builds a chart of accounts that makes sense for daily
            entry. A tax preparer needs accounts that map to the lines of Form
            1120-S, Form 1065, or Schedule C, and to Utah schedules. When the
            two never talk, meals sit with entertainment, equipment purchases
            land in repairs, and loan payments are booked entirely as expense.
            Each one has to be found and reclassified before the return can be
            signed.
          </p>
          <h3>Uncategorized owner draws</h3>
          <p>
            Owner draws are the most common problem we see in Park City and
            Wasatch Back files. Personal card charges, transfers to a personal
            account, and S-Corp distributions end up in Ask My Accountant or in
            expense accounts. Booked as expenses, they overstate deductions. In
            an S-Corp, they also hide whether the owner took a reasonable
            salary and whether distributions exceeded basis, both of which the
            IRS looks for.
          </p>
          <h3>How it becomes a March cleanup bill</h3>
          <p>
            S-Corp and partnership returns are due March 15. A preparer who
            opens a year of unreconciled books in late February has two
            choices: file an extension, or bill hourly to rebuild the year
            under deadline pressure. Illustration only: a file with 400
            miscoded transactions and six unreconciled accounts can take 20 to
            30 hours to correct, which at typical hourly rates costs more than
            several months of bundled bookkeeping. It also arrives too late to
            change the S-Corp salary or make a Utah PTET payment for the year,
            which our{" "}
            <TextLink href={ptetGuide.href}>{ptetGuide.label}</TextLink>{" "}
            explains must be paid by December 31.
          </p>
          <p>
            If your file is already behind, our{" "}
            <TextLink href="/services/bookkeeping-cleanup">
              QuickBooks cleanup and catch-up bookkeeping
            </TextLink>{" "}
            project rebuilds it for a fixed fee from {formatPrice(cleanup)},
            quoted in writing before work begins, so there is never a surprise
            hourly bill.
          </p>
        </Prose>
        <InlineCta text="Not sure whether your books and your return agree? The free review compares last year's return with your QuickBooks or Xero file and shows every gap in writing." />
      </Section>

      <Section
        id="switch"
        tone="stone"
        heading="How to switch CPA firms in Utah without disrupting your business"
        intro="Switching takes about two weeks of light work on your side. Follow these four steps in order and no deadline falls between the old firm and the new one."
      >
        <ol className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {SWITCH_STEPS.map((step, index) => (
            <li key={step.title} className="rounded-2xl border border-line bg-paper p-6">
              <span
                aria-hidden="true"
                className="flex size-9 items-center justify-center rounded-full bg-accent font-bold text-paper"
              >
                {index + 1}
              </span>
              <h3 className="mt-4 text-lg">
                <span className="sr-only">{`Step ${index + 1}: `}</span>
                {step.title}
              </h3>
              <p className="mt-2 leading-relaxed text-muted">{step.body}</p>
            </li>
          ))}
        </ol>
        <div className="mt-12">
          <DataTable
            caption="Quarterly federal and Utah deadlines to assign before you switch firms"
            columns={["Filing or payment", "Quarterly due dates", "What to confirm at handoff"]}
            rows={DEADLINE_ROWS}
            minWidth="min-w-[48rem]"
          />
        </div>
        <Prose>
          <p>
            Due dates that fall on a weekend or legal holiday move to the next
            business day. Utah withholding and sales tax returns are filed
            through the Utah State Tax Commission&apos;s Taxpayer Access Point,
            and your login stays with you when you change firms. Utah business
            profit is taxed at the flat {RATE} rate for {YEAR}, so a missed
            payment carries both the tax and Utah penalties.
          </p>
          <p>
            Prefer to talk it through first? Call our office at{" "}
            <a
              href={phoneHref}
              className="font-semibold text-accent underline underline-offset-4 hover:text-accent-strong"
            >
              {phone}
            </a>
            , email{" "}
            <a
              href={`mailto:${email}`}
              className="font-semibold text-accent underline underline-offset-4 hover:text-accent-strong"
            >
              {email}
            </a>
            , or visit {siteConfig.name} at {address.streetAddress},{" "}
            {address.city}, {address.state} {address.postalCode}.
          </p>
        </Prose>
      </Section>

      <Section id="faq" heading="CPA vs. bookkeeper questions from Utah owners">
        <div className="max-w-3xl">
          <FaqSection faqs={FAQS} />
        </div>
      </Section>

      <CtaBanner
        title="Schedule Your Free Tax and Books Review"
        description="Our Park City CPAs read your last return, tests your QuickBooks or Xero reconciliations, and checks your entity and quarterly deadlines, then tells you plainly whether your current setup is costing you. The review is free, and you keep the written summary."
        label="Schedule Your Free Tax and Books Review"
        href={siteConfig.cta.href}
      />
      <JsonLd
        data={articleSchema({
          path: page.href,
          headline: H1,
          description: DESCRIPTION,
          datePublished: DATE_PUBLISHED,
          dateModified: DATE_MODIFIED,
          about: [
            "CPA vs bookkeeper Utah",
            "Switching CPA firms in Utah",
            "Bundled bookkeeping and tax preparation",
            "Outsourced bookkeeping vs in-house bookkeeper",
          ],
        })}
      />
    </>
  );
}
