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
import { CtaBanner } from "@/components/visuals/CtaBanner";
import { FaqSection } from "@/components/visuals/FaqSection";
import { InlineCta } from "@/components/visuals/InlineCta";
import { serviceSchema, type Faq } from "@/lib/schema";
import {
  absoluteUrl,
  ENGAGEMENT_PROMISE,
  formatPrice,
  getIndustry,
  getPricingTier,
  getService,
  siteConfig,
} from "@/lib/site-config";

// This is the one live page for QuickBooks cleanup. /services/quickbooks-cleanup
// 301-redirects here (next.config.ts), so the two never compete in search.
const service = getService("bookkeeping-cleanup");
const tier = getPricingTier("cleanup-project");
const monthly = getPricingTier("bookkeeping-essentials");
const construction = getIndustry("construction-contractors");
const rentals = getIndustry("real-estate-short-term-rentals");
const startingPrice = formatPrice(tier).replace(" one-time", "");
const monthlyPrice = formatPrice(monthly);
const REVIEW = siteConfig.cta.label;

// The layout template adds " | " and the firm name from site-config.
const TITLE = "QuickBooks Cleanup Park City, UT";
const DESCRIPTION = `Behind on your books? Get fixed-fee QuickBooks cleanup and tax-ready catch-up bookkeeping in Park City, UT. Book your ${REVIEW} today.`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: absoluteUrl(service.href) },
  openGraph: {
    type: "website",
    url: absoluteUrl(service.href),
    siteName: siteConfig.name,
    title: `${TITLE} | ${siteConfig.name}`,
    description: DESCRIPTION,
  },
};

/** Symptoms an owner can spot without opening a single report. */
const SIGNS: readonly Feature[] = [
  {
    title: "Broken or duplicated bank feeds",
    body: "A bank connection dropped months ago, or it reconnected and imported the same transactions twice. Either way, the cash in QuickBooks no longer matches the cash in the bank.",
  },
  {
    title: "A Balance Sheet no one has reconciled",
    body: "Bank, credit card, and loan balances in QuickBooks do not tie to the statements. Old items sit in Undeposited Funds, and the Opening Balance Equity account keeps growing.",
  },
  {
    title: "Personal and business spending mixed together",
    body: "Groceries, family travel, and personal card payments are coded as business expenses, or business costs were paid from a personal account and never recorded. Both distort profit and tax.",
  },
  {
    title: "Contractor payments that will not support 1099s",
    body: "Subcontractors were paid without W-9s on file, or their payments are spread across vague expense accounts. In January there is no reliable total to report for each contractor.",
  },
  {
    title: "A Profit and Loss report you do not believe",
    body: "Revenue looks too high because transfers and loan proceeds were booked as income, or margins swing wildly month to month. Decisions and tax estimates built on it are guesses.",
  },
  {
    title: "Months of uncategorized transactions",
    body: "Hundreds of items wait in the bank feed or sit in Uncategorized Income and Expense. The longer they wait, the harder it is to remember what each one was.",
  },
];

/** DIY, standalone bookkeeper, and our cleanup, compared on four criteria. */
const COMPARISON_ROWS = [
  [
    "Tax readiness",
    "Usually not tax-ready. Owner draws, loan payments, and asset purchases often land in expense accounts, and the preparer has to rebuild the year.",
    "Transactions are categorized, but the chart of accounts may not map to your return, and tax questions go back and forth with a separate preparer.",
    "The chart of accounts is mapped to the lines on your federal and Utah return, and the same team that cleans the books plans and prepares the taxes.",
  ],
  [
    "Reconciliation accuracy",
    "Bank feeds are accepted as they arrive, often with no statement reconciliation, so duplicates and missing items go unnoticed.",
    "Monthly reconciliations are common, but prior errors in opening balances or old periods are often carried forward rather than fixed.",
    "Every account is reconciled month by month to its statements from the last provable balance, and every correction is documented.",
  ],
  [
    "Utah compliance",
    "Utah sales tax, payroll withholding, and transient room tax entries are frequently missed or posted to expense.",
    "Sales tax and payroll entries are recorded, while Utah tax elections such as PTET and S-Corp salary planning are usually left to someone else.",
    "Books are checked for Utah sales tax, withholding, and transient room tax, and current numbers feed Utah PTET and S-Corp salary planning.",
  ],
  [
    "Typical turnaround",
    "Open-ended. Catch-up work competes with running the business and often stalls before a deadline.",
    "Varies with the bookkeeper's capacity and experience with cleanup, and is often billed by the hour.",
    "A few weeks for a few months behind, longer for a year or more across several accounts, with the timeline and fixed fee set in writing.",
  ],
] as const;

/** The four steps of every cleanup engagement, in order. */
const PROCESS: readonly { title: string; body: string }[] = [
  {
    title: `${REVIEW} diagnostic`,
    body: "We open your QuickBooks or Xero file, read your last tax return, and measure how many months and accounts are behind. You receive a written summary of what is wrong, whether or not you hire us.",
  },
  {
    title: "Fixed-scope cleanup proposal",
    body: `You get one fixed fee, a written scope, and a timeline before anything in the file changes. Projects start at ${startingPrice}, and work outside the agreed scope pauses until you approve it.`,
  },
  {
    title: "Historical reconciliation and error correction",
    body: "We restructure the chart of accounts, reconcile every bank, card, and loan account month by month, and correct duplicates, miscoded items, and owner draws. This covers QuickBooks Online and QuickBooks Desktop files, and migrations to or from Xero.",
  },
  {
    title: "Tax-ready handoff or monthly bookkeeping",
    body: "You receive tax-ready statements and a list of every correction. From there, the file goes to your tax return, or straight into a monthly close so it never falls behind again.",
  },
];

/** The six areas the cleanup checks, and what each one produces. */
const DIAGNOSTIC_ROWS = [
  [
    "Chart of accounts",
    "Duplicate, unused, and vague accounts; accounts set to the wrong type; personal and business accounts mixed together.",
    "A clean chart of accounts mapped to the lines on your tax return.",
  ],
  [
    "Bank and credit card reconciliation",
    "Every bank, credit card, and loan account compared to its statements, month by month, starting from the last balance that can be proven.",
    "Reconciled accounts with reports that tie to each statement ending balance.",
  ],
  [
    "Undeposited funds and duplicates",
    "Old balances stuck in Undeposited Funds, payments recorded twice from the bank feed and from invoices, and transfers booked as income.",
    "Revenue that matches actual deposits, with duplicates removed.",
  ],
  [
    "Receivables and payables",
    "Accounts receivable and accounts payable aging reports full of invoices and bills that were paid, voided, or never real.",
    "Aging reports that show only what customers truly owe you and what you truly owe vendors.",
  ],
  [
    "Payroll, owner draws, and 1099 vendors",
    "Payroll posted as one lump sum, owner salary mixed with draws, personal spending coded as business expense, and contractors without W-9s.",
    "Correct wage, payroll tax, equity, and contractor accounts, which matters most for S-Corp owners.",
  ],
  [
    "Year-end review",
    "Final review of the Profit and Loss, Balance Sheet, and supporting schedules for each year in scope.",
    "Tax-ready statements and a written list of corrections.",
  ],
] as const;

/** Eight things an owner can check before tax season. */
const CHECKLIST: readonly string[] = [
  "Every bank and credit card account is reconciled to its December statement",
  "No transactions are waiting in the bank feed or sitting in Uncategorized accounts",
  "Undeposited Funds is empty or holds only deposits that cleared in early January",
  "Personal purchases are recorded as owner draws or distributions, not business expenses",
  "A W-9 is on file for every contractor you paid, with totals ready for 1099 filing",
  "Loan payments are split between principal and interest, and balances match lender statements",
  "Utah sales tax, payroll withholding, and any transient room tax in the books match what was filed",
  "The Profit and Loss and Balance Sheet make sense to you, and Opening Balance Equity is zero",
];

const SCOPE_FACTORS: readonly string[] = [
  "How many months are behind, counted from the last reconciled statement",
  "How many bank, credit card, loan, and merchant accounts need reconciling",
  "How many transactions run through those accounts each month",
  "Whether payroll, sales tax, or transient room tax entries also need correcting",
  "Whether more than one entity, property, or location shares the same file",
];

const FAQS: readonly Faq[] = [
  {
    question: "How long does a QuickBooks cleanup take in Park City?",
    answer:
      "Most cleanups take a few weeks when the file is a few months behind, and longer when a year or more is missing across several accounts or entities. How quickly statements arrive matters too. The timeline is part of the written proposal, and periods tied to a tax or loan deadline are finished first.",
  },
  {
    question: "How many years back can catch-up bookkeeping go?",
    answer:
      "Catch-up bookkeeping can go back several years when unfiled returns, a loan, or a sale require it, as long as bank and card statements are available. Most Park City and Salt Lake Valley projects cover 3 to 18 months. Work starts with the oldest period that affects your taxes and moves forward one month at a time.",
  },
  {
    question: "Do you clean up QuickBooks Online, QuickBooks Desktop, and Xero files?",
    answer:
      "Yes. We clean up QuickBooks Online, QuickBooks Desktop, and Xero files. Most files can be repaired in place, which keeps your history and settings. If you want to move from Desktop to QuickBooks Online, or between QuickBooks and Xero, the migration can be part of the same fixed-fee cleanup. You keep ownership of the file.",
  },
  {
    question: "Will a cleanup prepare my books for a Utah S-Corp or LLC tax return?",
    answer:
      "Yes. The cleanup maps your chart of accounts to the federal and Utah return your entity files, separates owner salary from draws and distributions, and produces a reconciled Balance Sheet. That is what an S-Corp return, a partnership return, or a single-member LLC's Schedule C needs, and it supports a Utah PTET decision.",
  },
  {
    question: "What does QuickBooks cleanup cost?",
    answer: `QuickBooks cleanup starts at ${startingPrice} as a one-time fixed fee. The price depends on how many months are behind, how many accounts need reconciling, monthly transaction volume, and whether payroll, sales tax, or several entities are involved. ${ENGAGEMENT_PROMISE}`,
  },
  {
    question: "What happens after the cleanup is finished?",
    answer: `You receive tax-ready statements, a list of every correction, and a recommendation for keeping the file current. Many owners move straight into monthly bookkeeping from ${monthlyPrice}, so the same team closes each month and the file never needs another cleanup. Others keep the books themselves with our written notes.`,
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
        title="QuickBooks Cleanup and Catch-Up Bookkeeping in Park City, UT"
        intro="Months behind, staring at hundreds of uncategorized transactions, with tax season getting closer? We catch up and repair QuickBooks files for business owners in Park City, Kimball Junction, Heber City, and the Salt Lake Valley, then hand back reconciled, tax-ready books."
        answerQuestion="What is a QuickBooks cleanup?"
        answer={`A QuickBooks cleanup is a fixed-fee project that reconciles every past month, corrects errors, and leaves your books ready for your tax return. Ours start at ${startingPrice}, quoted in writing after a ${REVIEW}.`}
        cta={{ label: `Schedule Your ${REVIEW}`, href: siteConfig.cta.href }}
        secondaryCta={{ label: "Compare cleanup and monthly bookkeeping pricing", href: "/pricing" }}
      />

      <Section
        id="signs"
        heading="Signs your QuickBooks file needs a professional cleanup"
        intro="Any one of these means the reports in your QuickBooks file cannot be trusted for taxes, a loan, or a decision. Two or more usually means the file is months behind."
      >
        <FeatureGrid items={SIGNS} />
      </Section>

      <Section
        id="comparison"
        tone="stone"
        heading="DIY bookkeeping vs. a standalone bookkeeper vs. a tax-integrated QuickBooks cleanup"
        intro="Three common ways Park City owners try to catch up their books, compared on the four things that decide whether the result holds up at tax time."
      >
        <DataTable
          caption="DIY bookkeeping, a standalone bookkeeper, and a tax-integrated QuickBooks cleanup compared on tax readiness, reconciliation accuracy, Utah compliance, and typical turnaround"
          columns={[
            "Criteria",
            "DIY bookkeeping",
            "Standalone bookkeeper",
            `QuickBooks cleanup with ${siteConfig.name}`,
          ]}
          rows={COMPARISON_ROWS}
          minWidth="min-w-[56rem]"
        />
      </Section>

      <Section
        id="process"
        heading="Our 4-step QuickBooks cleanup process"
        intro="Every catch-up bookkeeping project follows the same four steps. You know the scope, the fee, and the timeline before a single transaction changes."
      >
        <ol className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {PROCESS.map((step, index) => (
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
            caption="The six areas every QuickBooks cleanup checks in step 3, and what each one produces"
            columns={["Cleanup area", "What we check and fix", "What you get"]}
            rows={DIAGNOSTIC_ROWS}
          />
        </div>
        <InlineCta text="Find out how far behind your QuickBooks file really is. The diagnostic is part of the free review, and you keep the written summary either way." />
      </Section>

      <Section
        id="checklist"
        tone="stone"
        heading="QuickBooks cleanup readiness checklist"
        intro="Check these eight items before tax season. Every box you cannot tick is something your tax preparer will ask about, and a sign the file needs a cleanup."
      >
        <div className="max-w-3xl">
          <fieldset
            aria-describedby="checklist-note"
            className="rounded-2xl border border-line bg-paper p-6 sm:p-8">
            <legend className="px-2 font-heading text-lg font-bold text-ink">
              Before tax season, confirm that:
            </legend>
            <ul className="mt-2 space-y-4">
              {CHECKLIST.map((item, index) => (
                <li key={item}>
                  <label
                    htmlFor={`checklist-${index}`}
                    className="flex min-h-11 cursor-pointer items-start gap-3 text-ink"
                  >
                    <input
                      id={`checklist-${index}`}
                      type="checkbox"
                      className="mt-1 size-5 shrink-0 cursor-pointer accent-accent"
                    />
                    <span>{item}</span>
                  </label>
                </li>
              ))}
            </ul>
          </fieldset>
          <p id="checklist-note" className="mt-4 text-sm text-muted">
            Your answers stay in your browser and are not sent anywhere.
          </p>
        </div>
        <InlineCta text="Left two or more boxes unchecked? The free review confirms what needs fixing and quotes one fixed fee to fix it." />
      </Section>

      <Section
        id="industries"
        heading="QuickBooks cleanup for Park City industries"
        intro="Local industries break QuickBooks files in predictable ways. These are the three we clean up most often in Summit County, the Wasatch Back, and the Salt Lake Valley."
      >
        <Prose>
          <h3>Construction and contractors: job costing and WIP</h3>
          <p>
            Park City and Heber City builders often run every home or project
            through one income account, so no one can tell which job made
            money. A contractor cleanup sets up each job in QuickBooks,
            reassigns materials, labor, and subcontractor costs to the right
            job, tracks retainage, and rebuilds the work-in-progress schedule
            that shows over and under billings for lenders and sureties. Our{" "}
            <TextLink href={construction.href}>
              construction accounting and contractor bookkeeping
            </TextLink>{" "}
            page covers the monthly method that follows.
          </p>
          <h3>Short-term rentals: Airbnb and Vrbo payouts and Utah transient room tax</h3>
          <p>
            Airbnb and Vrbo deposit a net payout after fees, cleaning charges,
            and taxes, so a deposit rarely matches a booking. A short-term
            rental cleanup grosses up each payout, records platform fees and
            cleaning costs by property, and separates rental income from
            personal use. It also checks which Utah sales and transient room
            taxes the platform remitted and which you owe on direct or
            property manager bookings. Our{" "}
            <TextLink href={rentals.href}>
              short-term rental and real estate investor accounting
            </TextLink>{" "}
            page explains the rules in more detail, and our{" "}
            <TextLink href="/resources/park-city-short-term-rental-tax-guide-2026">
              Park City short-term rental tax guide for 2026
            </TextLink>{" "}
            lists every lodging tax layer and filing form.
          </p>
          <h3>Hospitality and professional services</h3>
          <p>
            Main Street restaurants, lodges, and retailers earn most of their
            year between December and March, and tips, gift cards, and
            merchant processor deposits make winter books hard to reconcile.
            Professional service firms in Kimball Junction and the Salt Lake
            Valley more often struggle with retainers, unbilled time, and
            owner expenses mixed into the business. A cleanup ties every
            processor and payroll deposit to the bank, so you can see whether
            a strong season was truly profitable.
          </p>
        </Prose>
      </Section>

      <Section
        id="pricing"
        tone="stone"
        heading="How fixed-fee QuickBooks cleanup pricing is scoped"
        intro={`QuickBooks cleanup is priced as one fixed project fee, starting at ${startingPrice}, never by the hour. The fee is quoted after the free review and approved by you in writing before work begins.`}
        aside={<PricingCards tiers={[tier]} />}
      >
        <p className="mb-4 font-semibold text-ink">What sets a cleanup quote:</p>
        <ItemList items={SCOPE_FACTORS} variant="dot" />
        <div className="mt-8">
          <Prose>
            <p>
              Hourly cleanup billing rewards slow work and leaves you guessing
              at the final bill. With a fixed fee, if a month takes longer than
              expected, the price does not change. Once the books are current,
              most owners move into{" "}
              <TextLink href="/services/bookkeeping">
                monthly bookkeeping and financial reporting
              </TextLink>{" "}
              from {monthlyPrice}, so the cleanup never has to be repeated. See
              both fees side by side on our{" "}
              <TextLink href="/pricing">
                transparent pricing and monthly packages
              </TextLink>{" "}
              page.
            </p>
          </Prose>
        </div>
      </Section>

      <Section
        id="faq"
        heading="QuickBooks cleanup questions from Park City and Salt Lake Valley owners"
        intro="Timing, software, taxes, cost, and what comes next, answered plainly."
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
        description={`Our Park City team reviews your file, measures how far behind it is, and quotes one fixed fee in writing. The ${REVIEW} carries no cost and no obligation.`}
        label={`Schedule Your ${REVIEW}`}
      />
      <JsonLd data={serviceSchema(service, [tier])} />
    </>
  );
}
