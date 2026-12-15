import type { Metadata } from "next";
import type { Feature } from "@/components/FeatureGrid";
import { LocationBody } from "@/components/LocationBody";
import { PageHero } from "@/components/PageHero";
import type { Faq, LocationSchemaInput } from "@/lib/schema";
import {
  absoluteUrl,
  getLocation,
  siteConfig,
  UTAH_INCOME_TAX,
} from "@/lib/site-config";

const place = getLocation("salt-lake-city");
const TITLE = "Salt Lake City Accountants for Multi-Entity Owners & Founders";
const DESCRIPTION =
  "Salt Lake City accounting for multi-entity LLCs and S-Corps, professional firms, and tech founders: Utah PTET planning, equity pay tax, and QuickBooks or Xero advisory.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: absoluteUrl(place.href) },
  openGraph: {
    type: "website",
    url: absoluteUrl(place.href),
    siteName: siteConfig.name,
    title: `${TITLE} | ${siteConfig.name}`,
    description: DESCRIPTION,
  },
};

const SCHEMA: LocationSchemaInput = {
  path: place.href,
  name: place.name,
  description: DESCRIPTION,
  areas: [
    { name: "Salt Lake City" },
    { name: "Sugar House", type: "AdministrativeArea" },
    { name: "Millcreek" },
    { name: "Holladay" },
    { name: "Draper" },
    { name: "Sandy" },
    { name: "Salt Lake County", type: "AdministrativeArea" },
    { name: "Wasatch Front", type: "AdministrativeArea" },
  ],
};

const AREAS: readonly Feature[] = [
  {
    title: "Salt Lake City and downtown",
    body: "Law firms, medical groups, design studios, startups, and restaurants fill the downtown core and the neighborhoods around it. These owners usually need clean monthly reporting for partners, investors, or lenders, not just a year-end return.",
  },
  {
    title: "Sugar House",
    body: "Independent restaurants, retailers, creative studios, and wellness businesses give Sugar House its character. Point-of-sale data, tips, inventory, and thin margins make accurate monthly books the best way to see whether a good-looking month was a profitable one.",
  },
  {
    title: "Millcreek and Holladay",
    body: "Consultants, physicians, financial professionals, and owners of established companies often run their businesses from these neighborhoods. Profit is strong, so entity structure, retirement contributions, and owner pay get most of our attention.",
  },
  {
    title: "Draper and the south end of the valley",
    body: "Draper sits close to the tech and life sciences companies of the Silicon Slopes corridor. We work with founders and executives here whose personal returns involve stock options, restricted stock units, and income from companies based in other states.",
  },
  {
    title: "Sandy and the South Valley",
    body: "Dental and medical practices, auto and home services, builders, and growing retailers anchor Sandy's business community. Payroll, equipment purchases, and a second location are the common reasons owners call us.",
  },
  {
    title: "The Wasatch Front corridor",
    body: "From Murray and Midvale to Lehi and Ogden, many clients work with us entirely online. Cloud accounting, secure document sharing, and video meetings mean distance along I-15 never slows your close.",
  },
];

const INDUSTRIES: readonly Feature[] = [
  {
    title: "Growing multi-entity LLCs and S-Corps",
    body: "An operating company, a holding company, and a real estate LLC each need their own books, and money that moves between them needs a paper trail. We keep separate files, record intercompany loans correctly, track each owner's basis, and report across entities so you see the whole group.",
  },
  {
    title: "Professional service firms",
    body: "Law, medical, dental, engineering, marketing, and advisory firms have partners to pay, client money to protect, and billing to track. We handle trust and retainer accounting, partner and owner compensation, retirement plan timing, and reporting on work in progress and receivables.",
  },
  {
    title: "Remote tech founders and executives with equity pay",
    body: "Incentive and nonqualified stock options, restricted stock units, 83(b) elections, and company sales create large, uneven tax bills. We project each vest or exercise, compare withholding with the real tax, and prepare Utah and other-state returns for people who live here and work for companies elsewhere.",
  },
  {
    title: "Cloud-first QuickBooks and Xero advisory",
    body: "Many Salt Lake companies run on payment, payroll, expense, and billing tools that feed their books automatically. We review every connection, reconcile what flows in, set a monthly close schedule, and build dashboards that answer the questions your investors and managers ask.",
  },
];

const LOCAL_NOTES: readonly Feature[] = [
  {
    title: "Utah PTET planning for S-Corps and partnerships",
    body: `Utah taxes income at a flat ${UTAH_INCOME_TAX.rate} for ${UTAH_INCOME_TAX.year}. An S-Corp or partnership that elects pass-through entity tax (PTET) pays that tax at the entity level, which can turn a state tax capped on personal returns into a business deduction. The election needs both a projection and a payment before December 31, so Salt Lake owners should review it in the fall.`,
  },
  {
    title: "Several entities, several Utah filings",
    body: "Each entity files its own Utah return, and each owner's personal return depends on the K-1s from all of them. When one entity is late or wrong, every owner's return waits. We prepare the whole family of returns together, so basis, distributions, and the PTET credit agree across them.",
  },
  {
    title: "Equity pay and state tax for remote workers",
    body: "Utah taxes residents on income from all sources and gives credit for tax paid to another state on the same income. Founders and executives who live in Draper or Holladay and work for a company elsewhere should confirm where each vest or exercise is taxed, and whether the employer's default withholding is enough.",
  },
  {
    title: "Sales tax for online and multi-location sellers",
    body: "Remote sellers can create Utah sales tax obligations once their sales into the state pass its economic nexus threshold, and Salt Lake County locations can carry different local rates. We set up the filing calendar and reconcile each return to your sales records.",
  },
];

const SIGNALS: readonly string[] = [
  "You own two or more entities and they share a bank account or a credit card",
  "Your equity vests with default withholding and no projection of the real tax",
  "No one has compared your S-Corp salary with what is reasonable for the work",
  "Connected apps feed your QuickBooks or Xero file and no one reconciles them",
  "The Utah PTET election was never discussed before December 31",
];

const FAQS: readonly Faq[] = [
  {
    question: "Do you work with Salt Lake clients in person or remotely?",
    answer:
      "Our office is in Park City, about a 35-minute drive down I-80 from downtown Salt Lake. Most Salt Lake clients work with us through cloud accounting, secure document sharing, and video meetings, and we are glad to meet at our Park City office when that suits you better.",
  },
  {
    question: "Should my Salt Lake S-Corp or partnership elect the Utah PTET?",
    answer:
      "It depends on how much Utah tax the entity pays, how much of the state tax your owners could already deduct on their personal returns, and your cash position. We project the year in the fall, compare the election with and without, and tell you plainly whether it saves money. If it does, the election and payment are due by December 31.",
  },
  {
    question: "How are RSUs and stock options taxed for Utah residents who work for out-of-state companies?",
    answer:
      "The federal tax follows the type of equity and the timing of the vest or exercise. Utah taxes residents on all income, with a credit for tax paid to another state on the same income, and your employer may also have withheld for another state. We project each event, compare the withholding to the real tax, and prepare every return involved.",
  },
  {
    question: "How do you manage the books for several related entities?",
    answer:
      "Each entity gets its own file in QuickBooks or Xero with a consistent chart of accounts, so results can be compared and combined. We record loans and transfers between entities as they happen, reconcile them every month, and give you a combined view alongside each entity's own statements.",
  },
  {
    question: "Which accounting integrations and tools can you support?",
    answer:
      "We work in QuickBooks and Xero and connect them to the payroll, payment, expense, and billing tools most Salt Lake companies use. During your free review we look at what is connected, how each feed reaches the books, and where a reconciliation step is missing.",
  },
];

export default function SaltLakeCityPage() {
  return (
    <>
      <PageHero
        trail={[{ name: "Salt Lake City", path: place.href }]}
        eyebrow="Salt Lake City and the Wasatch Front"
        title="Salt Lake City accountants for multi-entity owners, professional firms, and tech founders"
        intro="Salt Lake owners are building companies with more entities, more employees, and more complicated pay than a basic tax preparer can handle. Our Park City team works with them online and in person, with the same year-round planning every client receives."
        answerQuestion="Who provides tax and bookkeeping for growing businesses in Salt Lake City, Utah?"
        answer="Solution Accountants LLC serves Salt Lake City, Sugar House, Millcreek, Holladay, Draper, Sandy, and the Wasatch Front from our Park City office. Our team handles multi-entity LLC and S-Corp accounting, Utah pass-through entity tax planning, equity compensation tax for founders and executives, and cloud-based QuickBooks and Xero advisory."
        secondaryCta={{ label: "See our pricing", href: "/pricing" }}
      />
      <LocationBody
        slug={place.slug}
        schema={SCHEMA}
        areasHeading="Where we work in the Salt Lake Valley and along the Wasatch Front"
        areasIntro="Each part of the valley has its own mix of owners, industries, and accounting needs."
        areas={AREAS}
        industriesHeading="The businesses and owners we work with in Salt Lake"
        industriesIntro="Our Salt Lake clients tend to be growing, with more entities, more staff, and more complicated pay each year."
        industries={INDUSTRIES}
        localHeading="Utah tax and entity details that matter in Salt Lake"
        localIntro="Owners in a growing market face more elections, more filings, and more cross-state questions."
        localNotes={LOCAL_NOTES}
        signalsTitle="Signs a Salt Lake owner has outgrown the current setup"
        signals={SIGNALS}
        serviceReasons={{
          bookkeeping:
            "Separate, reconciled books for each entity, with a monthly close schedule, give owners and investors numbers they can trust.",
          "business-accounting-advisory":
            "Dashboards, forecasting, and a review of every connected app turn a QuickBooks or Xero file into a management tool.",
          "tax-planning-preparation":
            "We project the year each fall, review the Utah PTET election, and prepare the full family of entity and owner returns together.",
          "individual-high-earner-tax":
            "Stock options, RSUs, K-1s, and multi-state income get projected before the event, not explained after it.",
        }}
        faqHeading="Questions we hear from Salt Lake owners"
        faqIntro="Straight answers about entities, the PTET election, and equity pay."
        faqs={FAQS}
        ctaTitle="See how your entities, books, and taxes fit together"
        ctaDescription="Our Park City team reviews your prior-year returns, your QuickBooks or Xero file, and your entity structure, then walks you through the results in plain English. There is no cost and no obligation."
      />
    </>
  );
}
