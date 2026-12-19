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
  UTAH_INCOME_TAX,
} from "@/lib/site-config";

const industry = getIndustry("real-estate-short-term-rentals");
const { rate: RATE, year: YEAR } = UTAH_INCOME_TAX;

const bookkeeping = getPricingTier("bookkeeping-essentials");
const personalTax = getPricingTier("individual-tax");
const businessTax = getPricingTier("business-tax-planning");

const TITLE = "Short-Term Rental & Real Estate Accountant | Park City, UT";
const DESCRIPTION =
  "Airbnb and short-term rental accounting for Park City and Deer Valley owners: property-level books, transient room tax readiness, cost segregation, and K-1s.";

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
  name: "Short-term rental and real estate investor accounting",
  serviceType: ["Rental property bookkeeping", "Real estate tax planning", "Tax preparation"],
  description: DESCRIPTION,
  audience: "Short-term rental owners, real estate investors, and property managers",
  tiers: [bookkeeping, personalTax, businessTax],
};

const CLIENTS: readonly Feature[] = [
  {
    title: "Park City and Deer Valley short-term rental owners",
    body: "Owners of condos, townhomes, and ski homes rented nightly through Airbnb, VRBO, or a resort rental program, often while living in another state for part of the year.",
  },
  {
    title: "Multi-property investors and LLCs",
    body: "Investors who hold several long-term or short-term rentals across the Salt Lake Valley and the Wasatch Back, usually in one or more LLCs that issue K-1s.",
  },
  {
    title: "Property managers",
    body: "Local management companies that hold owner funds and guest deposits in trust, collect management fees, and send owner statements every month.",
  },
];

const LEVER_ROWS = [
  [
    "Short-term rental exception",
    "Average guest stay of seven days or less, plus material participation by the owner, so losses are not automatically passive.",
    "All year: the stay average and your hours are measured across the full tax year.",
  ],
  [
    "Cost segregation with bonus depreciation",
    "An engineering-based study that reclassifies parts of the building into 5, 7, and 15 year property eligible for bonus depreciation.",
    "In the year the property is placed in service, or later with an accounting method change.",
  ],
  [
    "Material participation documentation",
    "A contemporaneous log showing hours and tasks, typically meeting the 100-hour and more-than-anyone-else test or the 500-hour test.",
    "Starting January 1, with entries made as the work happens, not rebuilt at year end.",
  ],
  [
    "Personal use limits",
    "Personal use of more than 14 days, or more than 10 percent of the days rented at fair rent, limits rental deductions.",
    "Before booking family stays, especially over holidays and ski weeks.",
  ],
  [
    "Transient room and sales tax readiness",
    "Utah sales tax account and local transient room tax filings for stays under 30 days that a platform does not already remit.",
    "Before the first booking, then every filing period.",
  ],
  [
    "Section 1031 exchange",
    "A qualified intermediary, a replacement property identified within 45 days, and closing within 180 days of the sale.",
    "Before the sale closes; the intermediary must be in place first.",
  ],
];

const FAQS: readonly Faq[] = [
  {
    question: "Do I need to collect transient room tax on my Park City Airbnb?",
    answer:
      "Stays of less than 30 days in Utah are generally subject to state and local sales tax and transient room tax. Airbnb and similar platforms collect and remit many of these taxes on bookings made through them, but direct bookings and some property manager arrangements leave the filing to you. We confirm what each platform covers and set up the rest.",
  },
  {
    question: "Can losses from my short-term rental offset my other income?",
    answer:
      "Sometimes. When the average guest stay is seven days or less, the property is not treated as a rental activity under the passive loss rules. If you also materially participate, a loss, often created by cost segregation and bonus depreciation, can offset wages or business income. It depends on your hours and records, so we review both before you rely on it.",
  },
  {
    question: "Is a cost segregation study worth it for a Park City vacation rental?",
    answer:
      "It is often worth evaluating for higher-value properties, because it can move a meaningful share of the purchase price into faster depreciation. The benefit depends on the price, your tax bracket, how long you plan to own, and whether losses are usable. We model the tax effect first and coordinate with an engineering firm that performs the study.",
  },
  {
    question: "Should each rental property be in its own LLC?",
    answer:
      "Many investors use one LLC per property, or a few LLCs grouped by risk, mainly for liability reasons that your attorney should advise on. Each multi-member LLC files its own partnership return and issues K-1s. We keep separate books for each entity and plan the returns together, so more entities never mean missed deductions.",
  },
  {
    question: "What does short-term rental bookkeeping and tax preparation cost?",
    answer: `Monthly bookkeeping starts at ${formatPrice(bookkeeping)} for a single property or entity, and owners with several properties or LLCs receive a custom multi-entity quote. Personal tax planning with rental schedules starts at ${formatPrice(personalTax)}, and partnership or S-Corp tax planning at ${formatPrice(businessTax)}. Every fee is fixed in writing after the free review.`,
  },
];

export default function RealEstateShortTermRentalsPage() {
  return (
    <>
      <PageHero
        trail={[
          { name: "Industries", path: "/industries" },
          { name: industry.name, path: industry.href },
        ]}
        eyebrow="Short-term rental and real estate investor accounting"
        title="Short-term rental and real estate investor accounting for Park City and Utah owners"
        intro={`${siteConfig.name} keeps the books and plans the taxes for Park City and Deer Valley short-term rental owners, Salt Lake Valley real estate investors, and local property managers. We deliver property-level Airbnb and VRBO bookkeeping, transient room and sales tax readiness, cost segregation coordination, material participation records, multi-property LLC and K-1 accounting, and multi-state returns. Every engagement starts with a Free Tax and Books Review: we read your last return and your rental books, then give you a written summary and a fixed quote.`}
        answerQuestion="What should a Park City short-term rental owner have an accountant handle?"
        answer="A Park City short-term rental owner needs books kept by property with every platform payout reconciled, Utah sales and transient room tax checked for stays under 30 days, personal-use days tracked, and a tax plan covering the seven-day stay rule, material participation, cost segregation, and any other state where the owner lives or files."
        secondaryCta={{ label: "See rental bookkeeping pricing", href: "/pricing" }}
      />

      <Section
        id="who-we-serve"
        heading="Real estate and short-term rental clients we serve"
        intro="We work with three kinds of real estate clients in Park City, Summit County, Wasatch County, and the Salt Lake Valley."
      >
        <FeatureGrid items={CLIENTS} />
      </Section>

      <Section
        id="str-bookkeeping"
        tone="stone"
        heading="Park City and Deer Valley short-term rental bookkeeping"
        intro="Short-term rental bookkeeping tracks income and cost by property, so each Park City or Deer Valley rental shows its real profit after fees, cleaning, and upkeep."
      >
        <Prose>
          <p>
            Airbnb, VRBO, and resort rental programs pay owners a net amount
            after commissions, cleaning fees, and sometimes taxes. Recording
            that net deposit as income hides what guests actually paid and
            what the platform kept. We record gross booking revenue, platform
            fees, cleaning, management fees, and any taxes withheld for each
            payout, so the books tie to the platform&apos;s annual statement
            and to the 1099-K or year-end summary.
          </p>
          <p>
            Each property gets its own class or location in QuickBooks, along
            with its own mortgage interest, HOA dues, property tax, utilities,
            supplies, and repairs. Owners with several units see one combined
            report and a separate profit report for each unit. We also keep a
            simple calendar of rental days and personal-use days, because that
            count controls how much of each expense you can deduct.
          </p>
          <h3>Bookkeeping for Park City property managers</h3>
          <p>
            Property managers hold money that belongs to owners and guests.
            We keep trust or owner funds separate from the operating account,
            reconcile both monthly, and prepare owner statements that show
            each owner&apos;s bookings, fees, and expenses. Management fee
            revenue is recorded only when earned, so the company&apos;s own
            profit is never mixed with money it holds for others.
          </p>
        </Prose>
      </Section>

      <Section
        id="tax-levers"
        heading="Real estate and short-term rental tax levers, with their requirements and timing"
        intro="These six tax levers matter most to Park City short-term rental owners and Utah real estate investors. Each one has a requirement to meet and a window in which to act."
      >
        <DataTable
          caption="Real estate and short-term rental tax levers: key requirement and planning window"
          columns={["Real Estate & STR Tax Lever", "Key Requirement", "Planning Window"]}
          rows={LEVER_ROWS}
          minWidth="min-w-[48rem]"
        />
        <InlineCta text="Find out which of these levers apply to your properties this year. The free review reads last year's return and your rental books." />
      </Section>

      <Section
        id="transient-room-tax"
        tone="stone"
        heading="Transient room and sales tax readiness for Utah short-term rentals"
        intro="Utah taxes short stays differently from long-term leases, and Park City owners need to know which taxes are collected for them and which they must file."
      >
        <Prose>
          <p>
            Lodging rented for less than 30 consecutive days in Utah is
            generally subject to state and local sales tax plus transient room
            taxes. Marketplace platforms such as Airbnb and VRBO collect and
            remit many of these taxes on bookings made through them. Direct
            bookings, repeat guests who pay you directly, and some property
            manager arrangements are not covered, and those taxes become your
            filing responsibility. Rates and local rules change, so we confirm
            them every year.
          </p>
          <p>
            We register the property for a Utah sales tax account when it is
            needed, reconcile platform tax reports against bookings, and file
            returns for the bookings no platform covers. Park City and Summit
            County generally require a local license for nightly rentals as
            well, and we ask about it during the review. For every {YEAR} rate
            layer, the TC-62 forms, and the licensing steps, read our{" "}
            <TextLink href="/resources/park-city-short-term-rental-tax-guide-2026">
              Park City short-term rental tax rates and licensing guide
            </TextLink>
            .
          </p>
        </Prose>
      </Section>

      <Section
        id="cost-segregation-participation"
        heading="Cost segregation and material participation for short-term rental owners"
        intro="Cost segregation creates large early depreciation, and material participation determines whether that depreciation can offset other income."
      >
        <Prose>
          <h3>How cost segregation works for a Park City rental</h3>
          <p>
            A cost segregation study, performed by an engineering firm,
            separates parts of a building such as cabinetry, flooring,
            fixtures, and site improvements into shorter recovery periods.
            Those components can qualify for bonus depreciation, which was
            restored to 100 percent for property acquired after January 19,
            2025. We model the tax result first, coordinate the study, record
            the new asset schedule, and plan for depreciation recapture when
            the property is sold.
          </p>
          <h3>Documenting material participation in a short-term rental</h3>
          <p>
            When average stays are seven days or less, a short-term rental
            can produce nonpassive losses if the owner materially
            participates. The two tests owners rely on most are 100 hours with
            more hours than anyone else, including cleaners and managers, or
            500 hours in total. Courts look for records made at the time, so
            we give owners a simple log to keep through the year and review
            it each quarter.
          </p>
        </Prose>
      </Section>

      <Section
        id="multi-property-multi-state"
        tone="stone"
        heading="Multi-property LLC, K-1, and multi-state accounting for investors"
        intro="Real estate investors with several properties, partners, or states need every entity's books and returns planned as one picture."
      >
        <Prose>
          <p>
            A multi-member LLC that owns rental property files a federal
            partnership return and a Utah return, and issues a K-1 to each
            owner. We keep separate books for each LLC, track each
            partner&apos;s capital account and basis, and deliver K-1s early
            enough for owners to file on time. Where a property LLC has
            Utah-source income, we also review whether the Utah PTET election
            at the {YEAR} rate of {RATE} benefits the partners.
          </p>
          <p>
            Owners who live outside Utah and rent a Park City home usually
            file a Utah nonresident return for the rental income, plus a
            resident return in their home state, which may allow a credit for
            the Utah tax. Utah residents who own rentals in other states face
            the same issue in reverse. Our{" "}
            <TextLink href="/services/individual-high-earner-tax">
              high-earner and multi-state individual tax
            </TextLink>{" "}
            service prepares every return from one coordinated set of books,
            and our{" "}
            <TextLink href="/locations/park-city">
              Park City accountant and bookkeeping
            </TextLink>{" "}
            page covers second-home rules in more detail.
          </p>
        </Prose>
        <InlineCta text="Own rentals in more than one LLC or more than one state? Get a free review of how your books and returns fit together." />
      </Section>

      <LandingClose
        kind="industry"
        currentHref={industry.href}
        schema={SCHEMA}
        serviceReasons={{
          bookkeeping:
            "Property-level books with every Airbnb, VRBO, or rental program payout reconciled to gross bookings.",
          "individual-high-earner-tax":
            "Rental schedules, the seven-day stay rule, and nonresident or multi-state returns prepared together.",
          "tax-planning-preparation":
            "Partnership returns, K-1s, and PTET modeling for rental LLCs before year end.",
          "business-accounting-advisory":
            "Cash flow and return analysis for investors deciding whether to buy, hold, refinance, or sell.",
        }}
        primaryLinks={{
          heading: "Where we serve short-term rental owners and investors",
          intro:
            "Our Park City office serves rental owners across Summit County, the Wasatch Back, and the Salt Lake Valley.",
        }}
        secondaryLinks={{
          heading: "Related industries and guides for Utah property owners",
          intro:
            "Many investors also build, renovate, or work in tech. These pages cover the related accounting.",
        }}
        faqHeading="Short-term rental and real estate tax questions from Utah owners"
        faqIntro="Transient room tax, rental losses, cost segregation, LLCs, and pricing."
        faqs={FAQS}
        ctaTitle="See what your rental properties really earn"
        ctaDescription="We review your last tax return, your rental books, and your entity setup, then show you which tax levers apply and what the books should look like. There is no cost and no obligation."
      />
    </>
  );
}
