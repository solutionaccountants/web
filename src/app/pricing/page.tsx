import type { Metadata } from "next";
import Link from "next/link";
import { DataTable } from "@/components/DataTable";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { PricingCards } from "@/components/PricingCards";
import { Prose, TextLink } from "@/components/Prose";
import { Section } from "@/components/Section";
import {
  ComparisonCard,
  type ComparisonRow,
} from "@/components/visuals/ComparisonCard";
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
  PRICING_TIERS,
  siteConfig,
} from "@/lib/site-config";

const PATH = "/pricing";
const TITLE = "Park City Accountant Pricing & Monthly Packages | Utah";

// Every price on this page comes from PRICING_TIERS in site-config.ts.
const price = (id: string) => formatPrice(getPricingTier(id));
const plain = (id: string) => price(id).replace(" one-time", "");

const DESCRIPTION = `Transparent Park City accountant pricing: bookkeeping from ${price("bookkeeping-essentials")}, tax plans from ${price("individual-tax")}, and fixed-fee QuickBooks cleanup. No surprise hourly bills.`;

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: absoluteUrl(PATH) },
  openGraph: {
    type: "website",
    url: absoluteUrl(PATH),
    siteName: siteConfig.name,
    title: TITLE,
    description: DESCRIPTION,
  },
};

const ALL_TIERS = PRICING_TIERS.flatMap((group) => group.tiers);

/** The five headline packages, in the order buyers usually compare them. */
const HEADLINE_IDS = [
  "individual-tax",
  "business-tax-planning",
  "bookkeeping-essentials",
  "cleanup-project",
  "fractional-cfo",
] as const;
const HEADLINE_TIERS = HEADLINE_IDS.map(getPricingTier);

const BILLING: Readonly<Record<string, string>> = {
  "/mo": "Monthly",
  "/year": "Annual",
  " one-time": "One-time project",
};

const COMPARE_ROWS = ALL_TIERS.map((tier) => [
  <Link
    key={tier.id}
    href={getService(tier.serviceSlug).href}
    className="text-accent underline underline-offset-4 hover:text-accent-strong"
  >
    {tier.name}
  </Link>,
  tier.startingAt === null ? "Custom quote" : `From ${price(tier.id)}`,
  `${BILLING[tier.period]}. ${tier.priceNote}.`,
  tier.bestFor,
  tier.scope.join("; "),
]);

const RATE_FACTORS = [
  [
    "Transaction volume",
    "More bank, card, and merchant transactions take more time to categorize and reconcile each month.",
    "Moves monthly bookkeeping between the Essentials and Growth levels.",
  ],
  [
    "Number of entities",
    "Each LLC, S-Corp, or partnership has its own books, its own return, and its own K-1s.",
    "Each additional entity is listed and priced in your written quote.",
  ],
  [
    "Multi-state filings",
    "Income, rentals, or employees in other states add nonresident or part-year returns and sourcing work.",
    "Each additional state return is listed and priced in your written quote.",
  ],
  [
    "Cleanup backlog",
    "Months behind, unreconciled accounts, and old errors must be fixed before monthly work can start.",
    `Quoted once as a fixed cleanup project from ${plain("cleanup-project")}, never added to the monthly fee.`,
  ],
  [
    "Payroll and sales tax",
    "Employees, contractors, sales tax, and Park City lodging tax add filings and reconciliations.",
    "Scoped into the monthly fee when they apply.",
  ],
  [
    "Advisory depth",
    "Cash forecasts, dashboards, and lender reporting need regular analysis and meetings.",
    `Covered by Fractional CFO service from ${price("fractional-cfo")}.`,
  ],
] as const;

const SAME_FIRM_ROWS: readonly ComparisonRow[] = [
  {
    topic: "Year-end handoff",
    reactive:
      "Your bookkeeper exports a file in January, and your tax preparer finds the problems in March.",
    proactive:
      "The team that closes your books each month prepares the return, so there is no handoff to go wrong.",
  },
  {
    topic: "Cleanup fees",
    reactive:
      "You can pay once for the books, then again when the preparer has to fix them before filing.",
    proactive:
      "Books are kept tax-ready all year, so you do not pay twice for the same correction.",
  },
  {
    topic: "Tax planning",
    reactive:
      "Your preparer sees the numbers after December 31, when most choices are already closed.",
    proactive:
      "We project tax from current books, in time for decisions such as the Utah PTET election.",
  },
];

const FAQS: readonly Faq[] = [
  {
    question: "How much does an accountant cost in Park City?",
    answer: `At ${siteConfig.name}, Personal Tax Filing & Planning starts at ${price("individual-tax")}, Business Tax Compliance & Year-Round Strategy at ${price("business-tax-planning")}, Monthly Bookkeeping at ${price("bookkeeping-essentials")}, QuickBooks Cleanup at ${plain("cleanup-project")} one-time, and Fractional CFO service at ${price("fractional-cfo")}. Exact fees are set in writing after a free review.`,
  },
  {
    question: "How does flat monthly accounting pricing work?",
    answer: `We review your books and last return, agree on a scope, and put one monthly fee in writing before any work starts. ${ENGAGEMENT_PROMISE} Quick questions by phone or email are part of the service, not a separate invoice.`,
  },
  {
    question: "What happens to the monthly fee if our transaction volume grows?",
    answer:
      "One busy month does not change the fee, which matters for seasonal Park City businesses. If volume stays above the agreed scope for several months, we show you the numbers and propose a new flat fee. Nothing changes until you approve it.",
  },
  {
    question: "How is QuickBooks cleanup priced before monthly service starts?",
    answer: `QuickBooks cleanup is a separate fixed-fee project starting at ${plain("cleanup-project")}, quoted after the Free Tax and Books Review based on months behind and number of accounts. Once the books are current, you move to a flat monthly fee, so an old backlog never inflates your ongoing price.`,
  },
  {
    question: "Can we pay for tax work annually instead of monthly?",
    answer:
      "Yes. Personal Tax Filing & Planning and Business Tax Compliance & Year-Round Strategy each offer an annual engagement option. The monthly option spreads the cost evenly and keeps planning conversations open all year.",
  },
  {
    question: "Are we locked into a long-term contract?",
    answer:
      "No. Your engagement agreement spells out the scope, the fee, and how either side can end the service. Your QuickBooks or Xero file stays yours, so your records go with you if you ever leave.",
  },
];

export default function PricingPage() {
  return (
    <>
      <PageHero
        trail={[{ name: "Pricing", path: PATH }]}
        eyebrow="Pricing"
        title="Transparent accountant pricing and monthly packages for Park City and the Salt Lake Valley"
        intro={`Our accounting fees are flat and published. Personal tax planning starts at ${price("individual-tax")}, business tax at ${price("business-tax-planning")}, monthly bookkeeping at ${price("bookkeeping-essentials")}, QuickBooks cleanup at ${plain("cleanup-project")} one-time, and fractional CFO service at ${price("fractional-cfo")}. They serve owners and high earners in Park City, Heber City, and the Salt Lake Valley.`}
        answerQuestion="How is your exact fee set?"
        answer={`Every engagement begins with a Free Tax and Books Review of your last return and current books. You then receive a fixed, written scope and one flat fee. There are no surprise hourly bills, and quick questions are always included.`}
        secondaryCta={{ label: "Compare our accounting services", href: "/services" }}
      />

      <Section
        id="packages"
        heading="Five accounting packages with published starting rates"
        intro="Solution Accountants offers five core packages. Each card shows the starting rate, who it suits, and what the fee covers. Most clients combine bookkeeping with one tax package."
      >
        <PricingCards tiers={HEADLINE_TIERS} />
      </Section>

      <Section
        id="compare-packages"
        tone="stone"
        heading="Compare monthly and project packages"
        intro="This table lists every Solution Accountants package, monthly and project, with its starting price, billing, best fit, and included scope."
      >
        <DataTable
          caption="Compare Monthly & Project Packages: starting price, billing, best fit, and scope"
          columns={["Package", "Starting price", "Billing", "Best for", "What is included"]}
          rows={COMPARE_ROWS}
          minWidth="min-w-[60rem]"
        />
        <p className="mt-6 max-w-3xl text-muted">
          All prices are starting points. Your exact fee is confirmed in a
          written agreement after the Free Tax and Books Review, before any
          work begins.
        </p>
      </Section>

      <Section
        id="rate-factors"
        heading="What affects your exact monthly rate"
        intro="Six factors set where your fee lands above the starting rate. Each one is measured during the free review, so the written quote reflects your real workload."
      >
        <DataTable
          caption="What affects your exact monthly accounting rate"
          columns={["Factor", "Why it matters", "How it changes the fee"]}
          rows={RATE_FACTORS}
        />
        <div className="mt-10">
          <Prose>
            <h3>Why seasonal swings do not raise your fee</h3>
            <p>
              Park City and Wasatch Back businesses often see transaction
              volume double in ski season and summer. The flat monthly fee is
              scoped on a typical month across the year, so a busy February
              or July does not trigger a higher bill.
            </p>
          </Prose>
        </div>
        <InlineCta text="Get your exact fee in writing. The Free Tax and Books Review measures each factor and costs nothing." />
      </Section>

      <Section
        id="risk-reversal"
        tone="stone"
        heading="Our pricing promise: fixed fees, written scope, no surprise hourly bills"
        intro={ENGAGEMENT_PROMISE}
      >
        <Prose>
          <h3>Fixed monthly pricing</h3>
          <p>
            Monthly bookkeeping, tax planning, and fractional CFO service are
            each billed as one flat fee. You know the cost of the year before
            it starts, and phone calls or emails about your numbers never
            appear on an invoice.
          </p>
          <h3>Written scope before any work</h3>
          <p>
            Every engagement agreement lists what is included and what is
            not. If you later need something outside that scope, such as an
            extra state return, it is quoted and approved before the work
            happens.
          </p>
          <h3>Starts with a free review</h3>
          <p>
            The Free Tax and Books Review inspects your prior-year return,
            your QuickBooks or Xero file, and your entity structure. You keep
            the written summary whether you hire us or not.
          </p>
        </Prose>
      </Section>

      <Section
        id="same-firm"
        heading="Why bookkeeping and tax pricing work best with one firm"
        intro="Two separate vendors can look cheaper on paper. The cost shows up at year end, when the books and the return do not agree."
      >
        <ComparisonCard
          reactiveTitle="Split Vendors"
          proactiveTitle="One Integrated Park City Team"
          rows={SAME_FIRM_ROWS}
        />
        <div className="mt-10">
          <Prose>
            <p>
              Read the details behind each package:{" "}
              <TextLink href="/services/bookkeeping-cleanup">
                QuickBooks cleanup and catch-up bookkeeping
              </TextLink>
              ,{" "}
              <TextLink href="/services/bookkeeping">
                monthly bookkeeping and financial reporting
              </TextLink>
              ,{" "}
              <TextLink href="/services/tax-planning-preparation">
                Utah tax planning, PTET, and multi-state compliance
              </TextLink>
              ,{" "}
              <TextLink href="/services/individual-high-earner-tax">
                high-earner and multi-state individual tax
              </TextLink>
              , and{" "}
              <TextLink href="/services/business-accounting-advisory">
                fractional CFO and cash flow advisory
              </TextLink>
              .
            </p>
            <p>
              Weighing a standalone bookkeeper, an in-house hire, or one firm
              for books and tax? Our guide to{" "}
              <TextLink href="/resources/cpa-vs-bookkeeper-utah">
                CPA vs. bookkeeper costs in Utah and when to switch
              </TextLink>{" "}
              compares all three and walks through a clean handoff.
            </p>
            <p>
              Deciding whether S-Corp payroll and a Form 1120-S are worth the
              fee? Our free{" "}
              <TextLink href="/tools/utah-s-corp-tax-calculator">
                2026 Utah S-Corp tax savings calculator
              </TextLink>{" "}
              nets those costs against the self-employment tax you would save.
            </p>
          </Prose>
        </div>
      </Section>

      <Section
        id="faq"
        tone="stone"
        heading="Accountant pricing questions from Park City owners"
        intro="Plain answers about fees, growth, cleanup, billing, and commitment."
      >
        <div className="max-w-3xl">
          <FaqSection faqs={FAQS} />
        </div>
      </Section>

      <CtaBanner
        title="Get your exact flat fee after a free review"
        description="Our Park City team looks at your prior-year return and current books, then gives you a clear scope and price in writing. There is no cost and no obligation."
      />
      {HEADLINE_IDS.map((id) => {
        const tier = getPricingTier(id);
        return (
          <JsonLd key={id} data={serviceSchema(getService(tier.serviceSlug), [tier])} />
        );
      })}
    </>
  );
}
