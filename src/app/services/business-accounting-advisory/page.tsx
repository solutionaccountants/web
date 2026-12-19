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
import { KpiSnapshotCard } from "@/components/visuals/KpiSnapshotCard";
import { serviceSchema, type Faq } from "@/lib/schema";
import {
  absoluteUrl,
  ENGAGEMENT_PROMISE,
  formatPrice,
  getPricingTier,
  getService,
  siteConfig,
} from "@/lib/site-config";

// This page also answers /services/fractional-cfo, which 301-redirects here
// (next.config.ts), so the two never compete in search.
const service = getService("business-accounting-advisory");
const tier = getPricingTier("fractional-cfo");
const price = formatPrice(tier);
const TITLE = "Fractional CFO in Park City & Salt Lake City, Utah";
const DESCRIPTION = `Fractional CFO and cash flow advisory for Park City and Salt Lake City businesses: 13-week forecasts, KPI dashboards, and margins. From ${price}, flat fee.`;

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

const DELIVERABLES: readonly Feature[] = [
  {
    title: "13-week rolling cash flow forecast",
    body: "A week-by-week projection of cash in and cash out for the next 13 weeks, updated every week with actual results. It shows a shortfall while there is still time to act.",
  },
  {
    title: "KPI dashboard and monthly review",
    body: "The five to eight numbers that drive your business, on one page, with plain-language notes on what moved. A monthly meeting turns the dashboard into decisions.",
  },
  {
    title: "Pricing and margin analysis",
    body: "What each service, product, property, or job really earns after direct costs. Margin analysis often shows that the busiest work is not the most profitable.",
  },
  {
    title: "Lender and investor reporting",
    body: "Reporting packages, covenant tracking, and projections that a bank or investor can rely on, prepared before they ask rather than after.",
  },
  {
    title: "Entity and capital strategy",
    body: "Whether to stay an LLC or elect S-Corp status, when to borrow versus fund growth from cash, and how distributions affect both taxes and runway.",
  },
  {
    title: "Budgets and scenario planning",
    body: "An annual budget built from your real cost structure, plus what-if models for a new hire, a second location, a price change, or a slow season.",
  },
];

/** Controller vs. Fractional CFO vs. Full-Time CFO. */
const ROLE_ROWS = [
  [
    "Main job",
    "Close the books accurately and on time; run accounting controls.",
    "Look ahead: forecast cash, set strategy, and guide major decisions.",
    "Lead finance full time, including a team, systems, and investor relations.",
  ],
  [
    "Cost",
    "A mid-level accounting salary in house, or a monthly outsourced fee.",
    `Flat monthly fee, starting at ${price} at ${siteConfig.name}.`,
    "A full executive salary plus benefits, and often equity.",
  ],
  [
    "Core deliverables",
    "Reconciliations, month-end close, financial statements, and internal controls.",
    "13-week cash flow forecast, KPI dashboard, budgets, margin analysis, and lender or investor reporting.",
    "Everything a fractional CFO provides, plus fundraising, M&A, and management of a finance team.",
  ],
  [
    "Typical revenue stage",
    "Any business that needs accurate monthly numbers.",
    "Roughly $1 million to $20 million in annual revenue, or earlier when borrowing or raising capital.",
    "Usually well above $20 million in revenue, or preparing for an institutional raise or sale.",
  ],
  [
    "Time commitment",
    "Ongoing every month.",
    "A set number of days or meetings per month.",
    "Full time.",
  ],
] as const;

const SIGNS: readonly string[] = [
  "The business is profitable on paper, but cash always feels tight",
  "You cannot say how many weeks of payroll the bank balance would cover",
  "A slow season, a big purchase, or a tax payment has caught you short",
  "A lender, partner, or buyer wants projections you cannot easily produce",
  "You are deciding whether to hire, open a location, or raise prices",
  "Your bookkeeper reports the past, but no one forecasts the future",
];

const FAQS: readonly Faq[] = [
  {
    question: "How much does a fractional CFO cost in Park City?",
    answer: `Fractional CFO and cash flow advisory at ${siteConfig.name} starts at ${price} as a flat monthly fee. The exact fee depends on the number of entities, the reporting your lenders or investors need, and how often you want review meetings. It is confirmed in writing after the Free Tax and Books Review.`,
  },
  {
    question: "What is the difference between a fractional CFO and a controller?",
    answer:
      "A controller makes sure past results are recorded accurately and on time. A fractional CFO uses those results to look ahead: forecasting cash, testing decisions, and reporting to lenders and investors. Most growing businesses need accurate books first, then CFO-level planning built on top of them.",
  },
  {
    question: "What is a 13-week cash flow forecast?",
    answer:
      "A 13-week cash flow forecast projects cash coming in and going out, week by week, for the next quarter. It is updated every week with actual results, so it shows a cash shortfall weeks before it happens. Lenders often ask for one when a business is borrowing or under pressure.",
  },
  {
    question: "Can a fractional CFO help a seasonal Park City business?",
    answer:
      "Yes. Park City and Wasatch Back businesses often earn most of their revenue in ski season and summer, then pay fixed costs through the spring and fall shoulder seasons. A fractional CFO forecasts those swings, sets how much cash to hold back in peak months, and lines up credit before the slow season starts.",
  },
  {
    question: "Do we need clean books before hiring a fractional CFO?",
    answer:
      "Yes, because a forecast built on wrong numbers is a guess. If the books are behind, a fixed-fee QuickBooks cleanup comes first, then monthly bookkeeping keeps the data current so every forecast and dashboard starts from reconciled numbers.",
  },
  {
    question: "Is there a long-term contract for fractional CFO services?",
    answer: `No. ${ENGAGEMENT_PROMISE} The engagement agreement sets the scope, the monthly fee, and how either side can end the service.`,
  },
];

export default function FractionalCfoPage() {
  return (
    <>
      <PageHero
        trail={[
          { name: "Services", path: "/services" },
          { name: service.name, path: service.href },
        ]}
        eyebrow={service.name}
        title="Fractional CFO and cash flow advisory for Park City and Salt Lake City businesses"
        intro={`A fractional CFO gives your business senior financial leadership part time: 13-week cash flow forecasts, KPI dashboards, margin analysis, and lender-ready reporting. We serve established owners in Park City, the Wasatch Back, and the Salt Lake Valley. Fractional CFO service starts at ${price} as a flat fee, scoped in writing after a Free Tax and Books Review.`}
        answerQuestion="What does a fractional CFO do, and what does it cost?"
        answer={`A fractional CFO forecasts your cash, tracks the numbers that drive profit, and helps you decide on hiring, pricing, financing, and structure, without the cost of a full-time executive. At ${siteConfig.name}, it starts at ${price}. It begins with a free review of your books and tax position, then a fixed, written scope.`}
        secondaryCta={{ label: "See fractional CFO pricing", href: "/pricing" }}
      />

      <Section
        id="deliverables"
        heading="What a fractional CFO delivers each month"
        intro="Fractional CFO and cash flow advisory at Solution Accountants includes six core deliverables. Each one is built on reconciled monthly books, so the advice reflects what is really happening in the business."
      >
        <FeatureGrid items={DELIVERABLES} />
      </Section>

      <Section
        id="cfo-comparison"
        tone="stone"
        heading="Controller vs. fractional CFO vs. full-time CFO"
        intro="A controller, a fractional CFO, and a full-time CFO do different jobs at different costs. This table compares the three roles by cost, deliverables, and the revenue stage where each one usually fits."
      >
        <DataTable
          caption="Controller vs. Fractional CFO vs. Full-Time CFO: cost, deliverables, and best revenue stage"
          columns={["Comparison", "Controller", "Fractional CFO", "Full-time CFO"]}
          rows={ROLE_ROWS}
          minWidth="min-w-[52rem]"
        />
        <div className="mt-10">
          <Prose>
            <h3>Which finance role fits a growing Utah business</h3>
            <p>
              Most owner-operated businesses in Park City and the Salt Lake
              Valley do not need a full-time CFO, but they outgrow
              bookkeeping alone once decisions involve hiring, borrowing, or
              a second location. A fractional CFO fills that gap: the same
              forecasting and strategy a full-time CFO provides, for a
              predictable monthly fee and a set number of meetings.
            </p>
          </Prose>
        </div>
      </Section>

      <Section
        id="cash-flow-forecast"
        heading="How a 13-week rolling cash flow forecast works"
        intro="A 13-week rolling cash flow forecast is the core tool of fractional CFO work. It projects every week of the next quarter, then rolls forward one week at a time."
      >
        <Prose>
          <h3>What goes into the 13-week forecast</h3>
          <p>
            The forecast starts from your actual bank balance and lists
            expected receipts from customers, payroll dates, rent, loan
            payments, vendor bills, sales tax and lodging tax remittances,
            and federal and Utah estimated tax payments. Each line is dated
            to the week it will clear the bank, not the month it is earned.
          </p>
          <h3>Why weekly beats monthly for cash planning</h3>
          <p>
            A monthly Profit & Loss can show a profit while the bank account
            runs short in the second week, when payroll and rent land before
            customer payments arrive. A weekly cash forecast shows that gap
            in advance, so you can delay a purchase, collect faster, or draw
            on a credit line before it becomes a problem.
          </p>
          <h3>How the forecast is kept accurate</h3>
          <p>
            Every week, the prior week&apos;s forecast is compared with what
            actually happened. Lines that miss are corrected, and the
            forecast adds a new thirteenth week. Over a few months, the
            forecast becomes reliable enough to plan hiring and financing
            around.
          </p>
        </Prose>
        <InlineCta
          text={`Want to see your next 13 weeks of cash? Fractional CFO service starts at ${price}, and the first step is a free review of your books.`}
        />
      </Section>

      <Section
        id="seasonal-cash"
        tone="stone"
        heading="Seasonal cash management for Park City and Wasatch Back businesses"
        intro="Park City, Deer Valley, Heber City, and Wasatch Back businesses earn most of their revenue in ski season and summer. Seasonal cash management plans the shoulder seasons before they arrive."
        aside={<KpiSnapshotCard />}
      >
        <Prose>
          <p>
            Restaurants, lodging and property managers, ski and outdoor
            outfitters, and contractors in Summit County and Wasatch County
            face the same pattern: strong months that fund the slow ones. A
            fractional CFO sets a cash reserve target in the peak months,
            schedules large purchases and tax payments around the seasons,
            and arranges a line of credit while the financial statements
            look their strongest, not after the slow season starts.
          </p>
          <p>
            The KPI dashboard tracks the measures that matter for seasonal
            businesses, such as weeks of fixed costs covered by cash, gross
            margin by season, and labor cost as a share of revenue. Each
            monthly review compares them with the same season last year.
          </p>
        </Prose>
      </Section>

      <Section
        id="margins-reporting"
        heading="Pricing, margin analysis, and lender or investor reporting"
        intro="Fractional CFO work answers two questions owners ask most: which work actually makes money, and what will a lender or investor need to see."
      >
        <Prose>
          <h3>Pricing and margin analysis</h3>
          <p>
            Margin analysis breaks revenue and direct costs out by service,
            product, property, job, or location. The result shows which work
            earns the most per hour of labor and which quietly loses money.
            Pricing recommendations then follow from real costs rather than
            from what competitors charge.
          </p>
          <h3>Lender and investor reporting</h3>
          <p>
            Banks and investors want consistent monthly or quarterly
            reporting: financial statements, a cash forecast, covenant
            calculations, and a short narrative on results. A fractional CFO
            prepares that package on a schedule and answers follow-up
            questions, which makes the next request for credit or capital
            faster and easier.
          </p>
          <h3>Entity and capital strategy</h3>
          <p>
            Decisions about S-Corp status, owner salary, distributions, and
            borrowing affect both cash and taxes. The fractional CFO models
            the cash side and coordinates with{" "}
            <TextLink href="/services/tax-planning-preparation">
              Utah tax planning and PTET election modeling
            </TextLink>{" "}
            so a good business decision never creates a tax surprise.
          </p>
        </Prose>
      </Section>

      <Section
        id="signs"
        tone="stone"
        heading="Signs your business is ready for a fractional CFO"
        intro="A fractional CFO is worth the fee when an owner faces decisions that bookkeeping alone cannot answer. These six signs are the most common."
        aside={<PricingCards tiers={[tier]} />}
      >
        <ItemList items={SIGNS} variant="dot" />
        <div className="mt-8">
          <Prose>
            <p>
              If the books are not current yet, start with a fixed-fee{" "}
              <TextLink href="/services/bookkeeping-cleanup">
                QuickBooks cleanup and catch-up
              </TextLink>
              , then add{" "}
              <TextLink href="/services/bookkeeping">
                monthly bookkeeping and financial reporting
              </TextLink>
              . Every package and starting rate is listed on our{" "}
              <TextLink href="/pricing">transparent pricing page</TextLink>.
            </p>
            <p>
              Venture-backed and SaaS companies can read how runway models and
              deferred revenue fit together on our{" "}
              <TextLink href="/industries/tech-founders-saas">
                tech founder and SaaS startup accounting
              </TextLink>{" "}
              page, and growing companies in the valley can see how we work
              with them on our{" "}
              <TextLink href="/locations/salt-lake-city">
                Salt Lake City small business accounting
              </TextLink>{" "}
              page.
            </p>
          </Prose>
        </div>
      </Section>

      <Section
        id="faq"
        heading="Fractional CFO questions from Park City and Salt Lake City owners"
        intro="Cost, scope, and fit for fractional CFO and cash flow advisory, answered plainly."
      >
        <div className="max-w-3xl">
          <FaqSection faqs={FAQS} />
        </div>
      </Section>

      <RelatedServices
        currentSlug={service.slug}
        reasons={{
          bookkeeping:
            "Every forecast and dashboard runs on reconciled monthly books, so bookkeeping is the foundation of CFO work.",
          "tax-planning-preparation":
            "Entity, salary, and cash decisions have tax effects. Utah tax planning models them before you act.",
          "payroll-compliance":
            "Labor is the largest cost for most businesses. Payroll puts the hiring plan into action every pay period.",
        }}
      />

      <CtaBanner
        title="See your next 13 weeks of cash"
        description="Our Park City team reviews your books, cash position, and tax picture, then scopes fractional CFO support in writing. The review is free and carries no obligation."
      />
      <JsonLd data={serviceSchema(service, [tier])} />
    </>
  );
}
