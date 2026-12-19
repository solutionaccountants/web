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
  getIndustry,
  getPricingTier,
  siteConfig,
} from "@/lib/site-config";

const industry = getIndustry("tech-founders-saas");

const bookkeeping = getPricingTier("bookkeeping-essentials");
const growth = getPricingTier("bookkeeping-growth");
const personalTax = getPricingTier("individual-tax");
const businessTax = getPricingTier("business-tax-planning");
const cfo = getPricingTier("fractional-cfo");

const TITLE = "Tech Founder & SaaS Accountant | Salt Lake City & Park City";
const DESCRIPTION =
  "Startup accounting and fractional CFO for Utah tech founders: RSU and ISO tax planning, 83(b) awareness, SaaS deferred revenue, and 13-week runway models.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: absoluteUrl(industry.href) },
  openGraph: {
    type: "website",
    url: absoluteUrl(industry.href),
    siteName: siteConfig.name,
    title: TITLE,
    description: DESCRIPTION,
  },
};

const SCHEMA: PageServiceInput = {
  path: industry.href,
  name: "Tech founder and SaaS startup accounting and fractional CFO services",
  serviceType: ["Startup accounting", "Fractional CFO", "Equity compensation tax planning", "Tax preparation"],
  description: DESCRIPTION,
  audience: "Tech founders, SaaS companies, and employees with equity compensation",
  tiers: [growth, personalTax, businessTax, cfo],
};

const CLIENTS: readonly Feature[] = [
  {
    title: "Founders of venture-backed and bootstrapped startups",
    body: "Founders in Lehi, Draper, downtown Salt Lake City, and Park City who need investor-ready books, a runway model, and a tax plan for their own founder shares.",
  },
  {
    title: "SaaS companies with recurring revenue",
    body: "Subscription software companies that bill monthly or annually, need deferred revenue handled correctly, and report MRR, churn, and margins to a board.",
  },
  {
    title: "Tech employees paid in equity",
    body: "Engineers, product leaders, and executives living in Park City or the Salt Lake Valley whose pay includes RSUs, ISOs, or NSOs from an employer that may be based in another state.",
  },
];

const STAGE_ROWS = [
  [
    "Formation and pre-seed",
    "Entity choice, founder stock and 83(b) elections, separate business bank accounts, and books on an accrual-ready chart of accounts from day one.",
    <TextLink key="e" href="/pricing">
      {bookkeeping.name}, from {formatPrice(bookkeeping)}
    </TextLink>,
  ],
  [
    "Seed: first revenue and first hires",
    "Deferred revenue for annual contracts, payroll registration for remote hires, R&D credit records, and quarterly tax estimates.",
    <TextLink key="e" href="/pricing">
      {growth.name}, from {formatPrice(growth)}
    </TextLink>,
  ],
  [
    "Series A: scaling the team",
    "A monthly close on a fixed date, board reporting, a 13-week cash runway model, and multi-state payroll and income tax registrations.",
    <TextLink key="e" href="/services/business-accounting-advisory">
      Fractional CFO, from {formatPrice(cfo)}
    </TextLink>,
  ],
  [
    "Series B and audit readiness",
    "Revenue recognition that holds up to an audit, budget against actual reporting, and cleaner entity and stock records.",
    <TextLink key="e" href="/services/business-accounting-advisory">
      Fractional CFO with a custom scope, from {formatPrice(cfo)}
    </TextLink>,
  ],
  [
    "Liquidity event, tender offer, or exit",
    "Qualified small business stock review, ISO and NSO exercise timing, estimated payments, and residency planning before the sale.",
    <TextLink key="e" href="/services/individual-high-earner-tax">
      {personalTax.name}, from {formatPrice(personalTax)}
    </TextLink>,
  ],
];

const FAQS: readonly Faq[] = [
  {
    question: "How are RSUs taxed for a Park City or Salt Lake City employee?",
    answer:
      "RSUs are taxed as wages when they vest, at their market value on that date, on both the federal and Utah returns. Employers usually withhold federal tax at a flat 22 percent supplemental rate up to $1 million, which is often less than a high earner's actual rate. We project the gap and set estimated payments so April holds no surprise.",
  },
  {
    question: "When do I need to file an 83(b) election?",
    answer:
      "Within 30 days after you receive stock that is subject to vesting, such as founder shares or an early exercise of options. There is no extension. Filing lets you pay tax on the value at grant, often close to zero for a new company, instead of on the value as each share vests. Talk with your attorney and with us before the deadline.",
  },
  {
    question: "Should I exercise my ISOs before year end?",
    answer:
      "It depends on the spread, your other income, and whether you plan to hold the shares. Exercising and holding ISOs can trigger the alternative minimum tax even though nothing was sold. We model the AMT effect of exercising different amounts in different years, so you can choose a plan before December 31.",
  },
  {
    question: "Do remote employees in other states create tax obligations for my startup?",
    answer:
      "Usually, yes. An employee working from another state typically requires the company to register there for income tax withholding and unemployment insurance, and that employee's work can create an income or franchise tax filing duty for the company. We map each employee's location and confirm registrations with your payroll provider.",
  },
  {
    question: "What does a fractional CFO cost for a Utah SaaS startup?",
    answer: `Fractional CFO support starts at ${formatPrice(cfo)} and includes a 13-week cash runway model, a KPI dashboard, and a monthly review. Earlier-stage companies often start with Growth Bookkeeping from ${formatPrice(growth)} and business tax planning from ${formatPrice(businessTax)}. Every fee is fixed in writing after the free review.`,
  },
];

export default function TechFoundersSaasPage() {
  return (
    <>
      <PageHero
        trail={[
          { name: "Industries", path: "/industries" },
          { name: industry.name, path: industry.href },
        ]}
        eyebrow="Tech founder and SaaS startup accounting"
        title="Accounting, equity tax planning, and fractional CFO support for Utah tech founders and SaaS companies"
        intro={`${siteConfig.name} serves tech founders, SaaS companies, and equity-compensated employees across Salt Lake City, the Lehi and Silicon Slopes corridor, and Park City. We deliver RSU, ISO, and NSO tax planning, 83(b) election awareness, multi-state remote payroll guidance, SaaS deferred revenue bookkeeping, R&D credit coordination, and 13-week cash runway models. Every engagement starts with a Free Tax and Books Review: we read your last return, your books, and your equity grants, then give you a written summary and a fixed quote.`}
        answerQuestion="What does a Utah tech founder need from an accountant?"
        answer="A Utah tech founder needs books on an accrual basis with SaaS deferred revenue recorded correctly, a 13-week cash runway model, payroll registered in every state where employees work, R&D credit records, and personal tax planning for founder shares, 83(b) elections, RSUs, ISOs, and NSOs."
        secondaryCta={{ label: "See startup accounting pricing", href: "/pricing" }}
      />

      <Section
        id="who-we-serve"
        heading="Tech founders and SaaS companies we work with"
        intro="We serve three groups in Utah's technology economy, from the Salt Lake Valley to Park City."
      >
        <FeatureGrid items={CLIENTS} />
      </Section>

      <Section
        id="equity-compensation"
        tone="stone"
        heading="RSU, ISO, and NSO equity compensation tax planning"
        intro="Equity compensation is taxed by type, and each type has a different trigger, a different rate, and a different planning window. Utah tech employees and Park City executives often hold more than one type."
      >
        <Prose>
          <h3>How restricted stock units are taxed</h3>
          <p>
            Restricted stock units are taxed as wages when they vest, at the
            share price on the vesting date, on the federal return and the
            Utah return. Employers usually withhold federal tax at a flat 22
            percent supplemental rate on the first $1 million of supplemental
            wages, and at 37 percent above that. For many Park City and Salt
            Lake City professionals, 22 percent is well below the real rate,
            so a balance comes due in April. We project the gap at each large
            vest and set estimated payments to cover it.
          </p>
          <h3>How incentive stock options and nonqualified options differ</h3>
          <p>
            Nonqualified stock options create wage income at exercise equal to
            the spread between the market price and the strike price.
            Incentive stock options create no regular income tax at exercise,
            but the spread counts for the alternative minimum tax if you hold
            the shares past year end. ISO shares held at least two years from
            grant and one year from exercise qualify for long-term capital
            gain treatment on sale. We model exercise amounts across several
            years so the AMT and the cash needed are planned, not discovered.
          </p>
          <h3>The 83(b) election for founders and early employees</h3>
          <p>
            Founders who receive stock that vests over time, and employees who
            early exercise options, can file an 83(b) election with the IRS to
            be taxed on the stock&apos;s value when it is received instead of
            as it vests. The election must be filed within 30 days of the
            transfer, and there is no extension. For a new company, the value
            at grant is often close to zero, so a missed deadline can turn a
            small tax into a large one later.
          </p>
          <h3>Qualified small business stock for C-Corp founders</h3>
          <p>
            Founders and early investors in a C-Corp may be able to exclude
            gain on qualified small business stock under Section 1202. For
            stock issued after July 4, 2025, the exclusion is 50 percent after
            three years, 75 percent after four, and 100 percent after five,
            subject to a per-issuer cap and an asset test at issuance. We
            track the holding periods and records you will need at exit.
          </p>
        </Prose>
      </Section>

      <Section
        id="growth-stages"
        heading="Accounting and tax priorities by startup growth stage"
        intro="A startup's accounting needs change with each funding stage. This table shows the main priority at each stage and the engagement we usually recommend."
      >
        <DataTable
          caption="Startup growth stage, core accounting and tax priority, and recommended engagement"
          columns={["Growth Stage", "Core Accounting & Tax Priority", "Recommended Engagement"]}
          rows={STAGE_ROWS}
          minWidth="min-w-[48rem]"
        />
        <InlineCta text="Not sure which stage your books are ready for? The free review checks your revenue setup, payroll registrations, and equity records." />
      </Section>

      <Section
        id="saas-revenue"
        tone="stone"
        heading="SaaS accrual accounting and deferred revenue bookkeeping"
        intro="SaaS companies are paid before they deliver, so cash in the bank and revenue earned are rarely the same number."
      >
        <Prose>
          <p>
            When a customer prepays an annual subscription, the payment is
            recorded as deferred revenue, a liability, and recognized as
            revenue month by month as the service is delivered. Implementation
            fees, usage charges, and multi-year contracts each follow their
            own pattern under the revenue recognition standard, ASC 606. Cash
            basis books overstate revenue in the month a big contract is paid
            and understate it for the rest of the year, which misleads
            founders, boards, and investors alike.
          </p>
          <p>
            We keep SaaS books on an accrual basis, maintain a deferred
            revenue schedule that ties to your billing system, and report
            monthly recurring revenue, churn, gross margin, and customer
            acquisition cost alongside the financial statements. Sales tax on
            software subscriptions varies by state, so we also flag states
            where your customer base may require registration.
          </p>
        </Prose>
      </Section>

      <Section
        id="payroll-rd-runway"
        heading="Remote payroll nexus, R&D credits, and 13-week cash runway models"
        intro="Three issues decide whether a growing Utah startup stays compliant and funded: where its people work, how it documents research, and how many weeks of cash it has."
      >
        <Prose>
          <h3>Multi-state remote payroll nexus for Utah startups</h3>
          <p>
            A Utah startup that hires an engineer in another state usually has
            to register there for state income tax withholding and
            unemployment insurance. That employee&apos;s presence can also
            create an income or franchise tax filing duty for the company.
            Registrations are easy to miss when a payroll platform onboards
            employees automatically, so we map each employee&apos;s work
            location quarterly and confirm every registration is in place.
          </p>
          <h3>R&D credit coordination for software companies</h3>
          <p>
            Software development often qualifies for the federal research
            credit. A qualified small business, generally one with under $5
            million in gross receipts and no gross receipts more than five
            years back, can apply up to $500,000 of the credit each year
            against payroll taxes instead of income tax. Domestic research
            costs can again be deducted in the year they are paid for tax
            years beginning in 2025, and Utah offers its own credit for
            qualified research in the state. We keep payroll and contractor
            costs organized by project and coordinate with a credit study
            provider when the claim justifies one.
          </p>
          <h3>13-week cash runway modeling for founders</h3>
          <p>
            A 13-week cash flow model shows week by week how much cash the
            company will have, based on actual receivables, payroll dates,
            vendor terms, and committed spending. It is the most reliable way
            to answer how long the runway really is and when to raise. Our{" "}
            <TextLink href="/services/business-accounting-advisory">
              fractional CFO and cash flow advisory
            </TextLink>{" "}
            service rebuilds the model each week and walks through it with you
            monthly. Founders based in the valley can read more on our{" "}
            <TextLink href="/locations/salt-lake-city">
              Salt Lake City small business accounting
            </TextLink>{" "}
            page.
          </p>
        </Prose>
        <InlineCta text="Want to know your real runway and your real tax bill on equity? Both start with the same free review." />
      </Section>

      <LandingClose
        kind="industry"
        currentHref={industry.href}
        schema={SCHEMA}
        serviceReasons={{
          bookkeeping:
            "Accrual books with deferred revenue schedules and board-ready monthly statements.",
          "business-accounting-advisory":
            "13-week runway models, KPI dashboards, and investor reporting from a fractional CFO.",
          "individual-high-earner-tax":
            "RSU, ISO, and NSO projections, 83(b) timing, and multi-state returns for founders and employees.",
          "payroll-compliance":
            "Payroll run on schedule, with Utah filings handled and other-state registrations flagged.",
        }}
        primaryLinks={{
          heading: "Where we serve tech founders and SaaS companies",
          intro:
            "Utah's tech economy runs from Lehi to Park City. We serve all of it from our Kimball Junction office.",
        }}
        secondaryLinks={{
          heading: "Related industries and guides for Utah founders",
          intro:
            "Founders often invest in real estate or build homes after a liquidity event. These pages cover the related accounting.",
        }}
        faqHeading="Tech founder and startup tax questions we answer most"
        faqIntro="RSUs, 83(b) elections, ISOs, remote employees, and fractional CFO pricing."
        faqs={FAQS}
        ctaTitle="See your runway and your equity tax picture clearly"
        ctaDescription="We review your last return, your books, your equity grants, and your payroll footprint, then walk you through the findings in plain English. There is no cost and no obligation."
      />
    </>
  );
}
