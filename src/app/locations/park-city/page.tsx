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

const place = getLocation("park-city");
const { rate: RATE, year: YEAR } = UTAH_INCOME_TAX;
const { address } = siteConfig;

const cleanup = getPricingTier("cleanup-project");
const bookkeeping = getPricingTier("bookkeeping-essentials");
const growth = getPricingTier("bookkeeping-growth");
const businessTax = getPricingTier("business-tax-planning");
const personalTax = getPricingTier("individual-tax");
const cfo = getPricingTier("fractional-cfo");

const TITLE = "Park City Accountant & Bookkeeping | Kimball Junction, UT";
const DESCRIPTION =
  "Park City accountant at 1090 Center Dr, Kimball Junction: bookkeeping, short-term rental and second-home tax, Utah PTET planning, and a free books review.";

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
  name: "Park City bookkeeping, tax planning, and accounting services",
  serviceType: ["Bookkeeping", "Tax preparation", "Tax planning", "Financial advisory"],
  description: DESCRIPTION,
  areas: [
    { name: "Park City" },
    { name: "Kimball Junction", type: "AdministrativeArea" },
    { name: "Old Town Park City", type: "AdministrativeArea" },
    { name: "Deer Valley", type: "AdministrativeArea" },
    { name: "Snyderville Basin", type: "AdministrativeArea" },
    { name: "Prospector", type: "AdministrativeArea" },
    { name: "Silver Springs", type: "AdministrativeArea" },
    { name: "Park Meadows", type: "AdministrativeArea" },
    { name: "Summit County", type: "AdministrativeArea" },
  ],
  tiers: [bookkeeping, cleanup, businessTax, personalTax, cfo],
};

const NEIGHBORHOODS: readonly Feature[] = [
  {
    title: "Old Town and Main Street",
    body: "Restaurants, galleries, boutiques, and small lodges on and around Main Street earn most of their year between December and March. Tips, gift cards, and nightly lodging taxes make a clean monthly close the only reliable way to know whether a strong winter was actually profitable.",
  },
  {
    title: "Deer Valley",
    body: "Many Deer Valley owners live in Park City part of the year, rent their home or condo through a rental program, and earn most of their income in another state. Their returns turn on personal-use days, rental income by property, and which state can tax which income.",
  },
  {
    title: "Snyderville Basin and Kimball Junction",
    body: "The Snyderville Basin around our Kimball Junction office holds medical and wellness practices, retailers, fitness studios, and professional firms that operate all year. Revenue is steadier here, so the work centers on payroll, S-Corp owner pay, and growth decisions.",
  },
  {
    title: "Prospector",
    body: "Prospector mixes trades, small offices, and long-term rentals close to Park City's business district. Owners often hold a rental unit alongside an operating business, so we keep each one in its own set of books and plan the personal and business returns together.",
  },
  {
    title: "Silver Springs",
    body: "Silver Springs households include consultants, remote executives, and founders who work for companies headquartered elsewhere. Stock compensation, home office questions, and withholding for another state's employer are the usual starting points.",
  },
  {
    title: "Park Meadows",
    body: "Park Meadows has many long-time owners with established businesses, investment property, and growing estates. Entity structure, retirement contributions, and the timing of large sales get most of our planning attention for these clients.",
  },
];

const PROFILE_ROWS = [
  [
    "Seasonal restaurant, shop, or outfitter in Old Town whose QuickBooks file is months behind",
    <TextLink key="s" href="/services/bookkeeping-cleanup">
      QuickBooks cleanup and catch-up bookkeeping
    </TextLink>,
    <TextLink key="p" href="/pricing">
      {cleanup.name}, from {formatPrice(cleanup)}
    </TextLink>,
  ],
  [
    "Hospitality business with current books that needs monthly reports through ski season",
    <TextLink key="s" href="/services/bookkeeping">
      Monthly bookkeeping and financial reporting
    </TextLink>,
    <TextLink key="p" href="/pricing">
      {growth.name}, from {formatPrice(growth)}
    </TextLink>,
  ],
  [
    "Kimball Junction S-Corp or LLC owner deciding on the Utah PTET election",
    <TextLink key="s" href="/services/tax-planning-preparation">
      Utah tax planning, PTET, and multi-state compliance
    </TextLink>,
    <TextLink key="p" href="/pricing">
      {businessTax.name}, from {formatPrice(businessTax)}
    </TextLink>,
  ],
  [
    "Deer Valley second-home owner who rents nightly and earns income in another state",
    <TextLink key="s" href="/services/tax-planning-preparation">
      Utah and multi-state tax planning with rental schedules
    </TextLink>,
    <TextLink key="p" href="/pricing">
      {personalTax.name}, from {formatPrice(personalTax)}
    </TextLink>,
  ],
  [
    "Hospitality group or property manager planning a second location, new hires, or financing",
    <TextLink key="s" href="/services/business-accounting-advisory">
      Fractional CFO and cash flow advisory
    </TextLink>,
    <TextLink key="p" href="/pricing">
      {cfo.name}, from {formatPrice(cfo)}
    </TextLink>,
  ],
  [
    "Snyderville Basin practice or service company with steady activity and one entity",
    <TextLink key="s" href="/services/bookkeeping">
      Monthly bookkeeping and financial reporting
    </TextLink>,
    <TextLink key="p" href="/pricing">
      {bookkeeping.name}, from {formatPrice(bookkeeping)}
    </TextLink>,
  ],
];

const FAQS: readonly Faq[] = [
  {
    question: "Where is your Park City office, and do I need to come in?",
    answer: `Our office is at ${address.streetAddress} in Kimball Junction, Park City, UT ${address.postalCode}, near the I-80 and State Route 224 interchange. Many Park City clients meet us there, and second-home owners who are out of state for part of the year work with us by video and shared cloud books. Both options cost the same.`,
  },
  {
    question: "Do you work with second-home owners who rent a Park City condo on Airbnb or VRBO?",
    answer:
      "Yes. We keep books for each property, reconcile every platform or rental program payout, track personal-use days, and check which sales and transient room taxes the platform collects and which you file yourself. We then report the rental correctly on your federal and Utah returns, including any other state where you live or earn income.",
  },
  {
    question: "How should a seasonal Park City business plan cash for the slow months?",
    answer:
      "Start with the last two years of monthly results to see the real shape of your season. From there we build a forecast that shows how much winter cash to hold back for rent, payroll, and loan payments in April, May, October, and November, and we update it as bookings come in.",
  },
  {
    question: `Does the Utah PTET election make sense for a Park City S-Corp in ${YEAR}?`,
    answer: `Often, but not always. Under the election the S-Corp or partnership pays Utah tax at the ${RATE} flat rate on the owners' share of income and generally deducts it on the federal return, and the owners claim a Utah credit. It helps most when owners itemize and the federal SALT cap limits their deduction. We model it from current books before December 31.`,
  },
  {
    question: "What does a Park City accountant cost at Solution Accountants?",
    answer: `We charge flat fees agreed in writing before work starts. Monthly bookkeeping starts at ${formatPrice(bookkeeping)}, business tax planning at ${formatPrice(businessTax)}, personal tax at ${formatPrice(personalTax)}, and QuickBooks cleanup at ${formatPrice(cleanup)}. The Free Tax and Books Review sets the exact fee for your situation.`,
  },
];

export default function ParkCityPage() {
  return (
    <>
      <PageHero
        trail={[{ name: place.name, path: place.href }]}
        eyebrow="Park City, Utah"
        title="Park City accountant and bookkeeping team in Kimball Junction"
        intro={`${siteConfig.name} is a Park City accounting firm at ${address.streetAddress} in Kimball Junction. We serve seasonal hospitality businesses, second-home and short-term rental owners, local service companies, and high-income residents with income in more than one state, across Old Town, Deer Valley, Snyderville, Prospector, Silver Springs, and Park Meadows. We deliver monthly bookkeeping, QuickBooks cleanup, Utah and multi-state tax planning, and fractional CFO support for flat fees. Every engagement starts with a Free Tax and Books Review and a written, fixed quote.`}
        answerQuestion="Who handles bookkeeping and tax for Park City businesses and second-home owners?"
        answer={`${siteConfig.name}, at ${address.streetAddress} in Kimball Junction, provides bookkeeping, tax planning and preparation, payroll, and advisory to Park City businesses, second-home and short-term rental owners, and multi-state residents. Work starts with a Free Tax and Books Review: we read last year's return and your books, then give you a written summary and a fixed fee.`}
        secondaryCta={{ label: "See Park City pricing", href: "/pricing" }}
      />

      <Section
        id="office"
        heading="Our Park City office at 1090 Center Dr in Kimball Junction"
        intro="Solution Accountants LLC works from one office, in the Kimball Junction area of Park City, and serves every client in Summit County, Wasatch County, and the Salt Lake Valley from it."
      >
        <div className="grid gap-10 lg:grid-cols-3">
          <address className="text-lg not-italic text-ink">
            {siteConfig.name}
            <br />
            {address.streetAddress}
            <br />
            {address.city}, {address.state} {address.postalCode}
            <br />
            <a
              href={siteConfig.phoneHref}
              className="font-semibold text-accent underline underline-offset-4 hover:text-accent-strong"
            >
              {siteConfig.phone}
            </a>
            <br />
            <a
              href={siteConfig.googleBusinessProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-accent underline underline-offset-4 hover:text-accent-strong"
            >
              Get directions on Google Maps
            </a>
          </address>
          <div className="lg:col-span-2">
            <Prose>
              <p>
                Kimball Junction sits at the I-80 and State Route 224
                interchange, so our Park City office is a short drive from
                Old Town, Deer Valley, Prospector, and Park Meadows, and from
                the Snyderville Basin neighborhoods around it. Owners who live
                here full time often prefer to sit down across the table at
                year end. Second-home owners who spend part of the year in
                another state usually work with us by video, with books kept
                in QuickBooks Online or Xero so nothing waits on a mailed
                document. Office hours are {siteConfig.hours}.
              </p>
            </Prose>
          </div>
        </div>
      </Section>

      <Section
        id="neighborhoods"
        tone="stone"
        heading="Park City neighborhoods we serve, and what each one needs"
        intro="Every Park City neighborhood has its own mix of businesses, homes, and tax questions. These are the six we work in most."
      >
        <FeatureGrid items={NEIGHBORHOODS} />
      </Section>

      <Section
        id="service-match"
        heading="Which Park City accounting service fits your situation"
        intro="Find the row that sounds most like your business or household. Each one names the service we usually recommend first and its starting package, with every price set in writing after the free review."
      >
        <DataTable
          caption="Park City business and resident profiles matched to a recommended service and starting package"
          columns={["Park City Business & Resident Profile", "Recommended Service", "Starting Package"]}
          rows={PROFILE_ROWS}
        />
        <div className="mt-10">
          <Prose>
            <h3>How Park City clients usually combine these services</h3>
            <p>
              Most Park City engagements pair two services. A seasonal
              business that is behind starts with a one-time QuickBooks
              cleanup and then moves to monthly bookkeeping, so the books stay
              current through the next winter. An S-Corp owner pairs monthly
              books with business tax planning, because the Utah PTET decision
              and quarterly estimates are only as good as the numbers behind
              them. A second-home owner who also owns a business usually needs
              both the personal and the business tax packages, planned
              together. The Free Tax and Books Review tells you which
              combination fits, and the{" "}
              <TextLink href="/pricing">transparent monthly accounting pricing</TextLink> page shows
              every package side by side.
            </p>
          </Prose>
        </div>
        <InlineCta text="Not sure which row describes you? The free review reads your return and your books, then recommends one starting point and one fixed fee." />
      </Section>

      <Section
        id="park-city-realities"
        tone="stone"
        heading="Accounting and tax realities specific to Park City"
        intro="Park City is a resort town with a global set of residents. These four issues come up in almost every Park City engagement, and each needs a different plan."
      >
        <Prose>
          <h3>Seasonal resort and hospitality cash flow in Park City</h3>
          <p>
            Park City restaurants, lodges, ski and bike shops, and guide
            services can earn most of their annual profit between December and
            March, with a second, smaller peak in summer. The cash from those
            months has to cover rent, loan payments, and a skeleton crew
            through April, May, October, and November. We close the books
            monthly through the season, build a twelve-month cash forecast from
            your own history, and set a target for how much winter cash to hold
            back. For owners with uneven income, we also look at the annualized
            income method for estimated tax, so payments follow actual earnings
            instead of four equal guesses.
          </p>

          <h3>Second-home and short-term rental tax compliance in Park City</h3>
          <p>
            A Park City condo or home that is rented nightly raises several
            separate questions. Stays under 30 days are generally subject to
            Utah sales tax and transient room tax, and booking platforms
            collect some of those taxes while direct bookings may leave the
            filing to you. On the federal return, personal use of more than 14
            days, or more than 10 percent of the days rented, limits the
            deductions you can take. When the average guest stay is seven days
            or less, the rental is not treated as a rental activity under the
            passive loss rules, so your own hours on the property matter. A
            second home also does not receive Utah&apos;s 45 percent primary
            residential property tax exemption. Our{" "}
            <TextLink href="/industries/real-estate-short-term-rentals">
              short-term rental and real estate investor accounting
            </TextLink>{" "}
            page covers each of these in detail.
          </p>

          <h3>Multi-state residency for high-income Park City residents</h3>
          <p>
            Many Park City residents keep a home, a job, or a business in
            another state. Utah decides residency by domicile, and Utah law
            treats certain facts as signs of a Utah domicile, such as claiming
            the residential property tax exemption on a Utah home, registering
            to vote here, or enrolling a child in a Utah public school, along
            with a day-count test. The other state applies its own rules to the
            same facts. We document where you spend your days, which state
            each income source belongs to, and which credits prevent paying
            tax twice, then prepare every return from one coordinated picture.
          </p>

          <h3>Utah&apos;s {RATE} flat tax and PTET planning for Park City owners in {YEAR}</h3>
          <p>
            Utah taxes individuals, corporations, and electing pass-through
            entities at one flat rate of {RATE} for tax years beginning in{" "}
            {YEAR}. For Park City S-Corp and partnership owners, the Utah
            pass-through entity tax (PTET) election lets the business pay that
            Utah tax and generally deduct it on the federal return, which works
            around the federal limit on deducting state and local taxes. The
            payment is due by the last day of the entity&apos;s tax year, so
            the decision has to be made from current books in the fall, not
            after the year closes. Our{" "}
            <TextLink href="/services/tax-planning-preparation">
              Utah tax planning and PTET service
            </TextLink>{" "}
            models the election for each owner before December 31. For the
            numbers in one place, see our{" "}
            <TextLink href="/resources/2026-utah-small-business-tax-ptet-guide">
              Park City S-Corp guide to 2026 Utah tax rates, PTET, and the SALT cap
            </TextLink>
            , or run your own figures through our free{" "}
            <TextLink href="/tools/utah-ptet-calculator">
              Park City PTET and SALT cap savings calculator
            </TextLink>
            .
          </p>
        </Prose>
        <InlineCta text="Find out whether the PTET election, a rental day count, or a second state return applies to you this year. The review is free and the summary is yours to keep." />
      </Section>

      <LandingClose
        kind="location"
        currentHref={place.href}
        schema={SCHEMA}
        serviceReasons={{
          bookkeeping:
            "Monthly closes show whether a busy Park City winter was really profitable, and reconcile every rental payout by property.",
          "tax-planning-preparation":
            "We model the Utah PTET election and project winter income before year end, so estimates match what you actually earned.",
          "business-accounting-advisory":
            "A rolling cash forecast plans staffing, inventory, and credit lines around ski season instead of reacting to it.",
          "individual-high-earner-tax":
            "For residents with income in several states, rentals, or stock pay, we prepare one coordinated set of personal returns.",
        }}
        primaryLinks={{
          heading: "Park City industries we specialize in",
          intro:
            "Three groups make up most of our Park City client list. Each has its own page with the tax rules and bookkeeping methods that apply to it.",
        }}
        secondaryLinks={{
          heading: "Other areas served from our Park City office",
          intro:
            "The same Kimball Junction team serves the Salt Lake Valley and the Wasatch Back, and publishes a free Utah tax guide.",
        }}
        faqHeading="Questions Park City owners and residents ask before hiring an accountant"
        faqIntro="Office access, second homes, seasonal cash, PTET, and pricing, answered plainly."
        faqs={FAQS}
        ctaTitle="See where your Park City books and taxes stand"
        ctaDescription="Our Kimball Junction team reviews your prior-year return, your QuickBooks or Xero file, and your entity setup, then walks you through the findings in plain English. There is no cost and no obligation."
      />
    </>
  );
}
