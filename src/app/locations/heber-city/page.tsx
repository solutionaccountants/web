import type { Metadata } from "next";
import type { Feature } from "@/components/FeatureGrid";
import { LocationBody } from "@/components/LocationBody";
import { PageHero } from "@/components/PageHero";
import type { Faq, LocationSchemaInput } from "@/lib/schema";
import { absoluteUrl, getLocation, siteConfig } from "@/lib/site-config";

const place = getLocation("heber-city");
const TITLE = "Heber City & Midway Accountants for Builders and Trades";
const DESCRIPTION =
  "Heber City, UT accounting for custom home builders, trades, and family-owned businesses: job costing, contractor 1099 compliance, local payroll, and tax planning.";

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
    { name: "Heber City" },
    { name: "Midway" },
    { name: "Charleston" },
    { name: "Daniel" },
    { name: "Wallsburg" },
    { name: "Hideout" },
    { name: "Wasatch County", type: "AdministrativeArea" },
  ],
};

const AREAS: readonly Feature[] = [
  {
    title: "Heber City",
    body: "The county seat is growing quickly, with new subdivisions, shops, and contractor yards spreading along US-40. Builders, trades, and retailers here add crews and equipment faster than their bookkeeping habits can keep up.",
  },
  {
    title: "Midway",
    body: "Inns, resorts, restaurants, wedding and event venues, and rental owners make Midway a seasonal hospitality town. We handle sales and lodging tax reporting, seasonal payroll, and the cash planning that carries a business through quieter months.",
  },
  {
    title: "Charleston, Daniel, and Wallsburg",
    body: "Ranches, farms, and rural family operations have their own accounting questions, from equipment purchases to income that arrives once or twice a year. We keep the farm and the household clearly separated and plan around the real calendar of the operation.",
  },
  {
    title: "Jordanelle, Hideout, and Deer Crest",
    body: "Second homes, rentals, and custom builds are concentrated around the reservoir, and Hideout sits on both sides of the Summit and Wasatch County line. We work with the builders and trades who serve these homes, and with the owners who rent them.",
  },
  {
    title: "Heber Valley commuter households",
    body: "Many households commute to Park City, Salt Lake, or Utah County while one spouse runs a side business or a trade. We prepare the personal and business returns together so the W-2 withholding, the business profit, and the estimated payments fit one plan.",
  },
  {
    title: "Contractors working on both sides of the county line",
    body: "A framer or electrician based in Heber may spend half the year on jobs in Park City. We code each job to its location in your books, so sales tax, job profit, and mileage all follow the work.",
  },
];

const INDUSTRIES: readonly Feature[] = [
  {
    title: "Custom home builders and general contractors",
    body: "A build can run for a year or more, and the books need to show each job's budget, actual costs, change orders, lender draws, and retainage as the work happens. We set up job costing in QuickBooks or Xero and prepare work-in-progress reports your lender and your return can rely on.",
  },
  {
    title: "Specialty trades",
    body: "Framers, excavators, electricians, plumbers, HVAC, concrete, and roofing companies run on trucks, tools, and crews. We track margin by job, plan equipment purchases around tax timing, and make sure the line between employee and subcontractor is drawn the right way.",
  },
  {
    title: "Family-owned businesses",
    body: "Family businesses often include relatives on payroll, shared vehicles, and personal spending that drifts into the business account. We clean up the structure, set fair pay for every family member working in the company, and build a plan for owner compensation and eventual succession.",
  },
  {
    title: "Midway hospitality and rental owners",
    body: "Event venues, inns, and vacation rentals earn most of their income in a few months. We forecast cash through the off-season, reconcile booking platform payouts, and keep sales and lodging tax filings tied to the same records as your return.",
  },
];

const LOCAL_NOTES: readonly Feature[] = [
  {
    title: "Contractor 1099 compliance",
    body: "Builders who pay subcontractors should collect a W-9 before the first payment, track payments by vendor all year, and file Forms 1099-NEC by January 31. The federal filing threshold changed for payments made starting in 2026, and we confirm the current number each January. We also collect each sub's certificate of insurance, since an uninsured subcontractor can raise your own workers' compensation premium at audit.",
  },
  {
    title: "Job costing that holds up with a lender",
    body: "Estimates, change orders, draws, and retainage should land in your books by job as they happen. Home builders may be able to choose between methods such as completed-contract and percentage-of-completion, and the choice changes when income is taxed. We run both comparisons before you commit.",
  },
  {
    title: "Local payroll for crews and seasonal staff",
    body: "Crews need Utah withholding and unemployment accounts, new-hire reporting, correct workers' compensation class codes, and overtime handled right. Framing and site work often slow in midwinter, so we plan payroll and cash around the months when jobs pause.",
  },
  {
    title: "Sales tax on materials across jurisdictions",
    body: "How Utah sales tax applies to materials a contractor installs depends on the type of contract. Jobs in Wasatch County and Summit County can also carry different local rates. We code purchases to each job and location so the tax is treated the same way in your books and on your returns.",
  },
];

const SIGNALS: readonly string[] = [
  "You cannot say what your last three jobs really earned until the work is done",
  "1099s are assembled each January from memory and a stack of checks",
  "Subcontractors are paid before W-9s and insurance certificates are on file",
  "Lender draws and your bank balance do not match your job reports",
  "Family members work in the business and no one has set their pay",
];

const FAQS: readonly Faq[] = [
  {
    question: "Can you set up job costing in QuickBooks for a custom home builder?",
    answer:
      "Yes. We set up each build as its own job with a budget by cost code, then record costs, change orders, draws, and retainage against it. You see budget versus actual during the build, and the same records support your lender reports and your tax return.",
  },
  {
    question: "What do Heber City contractors need to do for 1099 compliance?",
    answer:
      "Get a W-9 from every subcontractor before paying them, track payments by vendor through the year, and file the required 1099-NEC forms by January 31. Also keep each sub's certificate of insurance on file. Our team builds this into your monthly routine, so January is a review, not a scramble.",
  },
  {
    question: "Do you run payroll for small crews in Heber City and Midway?",
    answer:
      "Yes. We process payroll, handle federal and Utah withholding and unemployment filings, report new hires, and prepare year-end W-2s. We also help you set up the right workers' compensation classification, since the wrong one can lead to a large bill at audit.",
  },
  {
    question: "We work in both Wasatch and Summit counties. Does that complicate our books?",
    answer:
      "It can. Jobs in different jurisdictions may carry different local sales tax rates, and your crews may spend different amounts of time in each. We tag each job by location in QuickBooks or Xero, so tax filings, job profit, and mileage all follow the work.",
  },
  {
    question: "How do you help a family-owned business pay relatives correctly?",
    answer:
      "Family members who work in the business should be paid for the work they do, through payroll, with pay that matches the role. We review who is working, set up payroll accordingly, and look at whether your entity type and owner compensation are doing what they should. We then document it so it stands up to questions later.",
  },
];

export default function HeberCityPage() {
  return (
    <>
      <PageHero
        trail={[{ name: "Heber City", path: place.href }]}
        eyebrow="Heber City, Midway, and Wasatch County"
        title="Heber City and Midway accountants for builders, trades, and family businesses"
        intro="The Heber Valley is one of the fastest-growing parts of the Wasatch Back, and the businesses building it need books that keep pace. Our Park City team is a short drive over US-40 and works with owners across Wasatch County."
        answerQuestion="Who handles accounting for contractors and builders in Heber City, Utah?"
        answer="Solution Accountants LLC serves Heber City, Midway, and Wasatch County from our Park City office. Our team sets up job costing for custom home builders and trades, manages contractor 1099 compliance, runs local payroll, and prepares federal and Utah taxes for family-owned businesses and their owners."
        secondaryCta={{ label: "See our pricing", href: "/pricing" }}
      />
      <LocationBody
        slug={place.slug}
        schema={SCHEMA}
        areasHeading="Where we work in the Heber Valley and Wasatch Back"
        areasIntro="From Heber's growing commercial corridor to Midway's resorts and the ranches beyond, each part of Wasatch County has a different accounting rhythm."
        areas={AREAS}
        industriesHeading="The businesses we work with in Heber City and Midway"
        industriesIntro="Construction drives much of the valley's growth, and family-owned companies are the backbone of its economy."
        industries={INDUSTRIES}
        localHeading="Contractor, payroll, and tax details that matter in Wasatch County"
        localIntro="Building and trade businesses carry compliance duties that office-based companies never see."
        localNotes={LOCAL_NOTES}
        signalsTitle="Signs a Heber Valley contractor needs help"
        signals={SIGNALS}
        serviceReasons={{
          bookkeeping:
            "Monthly books with job costing show which builds and trades actually make money, while there is still time to change how you bid the next one.",
          "payroll-compliance":
            "Crew payroll, Utah filings, and year-end W-2 and 1099 forms stay on schedule, with workers' compensation classes set up correctly.",
          "tax-planning-preparation":
            "Equipment purchases, owner pay, and the choice of accounting method for long builds all change the tax bill, and we plan them before year end.",
          "business-accounting-advisory":
            "Cash forecasting around lender draws, slow winter months, and equipment purchases helps a growing contractor add crews without running short.",
        }}
        faqHeading="Questions we hear from Heber Valley owners"
        faqIntro="Plain answers on job costing, 1099s, payroll, and family businesses."
        faqs={FAQS}
        ctaTitle="Find out what your jobs really earn"
        ctaDescription="Our Park City team reviews your prior-year return and your current books, then shows you where job costing, payroll, or tax planning could help. There is no cost and no obligation."
      />
    </>
  );
}
