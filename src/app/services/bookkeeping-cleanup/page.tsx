import type { Metadata } from "next";
import { DataTable } from "@/components/DataTable";
import { FeatureGrid, type Feature } from "@/components/FeatureGrid";
import { ItemList } from "@/components/ItemList";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { PricingCards } from "@/components/PricingCards";
import { Prose, TextLink } from "@/components/Prose";
import { RelatedServices } from "@/components/RelatedServices";
import { Section } from "@/components/Section";
import { BooksRescueCard } from "@/components/visuals/BooksRescueCard";
import { CtaBanner } from "@/components/visuals/CtaBanner";
import { FaqSection } from "@/components/visuals/FaqSection";
import { InlineCta } from "@/components/visuals/InlineCta";
import { serviceSchema, type Faq } from "@/lib/schema";
import {
  absoluteUrl,
  ENGAGEMENT_PROMISE,
  formatPrice,
  getPricingTier,
  getService,
  siteConfig,
} from "@/lib/site-config";

// This page also answers /services/quickbooks-cleanup, which 301-redirects
// here (next.config.ts), so the two never compete in search.
const service = getService("bookkeeping-cleanup");
const tier = getPricingTier("cleanup-project");
const monthly = getPricingTier("bookkeeping-essentials");
const startingPrice = formatPrice(tier).replace(" one-time", "");
const monthlyPrice = formatPrice(monthly);
const TITLE = "QuickBooks Cleanup & Catch-Up Bookkeeping | Park City, UT";
const DESCRIPTION = `QuickBooks cleanup and catch-up bookkeeping in Park City and the Salt Lake Valley. Fixed fees from ${startingPrice}, quoted upfront after a free books review.`;

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: absoluteUrl(service.href) },
  openGraph: {
    type: "website",
    url: absoluteUrl(service.href),
    siteName: siteConfig.name,
    title: TITLE,
    description: DESCRIPTION,
  },
};

const SITUATIONS: readonly Feature[] = [
  {
    title: "Your QuickBooks file is 3 to 18 months behind",
    body: "The bank feed kept running, but no one reviewed it. Uncategorized transactions pile up, reports stop making sense, and catching up alone feels impossible. A QuickBooks catch-up works month by month until every account agrees with its statement.",
  },
  {
    title: "A tax deadline is close and the books are not ready",
    body: "A tax return is only as good as the books behind it. A cleanup puts the year being filed first. If more time is needed, an extension moves the filing date but not the payment date, so the cleanup also produces the numbers to estimate what to pay.",
  },
  {
    title: "A lender or buyer wants financial statements",
    body: "Banks often ask for a current Profit & Loss, a Balance Sheet, and prior-year statements that match your filed returns. A catch-up bookkeeping project produces reconciled statements that hold up to a lender's follow-up questions.",
  },
  {
    title: "Your bookkeeper left or went quiet",
    body: "Reports stopped arriving, questions go unanswered, or the QuickBooks file changed hands without notes. A cleanup takes the file as it is, finds what was left unfinished, and documents every correction.",
  },
];

/** The 6-Step QuickBooks Cleanup Diagnostic, in the order the work happens. */
const DIAGNOSTIC_ROWS = [
  [
    "1. Chart of accounts audit",
    "Duplicate, unused, and vague accounts; accounts set to the wrong type; personal and business accounts mixed together.",
    "A clean chart of accounts mapped to the lines on your tax return.",
  ],
  [
    "2. Bank and credit card reconciliation",
    "Every bank, credit card, and loan account compared to its statements, month by month, starting from the last balance that can be proven.",
    "Reconciled accounts with reports that tie to each statement ending balance.",
  ],
  [
    "3. Undeposited funds and duplicate cleanup",
    "Old balances stuck in Undeposited Funds, payments recorded twice from the bank feed and from invoices, and transfers booked as income.",
    "Revenue that matches actual deposits, with duplicates removed.",
  ],
  [
    "4. AR and AP aging cleanup",
    "Accounts receivable and accounts payable aging reports full of invoices and bills that were paid, voided, or never real.",
    "Aging reports that show only what customers truly owe you and what you truly owe vendors.",
  ],
  [
    "5. Payroll and owner-draw reclassification",
    "Payroll posted as one lump sum, owner salary mixed with draws, and personal spending coded as business expense.",
    "Correct wage, payroll tax, and equity accounts, which matters most for S-Corp owners.",
  ],
  [
    "6. CPA-ready year-end handoff",
    "Final review of the Profit & Loss, Balance Sheet, and supporting schedules for each year in scope.",
    "Tax-ready statements, a written list of corrections, and a plan to keep the file current.",
  ],
] as const;

const COMPARISON_ROWS = [
  [
    "Purpose",
    "Repair past months and bring the books current, one time.",
    "Keep current books accurate every month, going forward.",
  ],
  [
    "When you need it",
    "The file is months behind, reports look wrong, or a tax return or loan is waiting.",
    "The books are already current and you want them to stay that way.",
  ],
  [
    "How it is priced",
    `Fixed project fee from ${startingPrice}, quoted upfront.`,
    `Flat monthly fee from ${monthlyPrice}.`,
  ],
  [
    "Typical timeline",
    "A few weeks for a few months behind; longer for a year or more across several accounts.",
    "Ongoing, with each month closed in the following month.",
  ],
  [
    "What you receive",
    "Reconciled history, corrected errors, tax-ready statements, and a list of every fix.",
    "Monthly reconciliations, a Profit & Loss, a Balance Sheet, and sales tax readiness.",
  ],
] as const;

const SCOPE_FACTORS: readonly string[] = [
  "How many months are behind, counted from the last reconciled statement",
  "How many bank, credit card, loan, and merchant accounts need reconciling",
  "How many transactions run through those accounts each month",
  "Whether payroll, sales tax, or Park City lodging tax entries also need correcting",
  "Whether more than one entity, property, or location shares the same file",
];

const PREPARE: readonly string[] = [
  "Accountant access to your QuickBooks Online or Xero file",
  "Bank, credit card, and loan statements for the months behind",
  "Your last filed business tax return",
  "Payroll reports, if you have employees",
];

const FAQS: readonly Faq[] = [
  {
    question: "How much does QuickBooks cleanup cost in Park City?",
    answer: `QuickBooks cleanup projects at ${siteConfig.name} start at ${startingPrice} as a one-time fixed fee. The exact fee depends on how many months are behind and how many accounts need reconciling. It is quoted in writing after the Free Tax and Books Review, before any work begins.`,
  },
  {
    question: "How long does a catch-up bookkeeping project take?",
    answer:
      "It depends on the number of months, accounts, and transactions, and on how quickly statements arrive. A few months on a handful of accounts moves much faster than 18 months across several entities. The timeline is part of the written quote, and periods tied to a tax or loan deadline are worked first.",
  },
  {
    question: "Can a messy QuickBooks file be repaired, or do we need to start over?",
    answer:
      "Most QuickBooks Online and Xero files can be repaired in place, which keeps your history and saved settings. When a file is too damaged to fix sensibly, the diagnostic explains why and the quote covers a fresh file with correct opening balances. You keep ownership of the file either way.",
  },
  {
    question: "What is the difference between bookkeeping cleanup and monthly bookkeeping?",
    answer: `Cleanup is a one-time project that repairs past months for a fixed fee from ${startingPrice}. Monthly bookkeeping keeps current books accurate for a flat monthly fee from ${monthlyPrice}. Most businesses need cleanup once, then move to monthly bookkeeping so the books never fall behind again.`,
  },
  {
    question: "How many years back can a QuickBooks catch-up go?",
    answer:
      "Cleanup projects are built for businesses 3 to 18 months behind, and they can reach back several years when unfiled returns or a loan require it, as long as bank and card statements are available. The work starts with the oldest period that affects your taxes.",
  },
  {
    question: "Is the cleanup fee fixed before work starts?",
    answer: `Yes. ${ENGAGEMENT_PROMISE} If the cleanup uncovers something outside the written scope, work on that item pauses until you approve it.`,
  },
];

export default function BookkeepingCleanupPage() {
  return (
    <>
      <PageHero
        trail={[
          { name: "Services", path: "/services" },
          { name: service.name, path: service.href },
        ]}
        eyebrow={service.name}
        title="QuickBooks cleanup and catch-up bookkeeping for Park City and Salt Lake Valley businesses"
        intro={`A QuickBooks cleanup is a fixed-fee project that reconciles past months, removes duplicates and errors, and leaves you with tax-ready books. We do it for owners in Park City, Heber City, and the Salt Lake Valley whose files have fallen behind. Projects start at ${startingPrice}, quoted upfront after a Free Tax and Books Review.`}
        answerQuestion="What does QuickBooks cleanup cost, and how does it start?"
        answer={`QuickBooks cleanup starts at ${startingPrice} as a one-time fixed fee. The price depends on how many months are behind and how many accounts need reconciling. It begins with a Free Tax and Books Review: we inspect your QuickBooks or Xero file, run a six-step diagnostic, and quote one fixed fee in writing before any work starts.`}
        secondaryCta={{ label: "Compare cleanup and monthly pricing", href: "/pricing" }}
      />

      <Section
        id="situations"
        heading="When Park City businesses need a QuickBooks cleanup"
        intro="These are the four most common reasons owners in Summit County, Wasatch County, and the Salt Lake Valley ask for catch-up bookkeeping. Each one gets harder and more expensive to fix the longer it waits."
      >
        <FeatureGrid items={SITUATIONS} columns={2} />
      </Section>

      <Section
        id="diagnostic"
        tone="stone"
        heading="The 6-Step QuickBooks Cleanup Diagnostic"
        intro="Every QuickBooks cleanup at Solution Accountants follows the same six steps, in the same order. The diagnostic during your free review shows which steps your file needs and how much work each one involves."
      >
        <DataTable
          caption="6-Step QuickBooks Cleanup Diagnostic: what each step checks and what it produces"
          columns={["Diagnostic step", "What we check and fix", "What you get"]}
          rows={DIAGNOSTIC_ROWS}
        />
        <div className="mt-10">
          <Prose>
            <h3>Why the cleanup steps run in this order</h3>
            <p>
              A QuickBooks cleanup starts with the chart of accounts because
              every later correction depends on it. Reconciling a bank account
              into the wrong category only moves the error. Once the accounts
              are right, bank and credit card reconciliations prove the cash.
              Undeposited funds and duplicates come next, because they inflate
              revenue until the deposits are matched. Receivables, payables,
              and payroll follow, and the year-end handoff comes last, when
              every balance can be tied to a statement.
            </p>
            <h3>What the diagnostic tells you before you commit</h3>
            <p>
              The diagnostic during the Free Tax and Books Review measures
              how far behind the QuickBooks file is, how many accounts need
              reconciling, and which of the six steps carry the most work.
              That measurement sets the fixed fee. You see the scope, the
              price, and the timeline in writing, and nothing in the file
              changes until you approve them.
            </p>
          </Prose>
        </div>
        <InlineCta
          text="Find out how far behind your QuickBooks file really is. The diagnostic is part of the free review, and you keep the written summary either way."
        />
      </Section>

      <Section
        id="cleanup-vs-monthly"
        heading="When you need cleanup vs. monthly bookkeeping"
        intro="QuickBooks cleanup and monthly bookkeeping solve different problems. Cleanup repairs the past once. Monthly bookkeeping keeps the present accurate. This table shows which one fits your situation."
      >
        <DataTable
          caption="QuickBooks cleanup compared with monthly bookkeeping"
          columns={["Question", "QuickBooks cleanup and catch-up", "Monthly bookkeeping"]}
          rows={COMPARISON_ROWS}
        />
        <div className="mt-10">
          <Prose>
            <p>
              Most businesses need a cleanup once, then move straight into{" "}
              <TextLink href="/services/bookkeeping">
                monthly bookkeeping and financial reporting
              </TextLink>{" "}
              so the file never falls behind again. When the same team that
              cleaned the books also closes them each month, the cleanup
              never has to be repeated, and your tax preparer receives books
              that already tie out. You can see both fees side by side on our{" "}
              <TextLink href="/pricing">
                transparent pricing and monthly packages page
              </TextLink>
              .
            </p>
          </Prose>
        </div>
      </Section>

      <Section
        id="fixed-fee"
        tone="stone"
        heading="How fixed-fee QuickBooks cleanup pricing is scoped"
        intro={`QuickBooks cleanup at Solution Accountants is priced as one fixed project fee, starting at ${startingPrice}, never by the hour. The fee is quoted after the free review and approved by you in writing before work begins.`}
        aside={<PricingCards tiers={[tier]} />}
      >
        <p className="mb-4 font-semibold text-ink">What sets a cleanup quote:</p>
        <ItemList items={SCOPE_FACTORS} variant="dot" />
        <div className="mt-8">
          <Prose>
            <h3>Why a fixed cleanup fee protects you</h3>
            <p>
              Hourly cleanup billing rewards slow work and leaves you
              guessing at the final bill. A fixed QuickBooks cleanup fee puts
              the risk on the bookkeeper: if a month takes longer than
              expected, the price does not change. If the work uncovers
              something genuinely outside the written scope, such as an
              extra bank account no one mentioned, work on that item pauses
              until you approve it.
            </p>
          </Prose>
        </div>
      </Section>

      <Section
        id="process"
        heading="How a QuickBooks catch-up project runs from start to finish"
        intro="A catch-up bookkeeping project moves through three phases: review, repair, and handoff. You know the scope and the price before a single transaction changes."
        aside={<BooksRescueCard />}
      >
        <Prose>
          <h3>Phase one: free review and fixed quote</h3>
          <p>
            The Free Tax and Books Review inspects your QuickBooks or Xero
            file, your last tax return, and your bank and card statements.
            You receive a written summary of what needs fixing and a fixed
            cleanup fee.
          </p>
          <h3>Phase two: month-by-month repair</h3>
          <p>
            Each month in scope is reconciled and corrected in order, so
            every month starts from a proven balance. Periods tied to a tax
            return or a loan application are completed first.
          </p>
          <h3>Phase three: CPA-ready handoff</h3>
          <p>
            You receive tax-ready statements, a list of every correction, and
            a recommendation for keeping the file current, whether you keep
            the books yourself or hand the monthly close to us.
          </p>
          <p>
            Contractors can also set up job costing during the cleanup, as
            described on our{" "}
            <TextLink href="/industries/construction-contractors">
              construction accounting and contractor bookkeeping
            </TextLink>{" "}
            page. Builders and trades east of Park City often start here, and
            our{" "}
            <TextLink href="/locations/heber-city-wasatch-back">
              Heber City and Wasatch Back accounting
            </TextLink>{" "}
            page covers the most common local bottlenecks.
          </p>
        </Prose>
        <p className="mt-8 mb-4 font-semibold text-ink">What helps a cleanup start quickly:</p>
        <ItemList items={PREPARE} />
      </Section>

      <Section
        id="faq"
        tone="stone"
        heading="QuickBooks cleanup questions from Park City and Salt Lake Valley owners"
        intro="Cost, timing, software, and scope for catch-up bookkeeping, answered plainly."
      >
        <div className="max-w-3xl">
          <FaqSection faqs={FAQS} />
        </div>
      </Section>

      <RelatedServices
        currentSlug={service.slug}
        reasons={{
          bookkeeping:
            "Once the QuickBooks file is current, a monthly close keeps it that way, so you never pay for another cleanup.",
          "tax-planning-preparation":
            "Clean books let us file an accurate return and model the Utah PTET election for the current year.",
          "payroll-compliance":
            "If missed payroll entries caused part of the mess, payroll compliance fixes the process going forward.",
        }}
      />

      <CtaBanner
        title="Get a fixed quote for your QuickBooks cleanup"
        description="Our Park City team reviews your file, runs the six-step diagnostic, and quotes one fixed fee in writing. The review is free and carries no obligation."
      />
      <JsonLd data={serviceSchema(service, [tier])} />
    </>
  );
}
