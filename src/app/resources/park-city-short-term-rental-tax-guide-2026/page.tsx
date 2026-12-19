import type { Metadata } from "next";
import { DataTable } from "@/components/DataTable";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { Prose, TextLink } from "@/components/Prose";
import { Section } from "@/components/Section";
import { CtaBanner } from "@/components/visuals/CtaBanner";
import { FaqSection } from "@/components/visuals/FaqSection";
import { InlineCta } from "@/components/visuals/InlineCta";
import { articleSchema, type Faq } from "@/lib/schema";
import {
  absoluteUrl,
  formatPrice,
  getIndustry,
  getLocation,
  getPricingTier,
  getResource,
  siteConfig,
  UTAH_INCOME_TAX,
} from "@/lib/site-config";

const page = getResource("/resources/park-city-short-term-rental-tax-guide-2026");
const ptetGuide = getResource("/resources/2026-utah-small-business-tax-ptet-guide");
const rentals = getIndustry("real-estate-short-term-rentals");
const parkCity = getLocation("park-city");
const wasatchBack = getLocation("heber-city-wasatch-back");

const bookkeeping = getPricingTier("bookkeeping-essentials");
const cleanup = getPricingTier("cleanup-project");
const personalTax = getPricingTier("individual-tax");

const { rate: RATE, year: YEAR } = UTAH_INCOME_TAX;

// Absolute title, 55 to 60 characters, so the site name template is not appended.
const TITLE = `${YEAR} Park City Short-Term Rental Tax Rates & Rules Guide`;
const H1 = `Park City Short-Term Rental Tax Guide for ${YEAR}`;
// 145 to 155 characters.
const DESCRIPTION = `${YEAR} Park City Airbnb and Vrbo tax guide: Utah sales tax, Summit County TRT, nightly rental licensing, and STR tax loophole rules for rental owners.`;

// Real dates for the Article schema. Update dateModified when rates change.
const DATE_PUBLISHED = "2026-12-18";
const DATE_MODIFIED = "2026-12-18";

/*
 * 2026 lodging tax rates. Sources: Utah State Tax Commission rate tables
 * (Park City location code 22-030, effective July 1, 2026), Tax Bulletin
 * 10-25 (2025 H.B. 456), and the Summit County transient room tax ordinance.
 * Recheck every quarter: local rates change on January 1, April 1, July 1,
 * and October 1.
 */
const RATES = {
  stateSales: "4.85%",
  localSales: "3.10%",
  resort: "1.60%",
  combinedSales: "9.55%",
  stateTrt: "1.07%",
  countyTrt: "3.00%",
  cityTrt: "1.00%",
  total: "14.62%",
} as const;

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: absoluteUrl(page.href) },
  openGraph: {
    type: "article",
    url: absoluteUrl(page.href),
    siteName: siteConfig.name,
    title: TITLE,
    description: DESCRIPTION,
    publishedTime: DATE_PUBLISHED,
    modifiedTime: DATE_MODIFIED,
  },
};

const KEY_FIGURES = [
  { figure: RATES.total, label: "Total tax on a nightly stay inside Park City limits, July 2026 rates" },
  { figure: RATES.stateSales, label: "Utah state sales tax on stays of less than 30 days" },
  { figure: RATES.countyTrt, label: "Summit County transient room tax, on top of sales tax" },
  { figure: RATE, label: `Utah flat income tax on ${YEAR} rental profit, residents and nonresidents` },
] as const;

const TOC = [
  { id: "lodging-tax-layers", label: `${YEAR} Park City and Summit County lodging tax layers` },
  { id: "licensing", label: "Nightly rental licensing and remittance checklist" },
  { id: "tax-strategies", label: "Federal and Utah tax strategies for high-income owners" },
  { id: "bookkeeping", label: "Bookkeeping best practices for Park City rentals" },
  { id: "sources", label: "Key sources and official references" },
  { id: "faq", label: "Frequently asked questions" },
] as const;

// Table: each layer of tax on a stay of less than 30 consecutive days.
const LODGING_ROWS = [
  [
    "Utah state sales tax",
    RATES.stateSales,
    "Every short-term stay in Utah, including Park City, Deer Valley, Canyons Village, Kimball Junction, and Heber City.",
    "Sales tax return: TC-62S for one rental, TC-62M for several locations.",
  ],
  [
    "Summit County, transit, and local option sales taxes",
    `${RATES.localSales} inside Park City limits`,
    "Set by the Tax Commission location code for the property address. Unincorporated Summit County and Wasatch County codes carry different local rates.",
    "Same sales tax return, reported under the property's location code.",
  ],
  [
    "Park City resort communities sales tax",
    RATES.resort,
    `Inside Park City limits only, which brings the combined sales tax to ${RATES.combinedSales}. Canyons Village and Kimball Junction addresses use their own codes.`,
    "Same sales tax return. The location code applies the resort tax.",
  ],
  [
    "Utah statewide transient room tax",
    RATES.stateTrt,
    "Every short-term stay in Utah: the original 0.32% plus a secondary 0.75% added by 2025 H.B. 456 from July 1, 2025.",
    "Transient room tax return, TC-62T.",
  ],
  [
    "Summit County transient room tax",
    RATES.countyTrt,
    "All lodging in Summit County, incorporated or not. Utah law lets a county charge up to 4.25%; Summit County charges 3%.",
    "Transient room tax return, TC-62T.",
  ],
  [
    "Park City municipal transient room tax",
    RATES.cityTrt,
    "Inside Park City limits only.",
    "Transient room tax return, TC-62T.",
  ],
  [
    "Total on a Park City stay",
    RATES.total,
    "Location code 22-030, Tax Commission rates effective July 1, 2026. Confirm the code for your exact address.",
    "Airbnb and Vrbo remit all of it on their bookings. You remit it on direct bookings.",
  ],
] as const;

const LICENSING_ROWS = [
  [
    "Who issues the license",
    "Park City Municipal Corporation, through its nightly rental business license.",
    "Summit County, for unincorporated areas such as Canyons Village, Kimball Junction, and the rest of the Snyderville Basin.",
  ],
  [
    "Zoning check",
    "Nightly rentals are allowed only in zones that permit them. Many single-family neighborhoods do not.",
    "Allowed only where county zoning and any development agreement permit them.",
  ],
  [
    "Before the first booking",
    "Utah sales tax account number on the application, a building inspection, and an approved license.",
    "Utah sales tax account number and an approved county license.",
  ],
  [
    "Renewal",
    "Every year, before the license expires.",
    "Every year, on the county's schedule.",
  ],
  [
    "HOA rules",
    "Condominium and HOA documents can ban stays under 30 days even where the city allows them.",
    "The same: CC&Rs override a county license in practice.",
  ],
] as const;

const FAQS: readonly Faq[] = [
  {
    question: `What is the total short-term rental tax rate in Park City for ${YEAR}?`,
    answer: `A nightly stay inside Park City limits carries about ${RATES.total} in total tax at July 2026 rates: ${RATES.combinedSales} combined sales tax, including the ${RATES.resort} resort tax, plus ${RATES.stateTrt} statewide, ${RATES.countyTrt} Summit County, and ${RATES.cityTrt} Park City transient room taxes. Canyons Village and other unincorporated addresses use different location codes and rates.`,
  },
  {
    question: "Do Airbnb and Vrbo collect Park City lodging taxes for me?",
    answer:
      "On bookings made through them, yes. Both act as marketplace facilitators in Utah and remit sales and transient room tax on those stays. Direct bookings, repeat guests who pay you, and some property manager arrangements are your responsibility, reported on a TC-62S or TC-62M sales tax return and a TC-62T transient room tax return.",
  },
  {
    question: "Do I need a CPA or accountant for my Park City Airbnb?",
    answer:
      "Not legally, but most owners benefit. A Park City Airbnb usually involves platform tax reconciliations, a nightly rental license, depreciation or cost segregation, and often a nonresident Utah return. Whether you hire a Utah CPA or our Park City accounting team, the work starts with property-level books that tie to every payout.",
  },
  {
    question: "What is the short-term rental tax loophole?",
    answer:
      "When the average guest stay is seven days or less, the property is not a rental activity under the passive loss rules. If you also materially participate, often by logging 100 hours and more than anyone else, a tax loss from depreciation can offset wages or business income instead of waiting for future rental profit.",
  },
  {
    question: "Is a cost segregation study worth it for a Deer Valley ski condo?",
    answer:
      "Often, for higher-value condos and chalets. A study reclassifies furnishings, finishes, and site work into 5, 7, and 15 year property eligible for 100% bonus depreciation on property acquired after January 19, 2025. The value depends on your price, bracket, holding period, and whether the loss is usable under the seven-day rule.",
  },
  {
    question: "Do out-of-state owners pay Utah income tax on a Park City rental?",
    answer: `Yes. Utah taxes nonresidents on Utah-source rental profit at the flat ${RATE}, filed on a TC-40 with the TC-40B nonresident schedule. California and New York residents usually claim a home-state credit for that Utah tax. Florida residents owe no state income tax at home, so the Utah tax is an added cost.`,
  },
];

export default function ParkCityShortTermRentalTaxGuidePage() {
  return (
    <>
      <PageHero
        trail={[
          { name: "Resources", path: "/resources" },
          { name: `Park City STR Tax Guide ${YEAR}`, path: page.href },
        ]}
        eyebrow={`Short-term rental tax data for ${YEAR}`}
        title={H1}
        intro={`Prepared by our Park City accounting team for nightly rental owners in Park City, Deer Valley, Canyons Village, Kimball Junction, Summit County, and Heber City and the Wasatch Back. Rates reflect Utah State Tax Commission tables effective July 1, ${YEAR}.`}
        answerQuestion={`What must a Park City short-term rental owner collect and file in ${YEAR}?`}
        answer={`Stays under 30 days inside Park City carry about ${RATES.total} in sales and transient room taxes. Airbnb and Vrbo remit them on their bookings; you file TC-62S or TC-62M and TC-62T returns for direct bookings, after getting a city or Summit County nightly rental license. Accountant-led planning, using the seven-day STR rule, material participation, and cost segregation, then lowers federal and Utah ${RATE} income tax.`}
        cta={{ label: "Schedule Your Free Tax and Books Review", href: siteConfig.cta.href }}
        secondaryCta={{ label: "See rental bookkeeping pricing", href: "/pricing" }}
      />

      <Section
        id="overview"
        heading={`${YEAR} Park City short-term rental figures at a glance`}
        intro={`Last reviewed December ${YEAR}. Local rates can change at the start of any calendar quarter.`}
      >
        <dl className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {KEY_FIGURES.map((item) => (
            <div
              key={item.label}
              className="flex flex-col rounded-2xl border border-t-4 border-line border-t-accent bg-stone p-6"
            >
              <dt className="text-sm leading-relaxed text-muted">{item.label}</dt>
              <dd className="order-first mb-2 font-heading text-3xl font-bold text-ink">
                {item.figure}
              </dd>
            </div>
          ))}
        </dl>
        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          <nav aria-label="Guide sections">
            <ol className="list-decimal space-y-2 pl-6 marker:font-bold marker:text-accent">
              {TOC.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="inline-flex min-h-8 items-center font-semibold text-ink underline decoration-accent decoration-2 underline-offset-4 hover:text-accent"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <div
            role="note"
            className="rounded-2xl border border-line bg-stone p-6 leading-relaxed text-muted"
          >
            <p className="font-heading text-lg font-bold text-ink">Informational only</p>
            <p className="mt-2">
              This page is general information, not tax, legal, or accounting
              advice. Lodging tax rates depend on the exact location code of
              your property, and licensing rules change. Confirm both with the
              Utah State Tax Commission and your city or county, and talk with
              a qualified professional before you act.
            </p>
          </div>
        </div>
      </Section>

      <Section
        id="lodging-tax-layers"
        tone="stone"
        heading={`${YEAR} Park City and Summit County lodging tax layers`}
        intro="Utah treats a stay of less than 30 consecutive days as taxable lodging. Six layers of tax stack on a Park City booking."
      >
        <Prose>
          <p>
            A short-term rental in Utah is taxed twice over: once with sales
            tax, like any retail sale, and again with transient room taxes
            that apply only to lodging. Which local layers apply depends on the
            Tax Commission location code for the property address, not the
            mailing address. A home with a Park City mailing address in
            Canyons Village or Kimball Junction sits in unincorporated Summit
            County, so it pays no Park City resort or municipal transient room
            tax but still pays the 3% county rate. Deer Valley homes inside
            city limits pay the full Park City stack, while newer Deer Valley
            East Village and Jordanelle properties fall in Wasatch County.
          </p>
        </Prose>
        <div className="mt-8">
          <DataTable
            caption={`${YEAR} Park City and Summit County lodging tax layers on stays of less than 30 days`}
            columns={["Tax layer", `${YEAR} rate`, "Where it applies", "Return used on direct bookings"]}
            rows={LODGING_ROWS}
            minWidth="min-w-[56rem]"
          />
        </div>
        <div
          role="note"
          className="mt-8 max-w-3xl rounded-2xl border border-l-4 border-line border-l-accent bg-paper p-6 leading-relaxed text-ink"
        >
          <p>
            <strong>What the platforms cover, and what they do not.</strong>{" "}
            Airbnb and Vrbo are marketplace facilitators in Utah. They collect
            and remit the sales tax and transient room tax on every stay booked
            through them, so you do not report those stays. Direct bookings,
            repeat guests who pay you by card or check, and property manager
            bookings outside the platforms are yours to collect and remit: sales
            tax on a TC-62S (one location) or TC-62M (several locations), and
            transient room tax on a TC-62T. Check whether cleaning, pet, and
            resort fees you charge directly belong in the taxable amount.
          </p>
        </div>
        <Prose>
          <h3>How the 4.25% figure is often misread</h3>
          <p className="mt-4">
            Guides sometimes quote a Utah transient room tax of up to 4.25%.
            That is the ceiling Utah law sets for a county transient room tax,
            not a statewide rate. Summit County charges 3%. The statewide
            transient room tax is {RATES.stateTrt}, and it applies on top of
            the county rate.
          </p>
        </Prose>
      </Section>

      <Section
        id="licensing"
        heading="Park City nightly rental licensing and compliance checklist"
        intro="Your license comes from Park City Municipal or from Summit County, depending on where the property sits, and you need it before the first guest arrives."
      >
        <DataTable
          caption="Nightly rental licensing: Park City Municipal compared with unincorporated Summit County"
          columns={["Step", "Park City Municipal", "Unincorporated Summit County (Canyons Village, Snyderville Basin)"]}
          rows={LICENSING_ROWS}
          minWidth="min-w-[48rem]"
        />
        <Prose>
          <h3>Remittance checklist for direct bookings</h3>
          <ol className="list-decimal space-y-3 pl-6">
            <li>
              <strong>Register with the Utah State Tax Commission.</strong> Open
              sales tax and transient room tax accounts through Taxpayer Access
              Point (TAP) if any booking is direct. Owners who book only through
              Airbnb or Vrbo generally do not need separate accounts.
            </li>
            <li>
              <strong>Confirm the location code.</strong> Look up the exact rate
              for the property address, not the mailing city, and recheck it
              each quarter.
            </li>
            <li>
              <strong>File on the schedule the Tax Commission assigns.</strong>{" "}
              Most single rentals file quarterly or annually; larger operators
              file monthly. Returns are due on the last day of the month after
              the period ends.
            </li>
            <li>
              <strong>Reconcile platform reports.</strong> Match each
              platform&apos;s tax report to your bookings so no stay is taxed
              twice or missed.
            </li>
            <li>
              <strong>Keep the license current.</strong> Renew it every year,
              and update it if you change managers or add a unit.
            </li>
          </ol>
          <p>
            Owners in Heber City, Midway, and the rest of Wasatch County follow
            Wasatch County and city licensing and a different county rate. Our{" "}
            <TextLink href={wasatchBack.href}>{wasatchBack.label}</TextLink>{" "}
            page covers how we work with owners east of the Jordanelle.
          </p>
        </Prose>
      </Section>

      <Section
        id="tax-strategies"
        tone="stone"
        heading="Federal and Utah STR tax strategies for high-income owners"
        intro="Lodging tax is a pass-through cost to guests. Income tax is where planning saves owners real money."
      >
        <Prose>
          <h3>The short-term rental tax loophole: seven days or less plus material participation</h3>
          <p>
            Rental activities are passive by default, so their losses can only
            offset other passive income. Treasury regulations make an
            exception: when the average guest stay for the year is seven days
            or less, the property is not a rental activity at all. If you also
            materially participate, the activity is nonpassive, and a tax loss
            can offset wages, bonuses, or business income. Most Park City ski
            rentals average well under seven nights.
          </p>
          <p>
            Material participation is the harder test. Owners usually rely on
            spending at least 100 hours on the property and more hours than
            anyone else, including the cleaners and the property manager, or
            on 500 hours in total. An owner who hands everything to a full
            service Park City management company rarely passes. Keep a log of
            dates, hours, and tasks as the work happens.
          </p>

          <h3>Cost segregation for luxury ski condos and chalets</h3>
          <p>
            A cost segregation study, prepared by an engineering firm, moves
            furnishings, cabinetry, specialty lighting, flooring, and site
            work out of the building and into 5, 7, and 15 year property. That
            property qualifies for 100% bonus depreciation when it was acquired
            after January 19, 2025. Furnished Park City and Deer Valley rentals
            often have a large share of their cost in these categories.
          </p>
          <p>
            Illustration only: on a $1,800,000 Deer Valley condo with $300,000
            allocated to land, a study that reclassifies 25% of the $1,500,000
            building creates about $375,000 of first-year bonus depreciation.
            If the seven-day rule and material participation both apply, that
            loss can reduce federal tax by about $138,750 at a 37% bracket,
            subject to the excess business loss limit. Because the average stay
            is short, many advisers depreciate the remaining building over 39
            years rather than 27.5. Depreciation is recaptured when you sell,
            so the study pays best for owners planning to hold.
          </p>

          <h3>Utah&apos;s {RATE} nonresident income tax for out-of-state owners</h3>
          <p>
            Many Park City owners live in California, New York, or Florida.
            Utah taxes the net profit from a Utah rental at the flat {RATE},
            whether or not you live here, on a TC-40 with the TC-40B
            nonresident schedule. California and New York tax residents on
            worldwide income and generally allow a credit for the Utah tax, so
            the main cost is a second return. Florida has no income tax, so the
            Utah tax is a true added cost. Owners who hold the property in a
            multi-member LLC can also look at the Utah pass-through entity tax
            election described in our{" "}
            <TextLink href={ptetGuide.href}>{ptetGuide.label}</TextLink>.
          </p>
          <p>
            Our{" "}
            <TextLink href="/services/individual-high-earner-tax">
              high-earner and multi-state individual tax service
            </TextLink>{" "}
            prepares the federal, Utah, and home-state returns together, so
            each credit is claimed once and nothing is taxed twice.
          </p>
        </Prose>
        <InlineCta text="Want to know whether the seven-day rule and a cost segregation study would work on your property? The free review reads last year's return and your rental books." />
      </Section>

      <Section
        id="bookkeeping"
        heading="Bookkeeping best practices for Park City rentals"
        intro="Every strategy above depends on books that show gross income, real expenses, and days of use, property by property."
      >
        <Prose>
          <h3>Record gross payouts, not net deposits</h3>
          <p>
            Airbnb and Vrbo deposit a net amount after host fees, guest taxes,
            and sometimes cleaning fees. Record the gross booking amount as
            income and the platform fee as an expense, then tie the year to the
            platform&apos;s earnings summary and any Form 1099-K. Booking net
            hides the fees and makes your gross receipts look smaller than the
            platform reports to the IRS.
          </p>
          <h3>Treat HOA special assessments by what they pay for</h3>
          <p>
            Regular HOA dues are a current expense. A special assessment for a
            new roof, elevator, or lobby rebuild is usually a capital
            improvement added to your basis and depreciated, while an
            assessment for routine repairs can be expensed. Ask the HOA for
            the board resolution so the treatment can be supported.
          </p>
          <h3>Track snow removal, utilities, and personal use</h3>
          <p>
            Snow removal, plowing contracts, hot tub service, and winter
            utilities are some of the largest Park City operating costs. When
            you or your family use the property, expenses are split between
            rental and personal days. Personal use of more than 14 days, or
            more than 10% of the rented days, limits your deductions, so keep a
            calendar of both.
          </p>
          <h3>Reconcile the property management statement every month</h3>
          <p>
            A management company statement shows gross rent, its commission,
            cleaning, repairs, and the owner draw. Record each line, not just
            the deposit, and match it to the platform and bank records. Owners
            with more than one unit should keep each property as its own class
            in QuickBooks, so each has a separate profit report.
          </p>
          <p>
            Our{" "}
            <TextLink href="/services/bookkeeping">
              monthly bookkeeping and financial reporting service
            </TextLink>{" "}
            keeps rental books this way from {formatPrice(bookkeeping)}, and our{" "}
            <TextLink href="/services/bookkeeping-cleanup">
              QuickBooks cleanup and catch-up bookkeeping
            </TextLink>{" "}
            project rebuilds a year of payouts from {formatPrice(cleanup)}.
            Personal tax planning with rental schedules starts at{" "}
            {formatPrice(personalTax)}. Every package is on our{" "}
            <TextLink href="/pricing">transparent pricing page</TextLink>, and
            the full service for rental owners is on our{" "}
            <TextLink href={rentals.href}>{rentals.label}</TextLink> page. Local
            details for second-home owners are on our{" "}
            <TextLink href={parkCity.href}>{parkCity.label}</TextLink> page.
          </p>
        </Prose>
      </Section>

      <Section
        id="sources"
        tone="stone"
        heading="Key sources and official references"
        intro="Lodging tax rates come from the Utah State Tax Commission. Licensing rules come from Park City Municipal and Summit County. Federal rules come from the Internal Revenue Code and Treasury regulations."
      >
        <Prose>
          <ul className="list-disc space-y-3 pl-6">
            <li>
              <TextLink href="https://tax.utah.gov/business/sales-tax/sales/rates/">
                Utah State Tax Commission sales and use tax rate tables
              </TextLink>
            </li>
            <li>
              <TextLink href="https://tax.utah.gov/bulletin/tb-10-25.pdf">
                Utah Tax Bulletin 10-25 (secondary statewide transient room tax under 2025 H.B. 456)
              </TextLink>
            </li>
            <li>
              <TextLink href="https://files.tax.utah.gov/tax/forms/pubs/pub-56.pdf">
                Utah Publication 56, sales tax and transient room tax for lodging
              </TextLink>
            </li>
            <li>
              <TextLink href="https://tap.tax.utah.gov">
                Utah Taxpayer Access Point (TAP), where returns are filed
              </TextLink>
            </li>
            <li>
              <TextLink href="https://www.parkcity.gov">
                Park City Municipal Corporation, nightly rental business licensing
              </TextLink>
            </li>
            <li>
              <TextLink href="https://summitcountyutah.gov">
                Summit County, Utah, nightly rental licensing and transient room tax
              </TextLink>
            </li>
            <li>
              <TextLink href="https://www.ecfr.gov/current/title-26/section-1.469-1T">
                Treasury Regulation 1.469-1T (seven-day average stay exception)
              </TextLink>
            </li>
            <li>
              <TextLink href="https://www.irs.gov/newsroom/one-big-beautiful-bill-provisions">
                IRS guidance on the One Big Beautiful Bill provisions (100% bonus depreciation)
              </TextLink>
            </li>
          </ul>
        </Prose>
      </Section>

      <Section id="faq" heading="Park City short-term rental tax questions">
        <div className="max-w-3xl">
          <FaqSection faqs={FAQS} />
        </div>
      </Section>

      <CtaBanner
        title="Schedule Your Free Tax and Books Review"
        description={`Our Park City team checks which lodging taxes your platforms remit, reviews your license and rental books, and tests the seven-day rule and cost segregation against your ${YEAR} income. The review is free, and you keep the written summary.`}
        label="Schedule Your Free Tax and Books Review"
        href={siteConfig.cta.href}
      />
      <JsonLd
        data={articleSchema({
          path: page.href,
          headline: H1,
          description: DESCRIPTION,
          datePublished: DATE_PUBLISHED,
          dateModified: DATE_MODIFIED,
          about: [
            "Park City short-term rental tax",
            "Utah transient room tax",
            "Nightly rental licensing",
            "Short-term rental tax strategy",
          ],
        })}
      />
    </>
  );
}
