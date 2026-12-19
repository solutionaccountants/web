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
import { TaxCalendarCard } from "@/components/visuals/TaxCalendarCard";
import { serviceSchema, type Faq } from "@/lib/schema";
import {
  absoluteUrl,
  ENGAGEMENT_PROMISE,
  formatPrice,
  getPricingTier,
  getService,
  siteConfig,
  UTAH_INCOME_TAX,
} from "@/lib/site-config";

// This page also answers /services/tax-planning and
// /services/utah-tax-planning, which 301-redirect here (next.config.ts), so
// no second Utah tax planning page competes with it in search.
const service = getService("tax-planning-preparation");
const businessTier = getPricingTier("business-tax-planning");
const personalTier = getPricingTier("individual-tax");
const businessPrice = formatPrice(businessTier);
const personalPrice = formatPrice(personalTier);
const { rate: RATE, year: YEAR } = UTAH_INCOME_TAX;

/*
 * Federal SALT deduction cap for 2026 under the 2025 federal tax law, for
 * single and joint filers (married filing separately is half). The cap drops
 * by 30 percent of MAGI above the threshold, down to the floor. Check these
 * each January, since both figures are indexed for inflation.
 */
const SALT = {
  cap: "$40,400",
  threshold: "$505,000",
  floor: "$10,000",
  floorAt: "$606,333",
};

const TITLE = "Utah Tax Planning, PTET & Multi-State Tax | Park City, UT";
const DESCRIPTION = `Utah tax planning in Park City: ${RATE} PTET election modeling, SALT cap strategy, and multi-state returns for S-Corps and high earners. From ${personalPrice}.`;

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

const UTAH_FACTS = [
  [
    `Utah individual income tax rate (${YEAR})`,
    `${RATE} flat, down from 4.5% in 2025. Set by ${YEAR} S.B. 60, retroactive to January 1, ${YEAR}.`,
  ],
  [`Utah corporate income tax rate (${YEAR})`, `${RATE} flat, under the same ${YEAR} S.B. 60 rate cut.`],
  [
    "Utah pass-through entity tax (PTET)",
    `An elective ${RATE} entity-level tax under Utah Code 59-10-1403.2, extended by ${YEAR} H.B. 77.`,
  ],
  [
    "Who can elect PTET",
    "S-Corps and partnerships, including LLCs taxed as either. Single-member LLCs disregarded for tax cannot elect.",
  ],
  [
    "How and when PTET is paid",
    "Paid through the Utah Taxpayer Access Point (TAP) with the TC-75 SALT Report by the last day of the tax year: December 31 for calendar-year entities.",
  ],
  [
    `Federal SALT deduction cap (${YEAR})`,
    `${SALT.cap}, reduced by 30% of modified AGI above ${SALT.threshold}, down to ${SALT.floor} at about ${SALT.floorAt} of MAGI.`,
  ],
] as const;

const PTET_RULES: readonly string[] = [
  "Open to S-Corps and partnerships, including LLCs taxed as either one",
  "Not open to single-member LLCs that are disregarded for tax",
  "Covers every individual owner: no one can opt out",
  "Cannot be reversed or refunded once made for the year",
  "Needs the TC-75 SALT Report and payment through TAP by December 31 for most entities",
];

const MULTI_STATE: readonly Feature[] = [
  {
    title: "Multi-state residency planning",
    body: "Many Park City residents split time with California, New York, or another high-tax state. Utah generally presumes you are domiciled here if you claim the primary residential property tax exemption on a Utah home. Residency planning documents where you live and files part-year or nonresident returns correctly.",
  },
  {
    title: "Second homes and short-term rental nexus",
    body: "A Park City or Deer Valley rental owned by a nonresident creates Utah-source income and a Utah nonresident return. A Utah resident who owns a rental in another state may owe that state a return too. Each rental also brings sales and lodging tax duties.",
  },
  {
    title: "RSU and equity compensation planning",
    body: "RSUs are taxed as wages when they vest, and employers often withhold federal tax at a flat 22 percent, which can fall short for high earners. When you moved states during the vesting period, many states share the income by workdays. Projections catch the gap before April.",
  },
  {
    title: "S-Corp reasonable compensation reviews",
    body: "An S-Corp owner who works in the business must take a reasonable salary before distributions. Too low invites IRS scrutiny; too high wastes payroll tax. A reasonable compensation review sets a salary you can support with market data and documents why.",
  },
];

const RETURNS: readonly Feature[] = [
  {
    title: "S-Corp returns (Form 1120-S)",
    body: "Federal and Utah S-Corp returns with the K-1s each owner needs, prepared from reconciled books, with owner salary and distributions checked against the plan.",
  },
  {
    title: "Partnership returns (Form 1065)",
    body: "Federal and Utah partnership returns with a K-1 for each partner, backed by clear capital account records so every personal return starts from accurate numbers.",
  },
  {
    title: "Complex individual returns",
    body: "Federal, Utah, and other state returns for owners and high earners with K-1s, rental property, equity compensation, or income in more than one state.",
  },
];

const FAQS: readonly Faq[] = [
  {
    question: `What is the Utah income tax rate for ${YEAR}?`,
    answer: `Utah's income tax rate for ${YEAR} is a flat ${RATE} for individuals and corporations. ${YEAR} S.B. 60 lowered it from 4.5%, retroactive to January 1, ${YEAR}. The elective pass-through entity tax uses the same ${RATE} rate.`,
  },
  {
    question: "Should my S-Corp or partnership make the Utah PTET election?",
    answer: `Often yes, if the owners itemize and already reach the federal SALT cap. The entity pays Utah tax at ${RATE} and generally deducts it on the federal return, while the owners claim a Utah credit for their share. It does not help every owner, so we model it from current books before December 31.`,
  },
  {
    question: `How does the ${YEAR} SALT cap affect Park City business owners?`,
    answer: `For ${YEAR}, individuals can deduct up to ${SALT.cap} of state and local taxes. The cap shrinks once modified AGI passes ${SALT.threshold} and returns to ${SALT.floor} at about ${SALT.floorAt}. High-earning pass-through owners lose most of the deduction, which is why the PTET election is especially valuable for them.`,
  },
  {
    question: "Do I owe Utah tax on a Park City rental if I live in another state?",
    answer:
      "Generally yes. Rental income from Utah property is Utah-source income, so a nonresident owner usually files a Utah nonresident return. Short-term rentals also carry sales and lodging tax obligations, and your home state may tax the same income with a credit for the Utah tax.",
  },
  {
    question: "How much does Utah tax planning cost?",
    answer: `Personal Tax Filing & Planning starts at ${personalPrice}, and Business Tax Compliance & Year-Round Strategy starts at ${businessPrice}, each with an annual engagement option. ${ENGAGEMENT_PROMISE}`,
  },
  {
    question: "When is the deadline to make the Utah PTET election?",
    answer:
      "The PTET payment and the TC-75 SALT Report must be submitted through the Utah Taxpayer Access Point by the last day of the entity's tax year, which is December 31 for calendar-year S-Corps and partnerships. Missing it means waiting a full year, so modeling should start in the fall.",
  },
];

export default function TaxPlanningPage() {
  return (
    <>
      <PageHero
        trail={[
          { name: "Services", path: "/services" },
          { name: service.name, path: service.href },
        ]}
        eyebrow={service.name}
        title="Utah tax planning, PTET elections, and multi-state compliance for Park City owners and high earners"
        intro={`Utah tax planning estimates your federal and Utah tax during the year, while there is still time to change it. We model the ${RATE} Utah PTET election, plan around the ${YEAR} SALT cap, and file multi-state returns for S-Corps, partnerships, executives, and investors in Park City and the Salt Lake Valley. Plans start at ${personalPrice} after a Free Tax and Books Review.`}
        answerQuestion="What does Utah tax planning cost, and how does it start?"
        answer={`Personal Tax Filing & Planning starts at ${personalPrice}, and Business Tax Compliance & Year-Round Strategy starts at ${businessPrice}, with an annual option for each. It starts with a Free Tax and Books Review of your last return and current books, followed by a fixed, written scope. Our Utah CPAs prepare and sign every return and answer IRS and Utah State Tax Commission notices.`}
        secondaryCta={{ label: "Compare tax planning packages", href: "/pricing" }}
      />

      <Section
        id="utah-tax-facts"
        heading={`${YEAR} Utah tax facts every Park City owner should know`}
        intro={`Utah taxes individual and corporate income at a flat ${RATE} for ${YEAR}, and S-Corps and partnerships can elect to pay that tax at the entity level. This table summarizes the Utah and federal figures that drive ${YEAR} tax planning.`}
      >
        <DataTable
          caption={`${YEAR} Utah income tax, PTET, and federal SALT cap summary`}
          columns={["Tax item", `${YEAR} rule`]}
          rows={UTAH_FACTS}
          minWidth="min-w-[36rem]"
        />
        <p className="mt-6 max-w-3xl text-sm text-muted">
          Figures reflect Utah and federal law as of {YEAR}. Rates and
          thresholds can change each legislative session, so every plan is
          confirmed against current law before you act.
        </p>
      </Section>

      <Section
        id="ptet"
        tone="stone"
        heading="How the Utah PTET election works for S-Corps and partnerships"
        intro={`The Utah pass-through entity tax (PTET) lets an S-Corp or partnership pay Utah income tax at ${RATE} on behalf of its owners. The entity generally deducts that tax on its federal return, which works around the federal SALT cap.`}
        aside={
          <div className="rounded-2xl border border-t-4 border-line border-t-accent bg-paper p-6 shadow-sm sm:p-8">
            <h3 className="mb-5 text-xl">Utah PTET election rules at a glance</h3>
            <ItemList items={PTET_RULES} variant="dot" />
          </div>
        }
      >
        <Prose>
          <h3>Why PTET saves federal tax</h3>
          <p>
            Without the election, Utah tax on pass-through profit is paid by
            each owner and counts toward the federal SALT deduction cap.
            With the election, the S-Corp or partnership pays the Utah tax,
            deducts it as a business expense, and each owner claims a Utah
            credit for their share. The federal deduction moves from the
            capped personal return to the uncapped business return.
          </p>
          <h3>{`Why the ${YEAR} SALT cap makes PTET more valuable`}</h3>
          <p>
            {`For ${YEAR}, the federal SALT cap is ${SALT.cap}, but it drops by 30% of modified AGI above ${SALT.threshold} and returns to ${SALT.floor} at about ${SALT.floorAt}. High-earning pass-through owners in Park City and the Salt Lake Valley often land in that phase-down range, where PTET recovers a deduction they would otherwise lose.`}
          </p>
          <h3>Why PTET needs a projection before December 31</h3>
          <p>
            The PTET payment and TC-75 SALT Report are due through the Utah
            Taxpayer Access Point by the last day of the tax year. The
            election cannot be reversed, and it covers every individual
            owner. We project the full year from current books in the fall,
            then recommend the election only when the savings are real.
          </p>
          <p>
            For the full set of figures, including the SALT phase-out table and
            the year-end compliance calendar, read our{" "}
            <TextLink href="/resources/2026-utah-small-business-tax-ptet-guide">
              2026 Utah PTET election and SALT cap phase-out guide
            </TextLink>
            . To estimate your own SALT cap, PTET payment, and federal savings
            in a minute, try our free{" "}
            <TextLink href="/tools/utah-ptet-calculator">
              2026 Utah PTET and SALT cap savings calculator
            </TextLink>
            .
          </p>
        </Prose>
        <InlineCta
          text={`Not sure whether your S-Corp or partnership should elect PTET for ${YEAR}? We model it during the free review.`}
        />
      </Section>

      <Section
        id="multi-state"
        heading="Multi-state tax compliance for Park City residents and second-home owners"
        intro="Park City draws executives, remote workers, and second-home owners with ties to more than one state. Multi-state tax compliance makes sure each state taxes only what it should, and that credits prevent paying twice."
      >
        <FeatureGrid items={MULTI_STATE} columns={2} />
        <div className="mt-10">
          <Prose>
            <p>
              Complex personal returns are covered in depth on our{" "}
              <TextLink href="/services/individual-high-earner-tax">
                high-earner and multi-state individual tax
              </TextLink>{" "}
              page. Second-home owners will find residency and rental rules on
              our{" "}
              <TextLink href="/locations/park-city">
                Park City accountant and bookkeeping
              </TextLink>{" "}
              page, and rental investors can see every tax lever and deadline on
              our{" "}
              <TextLink href="/industries/real-estate-short-term-rentals">
                short-term rental and real estate investor accounting
              </TextLink>{" "}
              page.
            </p>
          </Prose>
        </div>
      </Section>

      <Section
        id="returns"
        tone="stone"
        heading="Business and personal returns we prepare and file"
        intro="Utah tax planning ends with accurate returns. Our CPAs prepare business and personal returns together, so K-1 numbers, owner pay, and the PTET credit all agree."
      >
        <FeatureGrid items={RETURNS} />
      </Section>

      <Section
        id="tax-calendar"
        heading="A year-round Utah tax planning calendar"
        intro="Utah tax planning runs on four quarterly checkpoints, so decisions are made while they can still change the tax bill."
        aside={<TaxCalendarCard />}
      >
        <Prose>
          <p>
            Each quarter, current books update your federal and Utah tax
            projection and your estimated payments. In the fall, the PTET
            model and S-Corp salary review set year-end moves. When a plan
            involves cash timing, such as funding a large PTET payment in
            December, our{" "}
            <TextLink href="/services/business-accounting-advisory">
              fractional CFO and cash flow advisory
            </TextLink>{" "}
            team forecasts the cash to cover it.
          </p>
        </Prose>
      </Section>

      <Section
        id="tax-pricing"
        tone="stone"
        heading="Utah tax planning packages and starting prices"
        intro={`Utah tax planning at ${siteConfig.name} is priced as a flat monthly or annual fee, never by the hour. ${ENGAGEMENT_PROMISE}`}
      >
        <PricingCards tiers={[personalTier, businessTier]} />
        <p className="mt-8 max-w-3xl text-muted">
          See every package side by side, including bookkeeping and cleanup,
          on our{" "}
          <TextLink href="/pricing">transparent pricing and monthly packages</TextLink>{" "}
          page.
        </p>
      </Section>

      <Section
        id="faq"
        heading="Utah tax planning and PTET questions from Park City owners"
        intro="Rates, deadlines, residency, and cost, answered plainly."
      >
        <div className="max-w-3xl">
          <FaqSection faqs={FAQS} />
        </div>
      </Section>

      <RelatedServices
        currentSlug={service.slug}
        reasons={{
          "individual-high-earner-tax":
            "Equity pay, rentals, and income in other states need a personal return planned with the same care as the business.",
          bookkeeping:
            "Tax planning only works when profit is known. Monthly books provide the year-to-date numbers to plan from.",
          "business-accounting-advisory":
            "A fractional CFO forecasts the cash for estimated payments and PTET, so a tax plan never strains the bank account.",
        }}
      />

      <CtaBanner
        title={`Find out if PTET could lower your ${YEAR} tax`}
        description="Our Park City team reviews your prior-year return and current books, models the Utah PTET election, and shows where planning could change the outcome. The review is free and carries no obligation."
      />
      <JsonLd data={serviceSchema(service, [personalTier, businessTier])} />
    </>
  );
}
