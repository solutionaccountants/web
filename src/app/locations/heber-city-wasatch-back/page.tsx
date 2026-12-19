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

const place = getLocation("heber-city-wasatch-back");
const { rate: RATE, year: YEAR } = UTAH_INCOME_TAX;
const { address } = siteConfig;

const cleanup = getPricingTier("cleanup-project");
const bookkeeping = getPricingTier("bookkeeping-essentials");
const growth = getPricingTier("bookkeeping-growth");
const custom = getPricingTier("bookkeeping-custom");
const businessTax = getPricingTier("business-tax-planning");

const TITLE = "Heber City Accountant & Wasatch Back Bookkeeping, Utah";
const DESCRIPTION =
  "Heber City, Midway, and Kamas accounting for builders, trades, ranch and land owners, and service firms: QuickBooks cleanup, job costing, S-Corp and PTET.";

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
  name: "Heber City and Wasatch Back bookkeeping and tax planning services",
  serviceType: ["Bookkeeping", "Job costing", "QuickBooks cleanup", "Tax planning"],
  description: DESCRIPTION,
  areas: [
    { name: "Heber City" },
    { name: "Midway" },
    { name: "Daniel" },
    { name: "Charleston" },
    { name: "Kamas" },
    { name: "Coalville" },
    { name: "Wasatch County", type: "AdministrativeArea" },
    { name: "Summit County", type: "AdministrativeArea" },
  ],
  tiers: [cleanup, bookkeeping, growth, businessTax],
};

const TOWNS: readonly Feature[] = [
  {
    title: "Heber City",
    body: "Heber City is the Wasatch Back's commercial center, with general contractors, excavation and concrete companies, auto and equipment shops, restaurants, and a growing list of medical and professional offices. New construction keeps many of these businesses busy, and their books have to keep up with the job count.",
  },
  {
    title: "Midway",
    body: "Midway's resorts, wedding and event venues, restaurants, and guest homes follow a strong summer and holiday calendar. Lodging and sales tax, seasonal staff, and owners who also hold rental property are the usual threads we pull together.",
  },
  {
    title: "Daniel",
    body: "Daniel's larger lots attract custom home builders, owners with shops and equipment, and families who run a trade or a small ranch operation from home. Separating business, ranch, and personal spending is often the first project.",
  },
  {
    title: "Charleston",
    body: "Charleston, along Deer Creek, mixes agricultural land, recreation businesses, and rural properties held for the long term. Land and ranch holdings bring property tax assessment and depreciation questions that a standard small business setup does not cover.",
  },
  {
    title: "Kamas",
    body: "Kamas, at the gateway to the Uinta Mountains, is home to outfitters, builders, ranches, and owner-operated service businesses. Seasonal revenue and equipment-heavy operations make cash planning and depreciation timing important here.",
  },
  {
    title: "Coalville",
    body: "Coalville, the Summit County seat, has agricultural operations, trades, and family-owned businesses with long histories. Many are ready to move from a shoebox and a spreadsheet to clean QuickBooks books and a real tax plan.",
  },
];

const BOTTLENECK_ROWS = [
  [
    "QuickBooks file a year or more behind after a busy building season",
    "No reliable numbers for a bank draw, a bid, or the tax return, and a rushed extension in April.",
    <>
      <TextLink key="s" href="/services/bookkeeping-cleanup">
        QuickBooks cleanup and catch-up
      </TextLink>
      , reconciled month by month with a fixed project fee
    </>,
    `From ${formatPrice(cleanup)}`,
  ],
  [
    "Every job lumped into one income account with no job costing",
    "You cannot tell which homes or projects earned the margin you bid, so the next bid repeats the same mistakes.",
    "Job costing set up in QuickBooks by project, with materials, labor, and subcontractors tracked to each job",
    `Growth Bookkeeping from ${formatPrice(growth)}`,
  ],
  [
    "Subcontractors paid all year without W-9s on file",
    "A January scramble for tax ID numbers, late 1099 filings, and possible penalties.",
    "W-9 collection at first payment, vendor tracking, and on-time 1099 filing",
    `Included in bookkeeping from ${formatPrice(bookkeeping)}`,
  ],
  [
    "Ranch, land, and rental holdings mixed into the operating company's books",
    "Lost depreciation, unclear basis when land is sold, and liability that crosses from one asset to another.",
    "Separate books for each entity or holding, with intercompany charges documented",
    `${custom.name}: ${formatPrice(custom)}`,
  ],
  [
    "Profitable LLC still taxed as a sole proprietor, with no S-Corp or PTET review",
    "Self-employment tax on every dollar of profit, and no use of the Utah PTET election.",
    <>
      <TextLink key="s" href="/services/tax-planning-preparation">
        S-Corp and Utah PTET tax planning
      </TextLink>
      , modeled from current books before year end
    </>,
    `From ${formatPrice(businessTax)}`,
  ],
];

const FAQS: readonly Faq[] = [
  {
    question: "Do you work with clients in Heber City and Midway, or only in Park City?",
    answer: `We serve the whole Wasatch Back from our Park City office at ${address.streetAddress} in Kimball Junction, a short drive up US-40 from Heber City. Heber City, Midway, Daniel, Charleston, Kamas, and Coalville clients meet us there or by video, and their books live in the cloud so nothing waits on a drive.`,
  },
  {
    question: "Can you set up job costing in QuickBooks for a Heber City builder?",
    answer:
      "Yes. We set up each home or project as its own job in QuickBooks, code materials, labor, equipment, and subcontractor costs to it, and report gross margin by job every month. Builders can then compare actual cost to the original bid before the next bid goes out.",
  },
  {
    question: "When should a Wasatch County contractor become an S-Corp?",
    answer:
      "Usually once profit is steady enough to pay the owner a reasonable salary and still leave meaningful profit on top, because the S-Corp saves self-employment tax only on the profit above that salary. Payroll costs and extra filings come with the election, so we model your actual numbers before recommending it.",
  },
  {
    question: "How do you handle ranch and land holdings in Wasatch and Summit County?",
    answer:
      "We keep each holding in its own books, track purchase price and improvements so the basis is right when land is sold, and depreciate fences, buildings, and equipment correctly. If land is assessed under Utah's Farmland Assessment Act, we keep the production and income records that support it and coordinate with your attorney on entity structure.",
  },
  {
    question: "What does QuickBooks cleanup cost for a Wasatch Back business?",
    answer: `QuickBooks cleanup starts at ${formatPrice(cleanup)} as a fixed project fee. The quote depends on how many months are behind, how many accounts need reconciling, and how many jobs or entities share the file. It is set in writing after the Free Tax and Books Review, before any work begins.`,
  },
];

export default function HeberCityWasatchBackPage() {
  return (
    <>
      <PageHero
        trail={[{ name: place.name, path: place.href }]}
        eyebrow="Heber City, Midway, Kamas, and the Wasatch Back"
        title="Heber City accountant and Wasatch Back bookkeeper for builders, trades, and local owners"
        intro={`${siteConfig.name} is the CPA and accounting team for Heber City, Midway, Daniel, Charleston, Kamas, and Coalville, working from our Park City office at ${address.streetAddress} in Kimball Junction. We serve custom home builders, trades and contractors, ranch and land owners, and fast-growing local service businesses. We deliver QuickBooks cleanup, job costing, monthly bookkeeping, and proactive S-Corp and Utah PTET tax planning for flat fees. Every engagement starts with a Free Tax and Books Review and a written, fixed quote.`}
        answerQuestion="Who provides bookkeeping and tax planning in Heber City and the Wasatch Back?"
        answer={`${siteConfig.name} provides QuickBooks cleanup, job costing, monthly bookkeeping, and S-Corp and PTET tax planning to Heber City, Midway, Kamas, and Coalville businesses from its Park City office. Work starts with a Free Tax and Books Review and a fixed fee in writing.`}
        secondaryCta={{ label: "See fixed-fee pricing", href: "/pricing" }}
      />

      <Section
        id="access"
        heading="How Heber City, Midway, and Kamas clients reach our office"
        intro="Solution Accountants LLC serves the Wasatch Back from one office in Kimball Junction, Park City. We do not claim an office in Heber City or Kamas."
      >
        <Prose>
          <p>
            Heber City and Midway clients reach our office at{" "}
            {address.streetAddress} with a drive north on US-40 to I-80.
            Kamas and Oakley clients come in on State Route 248 through Park
            City, and Coalville clients take I-80 west. Most Wasatch Back
            owners only make the trip for year-end planning or a lender
            meeting. The rest of the year, books stay current in QuickBooks
            Online, receipts and statements arrive digitally, and monthly
            reviews happen by phone or video, which suits builders and ranch
            owners who spend their days on a job site rather than in an
            office.
          </p>
        </Prose>
      </Section>

      <Section
        id="towns"
        tone="stone"
        heading="Wasatch Back towns we serve, from Heber City to Coalville"
        intro="The Wasatch Back covers two counties and very different local economies. These six towns make up most of our client list east of Park City."
      >
        <FeatureGrid items={TOWNS} />
      </Section>

      <Section
        id="bottlenecks"
        heading="Common Wasatch Back accounting bottlenecks and our fixed-fee fixes"
        intro="These five problems come up again and again with Heber City, Midway, and Kamas owners. Each has a defined fix and a starting price, with the final fee set in writing after the free review."
      >
        <DataTable
          caption="Common Wasatch Back accounting bottlenecks, what they cost, and the fixed-fee solution for each"
          columns={["Accounting bottleneck", "What it costs you", "Our fixed-fee solution", "Starting price"]}
          rows={BOTTLENECK_ROWS}
          minWidth="min-w-[52rem]"
        />
        <InlineCta text="Recognize one of these bottlenecks? The free review measures how far behind the books are and quotes one fixed fee to fix it." />
      </Section>

      <Section
        id="wasatch-back-realities"
        tone="stone"
        heading="Accounting realities for Wasatch Back builders, trades, and landowners"
        intro="Heber Valley and the Kamas Valley are growing quickly, and the businesses that build and serve them face a specific set of accounting and tax issues."
      >
        <Prose>
          <h3>Custom home builders in Heber City and Midway</h3>
          <p>
            A Heber City or Midway custom home builder may carry several homes
            at once, each with its own draw schedule, change orders, and
            subcontractors. Without job costing, every home flows into one
            income account and the owner cannot tell which build made money.
            We set up each home as a job in QuickBooks, track costs against the
            original budget, and match bank draws to the work completed. For
            builders with larger or longer projects, we also prepare a
            work-in-progress schedule. Our{" "}
            <TextLink href="/industries/construction-contractors">
              construction accounting and contractor bookkeeping
            </TextLink>{" "}
            page explains the full method.
          </p>

          <h3>Trades and contractors across Wasatch and Summit County</h3>
          <p>
            Excavators, framers, electricians, plumbers, and finish trades in
            the Wasatch Back pay subcontractors and buy equipment all year.
            Collecting a W-9 before the first payment keeps 1099 season simple,
            and timing a truck or machine purchase against the Section 179 and
            bonus depreciation rules can lower the tax bill in a strong year.
            We track equipment, payroll, and subcontractor payments in the
            books monthly, so those decisions come from real numbers in the
            fall rather than a guess in April. When a busy season has already
            left the file behind, our{" "}
            <TextLink href="/services/bookkeeping-cleanup">
              QuickBooks cleanup and catch-up bookkeeping for Park City and
              Wasatch Back businesses
            </TextLink>{" "}
            reconciles the missing months, sorts subcontractor payments for
            1099s, and sets up job costing for a fixed fee.
          </p>

          <h3>Ranch, land, and real estate holdings in the Wasatch Back</h3>
          <p>
            Many Wasatch Back families hold ranch land, acreage, or rental
            property alongside an operating business. Each holding should have
            its own books and, often, its own entity, so its income, expenses,
            and basis are clear when it is sold or passed on. Land assessed
            under Utah&apos;s Farmland Assessment Act, often called greenbelt,
            has to keep meeting agricultural use and production standards, and
            a change in use can bring a rollback tax. We keep the records that
            support each holding and coordinate structure questions with your
            attorney. Owners who rent a Jordanelle, Midway, or Deer Valley home
            by the night can compare licensing and lodging tax rules in our{" "}
            <TextLink href="/resources/park-city-short-term-rental-tax-guide-2026">
              Park City short-term rental tax guide for 2026
            </TextLink>
            .
          </p>

          <h3>Clean QuickBooks and S-Corp and PTET planning for growing service businesses</h3>
          <p>
            Landscaping, snow removal, cleaning, property care, and other
            Wasatch Back service businesses have grown with the valley, and
            many owners are still filing as sole proprietors on profit that
            justifies an S-Corp. Once books are clean and current, we model a
            reasonable owner salary, the payroll cost of the election, and the
            Utah PTET election at the {YEAR} flat rate of {RATE}, then show
            the result before you decide. The PTET payment is due by December
            31 for calendar-year entities, so the review needs to happen in the
            fall.
          </p>
        </Prose>
      </Section>

      <LandingClose
        kind="location"
        currentHref={place.href}
        schema={SCHEMA}
        serviceReasons={{
          "bookkeeping-cleanup":
            "A fixed-fee QuickBooks cleanup brings a Wasatch Back file current before the next bank draw or tax deadline.",
          bookkeeping:
            "Monthly books with job costing show each project's margin while there is still time to act on it.",
          "tax-planning-preparation":
            "S-Corp salary, Section 179 timing, and the Utah PTET election, modeled from current books before year end.",
          "payroll-compliance":
            "Crew payroll and subcontractor 1099s handled on schedule, with Utah filings kept current.",
        }}
        primaryLinks={{
          heading: "Industries we serve in the Wasatch Back",
          intro:
            "Builders and real estate owners make up much of our Heber City and Kamas client list. Each industry has its own detailed page.",
        }}
        secondaryLinks={{
          heading: "Other areas served from our Kimball Junction office",
          intro:
            "The same team serves Park City and the Salt Lake Valley, and publishes a free Utah tax guide for owners.",
        }}
        faqHeading="Questions Heber City and Wasatch Back owners ask about accounting"
        faqIntro="Office access, job costing, S-Corp timing, land holdings, and cleanup pricing."
        faqs={FAQS}
        ctaTitle="See where your Wasatch Back books and taxes stand"
        ctaDescription="We review your prior-year return, your QuickBooks file, and your entity setup, then walk you through the findings by phone, by video, or at our Kimball Junction office. There is no cost and no obligation."
      />
    </>
  );
}
