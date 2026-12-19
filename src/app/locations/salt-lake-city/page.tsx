import type { Metadata } from "next";
import { DataTable } from "@/components/DataTable";
import { FeatureGrid, type Feature } from "@/components/FeatureGrid";
import { LandingClose } from "@/components/LandingClose";
import { PageHero } from "@/components/PageHero";
import { Prose, TextLink } from "@/components/Prose";
import { Section } from "@/components/Section";
import { InlineCta } from "@/components/visuals/InlineCta";
import type { Faq, PageServiceInput } from "@/lib/schema";
import {
  absoluteUrl,
  formatPrice,
  getLocation,
  getPricingTier,
  siteConfig,
  UTAH_INCOME_TAX,
} from "@/lib/site-config";

const place = getLocation("salt-lake-city");
const { rate: RATE, year: YEAR } = UTAH_INCOME_TAX;
const { address } = siteConfig;

const cleanup = getPricingTier("cleanup-project");
const bookkeeping = getPricingTier("bookkeeping-essentials");
const growth = getPricingTier("bookkeeping-growth");
const businessTax = getPricingTier("business-tax-planning");
const cfo = getPricingTier("fractional-cfo");

const TITLE = "Salt Lake City Small Business Accountant & Fractional CFO";
const DESCRIPTION =
  "Small business accounting for Salt Lake City, Sugar House, Draper, and Lehi: QuickBooks cleanup, monthly close, fractional CFO, and multi-entity tax planning.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: absoluteUrl(place.href) },
  openGraph: {
    type: "website",
    url: absoluteUrl(place.href),
    siteName: siteConfig.name,
    title: TITLE,
    description: DESCRIPTION,
  },
};

const SCHEMA: PageServiceInput = {
  path: place.href,
  name: "Salt Lake City small business accounting and fractional CFO services",
  serviceType: ["Bookkeeping", "Fractional CFO", "Tax planning", "QuickBooks cleanup"],
  description: DESCRIPTION,
  areas: [
    { name: "Salt Lake City" },
    { name: "Sugar House", type: "AdministrativeArea" },
    { name: "Murray" },
    { name: "Sandy" },
    { name: "Draper" },
    { name: "Lehi" },
    { name: "Salt Lake County", type: "AdministrativeArea" },
    { name: "Utah County", type: "AdministrativeArea" },
  ],
  tiers: [bookkeeping, growth, cleanup, businessTax, cfo],
};

const NEIGHBORHOODS: readonly Feature[] = [
  {
    title: "Downtown Salt Lake City",
    body: "Law firms, agencies, medical groups, and venture-backed startups in the downtown core usually report to partners, a board, or a lender. They need a monthly close that lands on a fixed date and financial statements that hold up to questions.",
  },
  {
    title: "Sugar House",
    body: "Independent restaurants, retailers, studios, and wellness businesses give Sugar House its character. Point-of-sale exports, tips, inventory, and thin margins mean accurate monthly books are the only way to see whether a busy month made money.",
  },
  {
    title: "Murray",
    body: "Murray's central location draws medical and dental practices, distributors, and family-owned service companies. Many have grown from one entity into several, with a building held in its own LLC, so intercompany rent and clean entity books matter.",
  },
  {
    title: "Sandy",
    body: "Sandy owners run trades, franchises, fitness and recreation businesses, and professional offices along the south end of the valley. Payroll for growing teams and S-Corp owner pay are the most common places we start.",
  },
  {
    title: "Draper",
    body: "Draper is home to software, fintech, and healthcare companies as well as established service firms. Founders here often hold equity, run multi-state payroll, and need a fractional CFO before they need a full-time one.",
  },
  {
    title: "Lehi and the Silicon Slopes corridor",
    body: "From Lehi to Thanksgiving Point, the Silicon Slopes corridor is full of SaaS companies, startups, and employees paid partly in RSUs or options. Deferred revenue, equity tax, and remote employees in other states shape most of the work here.",
  },
];

const DELIVERY_ROWS = [
  [
    "Cloud bookkeeping",
    "Bank, card, loan, and payroll accounts reconciled in QuickBooks Online or Xero, with transactions coded to a chart of accounts built for your entities.",
    "Weekly or monthly coding, reviewed books every month",
    <TextLink key="p" href="/services/bookkeeping">
      Monthly bookkeeping from {formatPrice(bookkeeping)}
    </TextLink>,
  ],
  [
    "Monthly financial close",
    "Accruals, deferred revenue, payroll, and intercompany entries posted; Profit & Loss, Balance Sheet, and Cash Flow statement delivered on a fixed date.",
    "Closed by a set business day each month, with a short variance note",
    <TextLink key="p" href="/pricing">
      Growth Bookkeeping from {formatPrice(growth)}
    </TextLink>,
  ],
  [
    "Quarterly tax strategy",
    `Federal and Utah estimates projected from current books, S-Corp salary reviewed, and the Utah PTET election modeled at the ${RATE} rate.`,
    "Four planning check-ins a year, plus year-end returns and K-1s",
    <TextLink key="p" href="/services/tax-planning-preparation">
      Utah tax planning from {formatPrice(businessTax)}
    </TextLink>,
  ],
  [
    "Fractional CFO",
    "13-week rolling cash forecast, KPI dashboard, pricing and margin analysis, and lender or investor reporting.",
    "Monthly review meeting, with the forecast updated every week",
    <TextLink key="p" href="/services/business-accounting-advisory">
      Fractional CFO advisory from {formatPrice(cfo)}
    </TextLink>,
  ],
  [
    "QuickBooks cleanup",
    "Months of unreconciled accounts repaired, duplicates and undeposited funds cleared, and owner pay reclassified.",
    "One-time project with a written timeline, then a handoff to monthly books",
    <TextLink key="p" href="/services/bookkeeping-cleanup">
      QuickBooks cleanup from {formatPrice(cleanup)}
    </TextLink>,
  ],
];

const FAQS: readonly Faq[] = [
  {
    question: "Do you have a Salt Lake City office?",
    answer: `No. Our only office is in Park City at ${address.streetAddress}, about 25 to 30 minutes up I-80 from downtown Salt Lake City. Most Salt Lake Valley clients work with us by video and shared cloud books, and many visit the Kimball Junction office for year-end and planning meetings.`,
  },
  {
    question: "What does a fractional CFO do for a Salt Lake City company?",
    answer:
      "A fractional CFO gives you senior financial leadership for part of the month. We build and update a 13-week cash forecast, set up a KPI dashboard, analyze pricing and margins, and prepare the reports a lender, board, or investor expects. It fits companies that have outgrown basic bookkeeping but do not yet need a full-time CFO.",
  },
  {
    question: "How much does QuickBooks cleanup cost for a Salt Lake Valley business?",
    answer: `QuickBooks cleanup starts at ${formatPrice(cleanup)} as a fixed project fee. The quote depends on how many months are behind, how many accounts need reconciling, and whether several entities share the file. You see the fee in writing after the Free Tax and Books Review, before any work starts.`,
  },
  {
    question: "Can you help with payroll for remote employees who live outside Utah?",
    answer:
      "Yes. When an employee works from another state, the company usually needs to register in that state for withholding and unemployment insurance, and the employee's presence can create income tax filing duties for the business. We identify each registration, coordinate with your payroll platform, and keep payroll reconciled in the books.",
  },
  {
    question: "How do you handle a Salt Lake City owner with several LLCs and an S-Corp?",
    answer:
      "Each entity gets its own books, its own bank accounts, and a clear record of intercompany charges such as rent or management fees. We close all of them on the same monthly schedule, prepare consolidated reporting when you need the whole picture, and plan the returns and K-1s together so nothing is taxed twice or missed.",
  },
];

export default function SaltLakeCityPage() {
  return (
    <>
      <PageHero
        trail={[{ name: place.name, path: place.href }]}
        eyebrow="Salt Lake City and the Salt Lake Valley"
        title="Salt Lake City small business accountant and fractional CFO for growing companies"
        intro={`${siteConfig.name} serves Salt Lake City small business owners from our Park City office, 25 to 30 minutes up I-80. We work with multi-entity LLCs and S-Corps, tech and SaaS companies, and professional firms in Downtown Salt Lake City, Sugar House, Murray, Sandy, Draper, and the Lehi and Silicon Slopes corridor. We deliver cloud bookkeeping, a monthly financial close, QuickBooks cleanup, quarterly tax strategy, and fractional CFO support for flat fees. Every engagement starts with a Free Tax and Books Review and a written, fixed quote.`}
        answerQuestion="Who provides fractional CFO and small business accounting in Salt Lake City?"
        answer={`${siteConfig.name} provides cloud bookkeeping, monthly close, QuickBooks cleanup, quarterly tax planning, and fractional CFO services to Salt Lake Valley businesses from its Park City office. Clients work with us virtually or at our Kimball Junction office. Every engagement begins with a Free Tax and Books Review and a fixed fee in writing.`}
        secondaryCta={{ label: "Compare monthly packages", href: "/pricing" }}
      />

      <Section
        id="hybrid-access"
        heading="How Salt Lake Valley businesses work with our Kimball Junction office"
        intro="Salt Lake City clients get the same CPAs, the same bookkeepers, and the same fixed fees as our Park City clients, with most of the work done virtually and in-person meetings when they help."
      >
        <Prose>
          <p>
            Our only office is at {address.streetAddress} in Kimball Junction,
            about 25 to 30 minutes up I-80 from downtown Salt Lake City and a
            little longer from Sandy, Draper, and Lehi. We do not claim a Salt
            Lake City office, because we do not have one, and most valley
            clients never need it. Books live in QuickBooks Online or Xero,
            bank feeds and documents arrive digitally, and monthly reviews
            happen by video on a fixed schedule.
          </p>
          <p>
            Many Salt Lake Valley owners still like to meet in person for the
            things that deserve a table: a year-end planning session, a
            lender package, or a decision about adding an entity. Those
            meetings happen at the Kimball Junction office, which is an easy
            drive for anyone who already spends weekends in Park City. Office
            hours are {siteConfig.hours}.
          </p>
        </Prose>
      </Section>

      <Section
        id="neighborhoods"
        tone="stone"
        heading="Salt Lake Valley neighborhoods and cities we serve"
        intro="From the downtown core to the Lehi tech corridor, each part of the valley brings its own mix of companies and accounting questions."
      >
        <FeatureGrid items={NEIGHBORHOODS} />
      </Section>

      <Section
        id="service-delivery"
        heading="How we deliver accounting to Salt Lake City businesses"
        intro="This table compares the five services Salt Lake Valley companies use most: what each one covers, how often it happens, and where pricing starts."
      >
        <DataTable
          caption="Salt Lake City service delivery: cloud bookkeeping, monthly close, quarterly tax strategy, fractional CFO, and QuickBooks cleanup"
          columns={["Service", "What it covers", "Cadence and deliverable", "Starting price"]}
          rows={DELIVERY_ROWS}
          minWidth="min-w-[52rem]"
        />
        <div className="mt-10">
          <Prose>
            <h3>Which Salt Lake City service to start with</h3>
            <p>
              A Salt Lake City company with books more than a few months
              behind should start with a QuickBooks cleanup, because a monthly
              close, a tax projection, or a cash forecast built on unreconciled
              numbers will be wrong. A company with current books but no
              regular reporting usually starts with cloud bookkeeping and adds
              the monthly close as it grows. Owners with several entities, a
              board, or a lender add quarterly tax strategy and then a
              fractional CFO once the decisions get bigger than the
              bookkeeping. The{" "}
              <TextLink href="/pricing">transparent monthly accounting pricing</TextLink> page lists every
              package, and the free review tells you which one fits now.
            </p>
          </Prose>
        </div>
        <InlineCta text="Get a straight answer on whether your Salt Lake City business needs a cleanup, a monthly close, or a fractional CFO first." />
      </Section>

      <Section
        id="valley-realities"
        tone="stone"
        heading="Accounting challenges specific to Salt Lake Valley companies"
        intro="Salt Lake Valley businesses grow fast, add entities, and hire across state lines. These four issues drive most of our Salt Lake City engagements."
      >
        <Prose>
          <h3>Scaling multi-entity LLCs and S-Corps in Salt Lake City</h3>
          <p>
            Growing Salt Lake City companies often split into several
            entities: an S-Corp that operates the business, an LLC that owns
            the building, and sometimes a second operating company for a new
            location or product line. Each entity needs its own books, its own
            bank accounts, and documented intercompany charges. We close every
            entity on the same calendar, keep intercompany balances in agreement,
            and prepare consolidated reports when owners or lenders need the
            full picture. At tax time, the returns and owner K-1s are planned
            together, including whether the Utah PTET election at the {RATE}{" "}
            {YEAR} rate helps each owner. Our{" "}
            <TextLink href="/resources/2026-utah-small-business-tax-ptet-guide">
              2026 Utah tax rates, PTET deadline, and SALT cap guide
            </TextLink>{" "}
            shows the rate history, the December 31 payment rule, and the SALT
            phase-out figures behind that decision.
          </p>

          <h3>Tech and SaaS equity compensation along the Silicon Slopes corridor</h3>
          <p>
            Employees and founders in Lehi, Draper, and downtown Salt Lake City
            are often paid partly in restricted stock units, incentive stock
            options, or nonqualified options. Each one is taxed differently:
            RSUs are wages when they vest, NSOs create wage income when you
            exercise, and ISOs can trigger the alternative minimum tax in the
            year of exercise even with no sale. Employer withholding on equity
            is often lower than the real tax. Our{" "}
            <TextLink href="/industries/tech-founders-saas">
              tech founder and SaaS startup accounting
            </TextLink>{" "}
            page explains how we project and plan for each type.
          </p>

          <h3>Multi-state remote payroll for Salt Lake City employers</h3>
          <p>
            A Salt Lake City company that hires a remote employee in another
            state usually has to register there for state income tax
            withholding and unemployment insurance, and that employee&apos;s
            work can create a filing obligation for the business itself. These
            registrations are easy to miss until a notice arrives. We map where
            each employee works, confirm the registrations with your payroll
            platform, and keep the payroll accounts reconciled so the books
            match every filing.
          </p>

          <h3>QuickBooks cleanup for Salt Lake Valley businesses that outgrew their books</h3>
          <p>
            Fast growth is the most common reason a Salt Lake Valley QuickBooks
            file falls behind. Owners hire before they hire a bookkeeper, bank
            feeds keep importing, and a year later the reports no longer match
            the bank. A{" "}
            <TextLink href="/services/bookkeeping-cleanup">
              QuickBooks cleanup and catch-up project
            </TextLink>{" "}
            reconciles each month in order, fixes duplicates and miscoded
            payroll, and hands off a file that a monthly close can keep
            current.
          </p>
        </Prose>
      </Section>

      <LandingClose
        kind="location"
        currentHref={place.href}
        schema={SCHEMA}
        serviceReasons={{
          bookkeeping:
            "Cloud bookkeeping and a dependable monthly close give Salt Lake City owners, boards, and lenders numbers on a fixed date.",
          "bookkeeping-cleanup":
            "When growth outran the books, a fixed-fee cleanup brings every entity current before planning starts.",
          "tax-planning-preparation":
            "Quarterly projections, S-Corp salary reviews, and PTET modeling across every entity you own.",
          "business-accounting-advisory":
            "A fractional CFO adds cash forecasting, KPIs, and investor reporting without a full-time hire.",
        }}
        primaryLinks={{
          heading: "Industries we serve across the Salt Lake Valley",
          intro:
            "Salt Lake City clients come from every industry, and three of them have their own detailed pages.",
        }}
        secondaryLinks={{
          heading: "Other areas served by the same Park City team",
          intro:
            "Our Kimball Junction office also serves Park City and the Wasatch Back, and publishes a free Utah tax guide.",
        }}
        faqHeading="Questions Salt Lake City business owners ask before switching accountants"
        faqIntro="Office access, fractional CFO work, cleanup pricing, remote payroll, and multiple entities."
        faqs={FAQS}
        ctaTitle="See where your Salt Lake City books and taxes stand"
        ctaDescription="We review your prior-year return, your QuickBooks or Xero file, and your entity structure, then walk you through the findings by video or at our Kimball Junction office. There is no cost and no obligation."
      />
    </>
  );
}
