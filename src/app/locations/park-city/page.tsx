import type { Metadata } from "next";
import type { Feature } from "@/components/FeatureGrid";
import { LocationBody } from "@/components/LocationBody";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import type { Faq, LocationSchemaInput } from "@/lib/schema";
import { absoluteUrl, getLocation, siteConfig } from "@/lib/site-config";

const place = getLocation("park-city");
const TITLE = "Park City Accountants for Seasonal Businesses & Rentals";
const DESCRIPTION =
  "Park City, UT accounting team for ski-town cash flow, short-term rental and property management books, local service businesses, and multi-state high earners.";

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
    { name: "Park City" },
    { name: "Old Town Park City", type: "AdministrativeArea" },
    { name: "Kimball Junction", type: "AdministrativeArea" },
    { name: "Snyderville Basin", type: "AdministrativeArea" },
    { name: "Deer Valley", type: "AdministrativeArea" },
    { name: "Kamas" },
    { name: "Oakley" },
    { name: "Coalville" },
    { name: "Summit County", type: "AdministrativeArea" },
  ],
};

const AREAS: readonly Feature[] = [
  {
    title: "Old Town and Main Street",
    body: "Restaurants, galleries, boutiques, and lodging on and around Main Street earn most of their year in a few busy stretches. Tips, gift cards, and thin margins make a clean monthly close the difference between knowing your profit and guessing at it.",
  },
  {
    title: "Kimball Junction and the Snyderville Basin",
    body: "Professional offices, medical and wellness practices, fitness studios, retailers, and growing service companies work here year-round. Revenue is steadier, but payroll, equipment, and expansion decisions come faster than a once-a-year accountant can follow.",
  },
  {
    title: "Deer Valley and Empire Pass",
    body: "Many owners here live in Park City part of the year and have businesses, jobs, or investments in other states. We coordinate the Utah return with the other states involved and keep rental program income separate from personal use.",
  },
  {
    title: "Park Meadows, Prospector, and Silver Springs",
    body: "Established neighborhoods with home-based consultants, trades, and local service providers. Many owners here have a mix of business income, a rental unit, and a growing family, so we plan the personal and business sides of the return together.",
  },
  {
    title: "Pinebrook, Jeremy Ranch, and Summit Park",
    body: "Commuter-friendly neighborhoods of owner-operators, remote employees, and consultants. Several clients here work for companies in other states, which adds withholding and state filing questions we sort out early in the year.",
  },
  {
    title: "Kamas, Oakley, Coalville, and eastern Summit County",
    body: "Ranches, outfitters, builders, and family businesses make up the eastern end of the county. Equipment purchases, seasonal labor, and mixed personal and business spending are the usual starting points for our work.",
  },
];

const INDUSTRIES: readonly Feature[] = [
  {
    title: "Seasonal hospitality and ski-town cash flow",
    body: "Restaurants, lodging, retail, rental shops, and guides can earn most of their profit between December and March. We build a twelve-month cash forecast, set aside money for slow-month rent and payroll, time line of credit draws, and keep sales tax and tip reporting current while the doors are busiest.",
  },
  {
    title: "Short-term rental and property management accounting",
    body: "Property managers hold guest and owner money that is not theirs, and owners need statements they can trust. We separate management fees, owner funds, cleaning fees, and platform payouts, reconcile each payout net of fees, and track expenses by property so each rental's real profit is visible.",
  },
  {
    title: "Local service businesses",
    body: "Snow removal and landscaping, cleaning and property care, trades, salons, trainers, and practices all run on repeat customers and seasonal swings. We set up job or location reporting, keep payroll accurate for part-year crews, and flag the months when cash will be tight.",
  },
  {
    title: "Multi-state high-earning residents",
    body: "Executives, founders, and investors who call Park City home often earn income elsewhere: stock compensation, K-1s, or a business in another state. Our team prepares the combined federal, Utah, and other-state picture and projects it before year end.",
  },
];

const LOCAL_NOTES: readonly Feature[] = [
  {
    title: "Sales and lodging taxes on rentals and local sales",
    body: "Park City and Summit County add local sales and transient room taxes on top of the Utah state rate. Nightly rentals are generally licensed locally and owe these taxes, and booking platforms collect some of them in some situations. We check which taxes are collected for you, which you must file yourself, and that each return agrees with your books. Rates and rules change, so we confirm them each year.",
  },
  {
    title: "Property tax on second homes and nightly rentals",
    body: "Utah's residential exemption lowers the taxable value of a primary residence, and a second home or nightly rental generally does not qualify for it. That cost belongs in each property's profit analysis, and we include it when owners decide whether a rental is working.",
  },
  {
    title: "Estimated payments that follow a seasonal year",
    body: "When most of a year's income lands in winter, equal quarterly payments can overpay early and still miss the real picture. For businesses that earn unevenly, we look at the annualized income method so payments follow actual earnings and cash on hand.",
  },
  {
    title: "Residency and the Utah return",
    body: "Utah treats you as a resident if your domicile is here, or if you meet its day-count and permanent-home tests. Other states apply their own tests, and the days you spend in Park City count. We document your facts, prepare each state return, and claim credits for tax paid to another state on the same income.",
  },
];

const SIGNALS: readonly string[] = [
  "Your best three months pay for the other nine, and no written cash plan covers the slow ones",
  "Airbnb, VRBO, or property manager payouts land in your books as one lump deposit",
  "You use and rent a Summit County home and are unsure how the days and expenses are split",
  "Utah and another state have both taxed, or both ignored, the same income",
  "Quarterly payments were set from last year instead of this winter's actual bookings",
];

const FAQS: readonly Faq[] = [
  {
    question: "Which Park City neighborhoods and Summit County towns do you serve?",
    answer:
      "Our office is in Park City, and we serve clients in Old Town, Park Meadows, Prospector, Kimball Junction, the Snyderville Basin, Pinebrook, Jeremy Ranch, Summit Park, Deer Valley, Empire Pass, Kamas, Oakley, and Coalville. Books live in cloud accounting, so we work the same way anywhere in Summit County, and we also serve Heber City and the Greater Salt Lake Area.",
  },
  {
    question: "How do you handle cash flow for a seasonal Park City business?",
    answer:
      "We start with your last two years of monthly results to see the real shape of your season, then build a twelve-month forecast that shows the cash you need to carry through slow months. We update it quarterly, so decisions about hiring, inventory, and credit lines come from your actual numbers rather than a hunch.",
  },
  {
    question: "Can you do the books for a short-term rental or a property management company?",
    answer:
      "Yes. For owners, we track income and expenses by property and reconcile each platform payout. For managers, we keep owner funds, guest deposits, and management fees separate and prepare owner statements. We also review how the rental is treated on the tax return, since the length of guest stays and your involvement change the rules.",
  },
  {
    question: "I live in Deer Valley part of the year and have income from another state. Where do I file?",
    answer:
      "It depends on your domicile, where you spend your days, and where the income is earned. Many owners in this position file a Utah return and at least one other state return, with a credit to prevent paying twice on the same income. We gather your facts, prepare each return, and plan the year ahead so withholding and estimates match the final result.",
  },
  {
    question: "What does a Park City accounting engagement cost?",
    answer:
      "We charge flat fees agreed in writing before work starts, and our pricing page lists the starting points for monthly bookkeeping, cleanup projects, and tax planning. The Free Tax & Books Review shows what a fair fee looks like for your situation before you commit to anything.",
  },
];

export default function ParkCityPage() {
  return (
    <>
      <PageHero
        trail={[{ name: "Park City", path: place.href }]}
        eyebrow="Park City, Utah"
        title="Park City accountants who understand ski-town cash flow, rentals, and local owners"
        intro="We are based in Park City and work with owners who earn their living here and with residents whose income comes from everywhere else. Our team keeps the books current, plans the tax, and answers questions before they become expensive."
        answerQuestion="Who provides bookkeeping and tax services in Park City, Utah?"
        answer="Solution Accountants LLC is a Park City, Utah accounting firm. Our team provides monthly bookkeeping, tax planning and preparation, payroll, and advisory for seasonal hospitality businesses, short-term rental owners, local service companies, and multi-state high earners in Park City, Kimball Junction, the Snyderville Basin, Deer Valley, and across Summit County."
        secondaryCta={{ label: "See our pricing", href: "/pricing" }}
      />
      <Section
        id="office"
        heading="Our Park City office"
        intro="Our office is in the Kimball Junction and Newpark area of Park City, close to the Snyderville Basin."
      >
        <address className="text-lg not-italic text-ink">
          {siteConfig.name}
          <br />
          {siteConfig.address.streetAddress}
          <br />
          {siteConfig.address.city}, {siteConfig.address.state}{" "}
          {siteConfig.address.postalCode}
        </address>
        <p className="mt-4">
          <a
            href={siteConfig.googleBusinessProfileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-accent underline underline-offset-4 hover:text-accent-strong"
          >
            Get directions on Google Maps
          </a>
        </p>
      </Section>
      <LocationBody
        slug={place.slug}
        schema={SCHEMA}
        areasHeading="Where we work in Park City and Summit County"
        areasIntro="Each part of the Park City area has its own mix of businesses and its own accounting questions."
        areas={AREAS}
        industriesHeading="The businesses and owners we work with in Park City"
        industriesIntro="Park City runs on ski season, summer visitors, rentals, construction, and owner-operated companies. We plan around that rhythm."
        industries={INDUSTRIES}
        localHeading="Local tax and operating details that matter in Summit County"
        localIntro="The rules that affect a Park City owner are not the same as those for an owner in a flat, year-round market."
        localNotes={LOCAL_NOTES}
        signalsTitle="Signs a Park City owner needs a closer look"
        signals={SIGNALS}
        serviceReasons={{
          bookkeeping:
            "Seasonal businesses cannot wait for a once-a-year cleanup. Monthly closes show whether a busy winter is really profitable, and reconcile every rental payout.",
          "business-accounting-advisory":
            "A rolling twelve-month cash forecast helps you plan staffing, inventory, and credit lines around ski season instead of reacting to it.",
          "tax-planning-preparation":
            "We project winter income before year end, so estimated payments and year-end purchases match what you actually earned.",
          "individual-high-earner-tax":
            "For owners with income in several states, rental properties, or stock pay, we prepare one coordinated personal return picture.",
        }}
        faqHeading="Questions we hear from Park City owners"
        faqIntro="Straight answers about seasons, rentals, and where you file."
        faqs={FAQS}
        ctaTitle="See where your Park City business stands"
        ctaDescription="Our Park City team reviews your prior-year return, your QuickBooks or Xero file, and your entity setup, then walks you through the findings in plain English. There is no cost and no obligation."
      />
    </>
  );
}
