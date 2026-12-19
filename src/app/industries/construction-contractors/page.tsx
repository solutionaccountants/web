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

const industry = getIndustry("construction-contractors");

const cleanup = getPricingTier("cleanup-project");
const growth = getPricingTier("bookkeeping-growth");
const businessTax = getPricingTier("business-tax-planning");
const cfo = getPricingTier("fractional-cfo");

const TITLE = "Construction Accounting & Contractor Bookkeeping, Utah";
const DESCRIPTION =
  "Contractor bookkeeping and construction accounting in Park City and Salt Lake City: QuickBooks job costing, WIP schedules, progress billing, and 1099s.";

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
  name: "Construction accounting and contractor bookkeeping",
  serviceType: ["Construction accounting", "Job costing", "Contractor bookkeeping", "Tax planning"],
  description: DESCRIPTION,
  audience: "Construction contractors, custom home builders, and trades",
  tiers: [growth, cleanup, businessTax, cfo],
};

const CLIENTS: readonly Feature[] = [
  {
    title: "Custom home builders",
    body: "Builders in Park City, Heber City, and Midway who carry several homes at once, each with its own draw schedule, change orders, allowances, and subcontractors.",
  },
  {
    title: "General and commercial contractors",
    body: "Contractors bidding tenant improvements, remodels, and light commercial work across the Salt Lake Valley, where progress billing, retainage, and lender reporting drive the accounting.",
  },
  {
    title: "Specialty trades",
    body: "Excavation, concrete, framing, electrical, plumbing, HVAC, roofing, and finish trades that run crews, buy equipment, and pay subcontractors every week.",
  },
];

const METRIC_ROWS = [
  [
    "Gross margin by job",
    "Shows which jobs, customers, and job types earn the margin you bid, so the next estimate is based on fact instead of memory.",
    "Every cost coded to a job in QuickBooks; monthly job profitability report comparing actual cost to estimate.",
  ],
  [
    "Over and under billings",
    "Billing ahead of the work inflates profit and hides a cash problem; billing behind starves cash you have already earned.",
    "Monthly work-in-progress schedule comparing percent complete with percent billed on every open job.",
  ],
  [
    "Labor burden rate",
    "Payroll taxes, workers' compensation, and benefits can add a large share on top of each wage dollar. Bids that ignore it lose money on every hour.",
    "Burden calculated from actual payroll and insurance costs and applied to job labor each month.",
  ],
  [
    "Retainage receivable",
    "Retainage held by owners or general contractors is earned revenue that is not yet cash, and it is easy to forget to bill.",
    "Retainage tracked by job in its own account, with release dates on the receivables report.",
  ],
  [
    "Backlog",
    "Signed work not yet performed tells you whether to hire, buy equipment, or bid harder next quarter.",
    "Contract value less revenue earned to date, reported by job and in total each month.",
  ],
  [
    "Days sales outstanding",
    "Slow-paying customers and late progress billings are the most common reason a profitable contractor runs short of cash.",
    "Receivables aging by customer and job, reviewed monthly with a collection list.",
  ],
];

const FAQS: readonly Faq[] = [
  {
    question: "Can you set up job costing in QuickBooks Online for a contractor?",
    answer:
      "Yes. We set up each job as a project in QuickBooks Online, build cost codes for materials, labor, equipment, and subcontractors, and connect payroll and bills to the right job. You get a job profitability report every month that compares actual cost to the estimate.",
  },
  {
    question: "What is a WIP schedule, and does my construction company need one?",
    answer:
      "A work-in-progress schedule lists every open job with its contract value, estimated cost, cost to date, percent complete, and billings, then shows whether you are over or under billed. Contractors with bonding, a line of credit, or jobs that run longer than a month or two usually need one, and lenders and sureties often ask for it.",
  },
  {
    question: "Which subcontractors need a 1099 from my construction business?",
    answer:
      "Generally, unincorporated subcontractors such as sole proprietors and most LLCs taxed as partnerships or sole proprietors, once your payments to them for the year reach the federal reporting threshold, which is $2,000 for payments made in 2026. We collect a W-9 before the first payment so the information is ready in January.",
  },
  {
    question: "Should I buy equipment before year end to lower my taxes?",
    answer:
      "Only if you need the equipment. Section 179 and bonus depreciation can let you deduct much or all of the cost in the year it is placed in service, but the purchase still uses cash or adds debt. We project your year-end profit first, then show the tax effect of buying now against waiting.",
  },
  {
    question: "How much does construction bookkeeping cost?",
    answer: `Most contractors with job costing fit our Growth Bookkeeping package, which starts at ${formatPrice(growth)}. Contractors whose books are behind start with a QuickBooks cleanup from ${formatPrice(cleanup)}, and business tax planning starts at ${formatPrice(businessTax)}. Every fee is fixed in writing after the Free Tax and Books Review.`,
  },
];

export default function ConstructionContractorsPage() {
  return (
    <>
      <PageHero
        trail={[
          { name: "Industries", path: "/industries" },
          { name: industry.name, path: industry.href },
        ]}
        eyebrow="Construction accounting and contractor bookkeeping"
        title="Construction accounting and contractor bookkeeping for Utah builders and trades"
        intro={`${siteConfig.name} keeps the books for custom home builders, general contractors, and specialty trades in Park City, Heber City, and the Salt Lake Valley. We deliver QuickBooks job costing, monthly work-in-progress schedules, progress billing support, subcontractor 1099 compliance, equipment depreciation planning, and QuickBooks cleanup for trades, all for flat monthly fees. Every engagement starts with a Free Tax and Books Review: we read your last return and your QuickBooks file, then give you a written summary and a fixed quote.`}
        answerQuestion="What does construction accounting include for a Utah contractor?"
        answer="Construction accounting tracks revenue and cost by job, not just by month. For Utah contractors it covers QuickBooks job costing, a work-in-progress schedule that shows over and under billings, progress billing and retainage, subcontractor W-9s and 1099s, and planning for Section 179 and bonus depreciation on equipment."
        secondaryCta={{ label: "See contractor bookkeeping pricing", href: "/pricing" }}
      />

      <Section
        id="who-we-serve"
        heading="Construction companies we keep the books for"
        intro="We work with three kinds of construction businesses across Summit County, Wasatch County, and the Salt Lake Valley. Each one needs job-level numbers, delivered monthly."
      >
        <FeatureGrid items={CLIENTS} />
      </Section>

      <Section
        id="job-costing"
        tone="stone"
        heading="QuickBooks job costing by project for contractors"
        intro="Job costing assigns every dollar of revenue and cost to the project it belongs to, so a contractor can see the profit on each job instead of one blended number for the month."
      >
        <Prose>
          <p>
            In QuickBooks Online, we set up each contract as its own project
            and build a short list of cost codes that matches how you estimate:
            materials, labor, equipment, subcontractors, permits, and other
            direct costs. Supplier bills, receipts, and payroll are coded to a
            job when they are entered, not reconstructed at year end. Labor is
            loaded with its real burden, so the job report reflects what an
            hour actually costs you.
          </p>
          <p>
            Each month you receive a job profitability report that compares
            actual cost with the original estimate and any approved change
            orders. A framing job that ran 20 percent over on labor shows up
            while the crew is still on site, not when the tax return is filed.
            That same report becomes the basis for the next bid.
          </p>
        </Prose>
      </Section>

      <Section
        id="metrics"
        heading="The contractor financial metrics we track every month"
        intro="These six numbers tell a contractor whether the business is making money, collecting it, and ready for the next job. Each one comes from books that are closed monthly."
      >
        <DataTable
          caption="Contractor financial metrics: why each one matters and how we track it"
          columns={["Contractor Financial Metric", "Why It Matters", "How We Track It"]}
          rows={METRIC_ROWS}
          minWidth="min-w-[48rem]"
        />
        <InlineCta text="Find out which of these six numbers your books can produce today. The free review checks your job setup and your last tax return." />
      </Section>

      <Section
        id="wip-progress-billing"
        tone="stone"
        heading="WIP schedules and progress billing for construction companies"
        intro="A work-in-progress schedule and accurate progress billing keep a contractor's revenue, cash, and lender reporting in agreement."
      >
        <Prose>
          <h3>How a construction WIP schedule works</h3>
          <p>
            A work-in-progress schedule lists every open job with its contract
            value, estimated total cost, cost to date, and amount billed. From
            those figures it calculates percent complete and the revenue
            earned to date. When billings exceed earned revenue, the job is
            over billed, which is a liability. When billings lag, the job is
            under billed, which is an asset you have not yet invoiced. We
            prepare the schedule monthly and post the adjustment, so the Profit
            and Loss reflects work actually performed.
          </p>
          <h3>Progress billing and retainage for Utah contractors</h3>
          <p>
            Commercial and larger residential contracts are usually billed in
            stages against a schedule of values, often on AIA-style pay
            applications, with retainage held until completion. We reconcile
            each pay application to the job&apos;s costs, track retainage in
            its own receivable account, and flag release dates so retainage is
            billed on time. Lenders and sureties who ask for a WIP schedule
            receive one that ties to your financial statements.
          </p>
          <h3>Tax accounting methods for long-term contracts</h3>
          <p>
            For federal tax, contractors whose average annual gross receipts
            fall under the small business threshold, which is indexed for
            inflation and is $32 million for tax years beginning in 2026, can
            often use the completed-contract or another simplified method for
            contracts expected to finish within two years. Larger contractors
            generally must use the percentage-of-completion method. We review
            which methods you qualify for and whether a change would help.
          </p>
        </Prose>
      </Section>

      <Section
        id="subcontractor-1099"
        heading="Subcontractor 1099 compliance for construction businesses"
        intro="Construction companies pay more subcontractors than almost any other industry, which makes 1099 reporting a year-round task rather than a January one."
      >
        <Prose>
          <p>
            We collect a Form W-9 from each subcontractor before the first
            payment, record the tax classification, and track payments by
            vendor in QuickBooks throughout the year. Payments made in 2026
            are generally reportable on Form 1099-NEC once a subcontractor
            reaches $2,000 for the year, up from the $600 threshold that
            applied for many years. Payments to corporations are generally not
            reportable, and payments made by credit card are reported by the
            card processor instead.
          </p>
          <p>
            Keeping current certificates of insurance on file matters as well.
            A subcontractor without workers&apos; compensation coverage can
            become your cost at audit time. We note missing certificates
            during the monthly close, so you can ask for them while you still
            have leverage with the vendor.
          </p>
        </Prose>
      </Section>

      <Section
        id="equipment-depreciation"
        tone="stone"
        heading="Equipment depreciation and Section 179 planning for contractors"
        intro="Trucks, excavators, trailers, and tools are a contractor's largest purchases, and the timing of each one changes the tax bill."
      >
        <Prose>
          <p>
            Federal law allows contractors to deduct the cost of qualifying
            equipment faster than its useful life. Section 179 lets a business
            expense equipment in the year it is placed in service, up to
            $2,560,000 for tax years beginning in 2026. The limit phases out
            dollar for dollar once qualifying property placed in service during
            the year exceeds $4,090,000, and the deduction cannot create a
            loss. Bonus
            depreciation was restored to 100 percent for qualifying property
            acquired after January 19, 2025, and it can create a loss. Heavy
            trucks and SUVs have their own rules.
          </p>
          <p>
            A faster deduction is not always the better one. Expensing a
            machine in a modest year can waste deductions that would be worth
            more in a stronger one, and selling equipment later can bring the
            deduction back as ordinary income. We keep a fixed asset schedule
            for every piece of equipment, project the year in the fall, and
            show the after-tax cost of buying now against buying after
            January 1.
          </p>
        </Prose>
      </Section>

      <Section
        id="quickbooks-cleanup-trades"
        heading="QuickBooks cleanup for trades and contractors"
        intro="Busy building seasons are the most common reason a contractor's QuickBooks file falls behind, and job costing cannot start until it is current."
      >
        <Prose>
          <p>
            A typical contractor cleanup reconciles every bank, card, and loan
            account month by month, separates equipment purchases from
            repairs, moves owner draws out of expenses, and fixes payroll that
            was entered as one lump sum. Where possible we also reassign past
            costs to jobs, so you get at least a partial picture of last
            year&apos;s job margins. Our{" "}
            <TextLink href="/services/bookkeeping-cleanup">
              QuickBooks cleanup and catch-up bookkeeping
            </TextLink>{" "}
            service quotes one fixed fee from {formatPrice(cleanup)} before
            any work begins. Builders in{" "}
            <TextLink href="/locations/heber-city-wasatch-back">
              Heber City and the Wasatch Back
            </TextLink>{" "}
            often start here after a busy season.
          </p>
        </Prose>
        <InlineCta text="Books behind after a busy season? Get a fixed cleanup quote and a job costing plan from one free review." />
      </Section>

      <LandingClose
        kind="industry"
        currentHref={industry.href}
        schema={SCHEMA}
        serviceReasons={{
          bookkeeping:
            "Monthly bookkeeping with job costing and a WIP schedule, closed on a fixed date every month.",
          "bookkeeping-cleanup":
            "A fixed-fee cleanup brings a contractor's QuickBooks file current so job costing can start.",
          "tax-planning-preparation":
            "Section 179 timing, S-Corp owner pay, and Utah PTET modeling before year end.",
          "payroll-compliance":
            "Crew payroll, Utah payroll filings, and subcontractor 1099s handled on schedule.",
        }}
        primaryLinks={{
          heading: "Where we serve construction companies in Utah",
          intro:
            "We work with builders and trades across three areas, all from our Park City office in Kimball Junction.",
        }}
        secondaryLinks={{
          heading: "Other industries and guides for Utah business owners",
          intro:
            "Many contractors also own rental property or plan to sell the company. These pages cover the related topics.",
        }}
        faqHeading="Construction accounting questions from Utah contractors"
        faqIntro="Job costing, WIP schedules, 1099s, equipment purchases, and pricing."
        faqs={FAQS}
        ctaTitle="See what your job numbers are really telling you"
        ctaDescription="We review your QuickBooks job setup, your last tax return, and your entity structure, then show you what a monthly job costing close would look like. There is no cost and no obligation."
      />
    </>
  );
}
