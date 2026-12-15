import type { Metadata } from "next";
import { FeatureGrid, type Feature } from "@/components/FeatureGrid";
import { ItemList } from "@/components/ItemList";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { RelatedServices } from "@/components/RelatedServices";
import { Section } from "@/components/Section";
import { CtaBanner } from "@/components/visuals/CtaBanner";
import { FaqSection } from "@/components/visuals/FaqSection";
import { TaxCalendarCard } from "@/components/visuals/TaxCalendarCard";
import { serviceSchema, type Faq } from "@/lib/schema";
import { absoluteUrl, getService, siteConfig } from "@/lib/site-config";

const service = getService("tax-planning-preparation");
const TITLE = "Park City Tax Planning & Preparation";
const DESCRIPTION =
  "Year-round federal and Utah tax planning, estimated tax projections, and return preparation for S-Corps, LLCs, partnerships, and high earners in Park City.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: absoluteUrl(service.href) },
  openGraph: {
    type: "website",
    url: absoluteUrl(service.href),
    siteName: siteConfig.name,
    title: `${TITLE} | ${siteConfig.name}`,
    description: DESCRIPTION,
  },
};

const RETURNS: readonly Feature[] = [
  {
    title: "S-Corp returns",
    body: "Federal and Utah S-Corp returns, plus the K-1s the owners need for their personal returns. We also check that owner salary and distributions are set up so the structure really saves money.",
  },
  {
    title: "LLC returns",
    body: "An LLC can be taxed in several different ways. We confirm how yours is treated, file the right return, and tell you if a different setup would fit better.",
  },
  {
    title: "Corporate returns",
    body: "C-Corporation returns prepared from reconciled books, with attention to deductions, owner compensation, and the timing of income and expenses at year end.",
  },
  {
    title: "Partnership returns",
    body: "Federal and Utah partnership returns with a K-1 for each partner, backed by clear records of each partner's share, so every personal return starts from accurate numbers.",
  },
  {
    title: "Complex individual returns",
    body: "Returns for owners and high earners with business income, K-1s from several entities, rental property, stock compensation, or income in more than one place. We prepare yours alongside the business returns so nothing is counted twice or missed.",
  },
];

const YEAR_ROUND: readonly Feature[] = [
  {
    title: "Year-round tax minimization",
    body: "We look for legitimate savings all year: how you pay yourself, what you buy and when, retirement contributions, and available credits. Many of the best moves only work if they are made before December 31.",
  },
  {
    title: "Estimated tax projections",
    body: "We project what you will owe from your current books, then set federal and Utah quarterly payments to match your real profit. No guessing, and no surprise in April.",
  },
  {
    title: "Audit support",
    body: "If the IRS or the Utah State Tax Commission sends a notice or asks for documents, we help you understand it, gather the support, and prepare the response. Returns built from reconciled books come with the paper trail already in place.",
  },
];

const SIGNS: readonly string[] = [
  "You find out what you owe only after the return is finished",
  "Your quarterly estimated payments are a guess or a round number",
  "Your LLC is profitable and no one has checked whether an S-Corp fits",
  "Your return depends on K-1s from several entities and is late every year",
  "You received a tax notice and are not sure what it means or what to do",
];

const HOW_ITEMS: readonly string[] = [
  "We plan from current numbers, not last year's return",
  "Business and personal returns are prepared together",
  "You hear from us before deadlines, not after",
];

const FAQS: readonly Faq[] = [
  {
    question: "When should a business start tax planning?",
    answer:
      "Now, and every quarter after that. Planning pays off most before year end, because many savings depend on choices made before December 31. If the year is already far along, we can still review your situation, then lay out a calendar for the year ahead.",
  },
  {
    question: "How are quarterly estimated payments decided?",
    answer:
      "We project your income and tax for both federal and Utah from your current books, then set payments to match. As a general rule, paying at least 90 percent of this year's tax, or 100 percent of last year's tax (110 percent for higher-income taxpayers), avoids underpayment penalties. We weigh those rules against your cash flow.",
  },
  {
    question: "Do you prepare both business and personal returns?",
    answer:
      "Yes. We prepare S-Corp, LLC, corporate, and partnership returns, along with the personal returns of the owners. Preparing them together means K-1 numbers, owner pay, and personal deductions all agree.",
  },
  {
    question: "What happens if we receive an IRS or Utah tax notice?",
    answer:
      "Send it to us as soon as it arrives. We read it with you, explain what it is asking, pull the support from your books, and prepare a response. Notices carry deadlines, so early is always better than late.",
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
        title="Proactive tax planning and preparation for Park City business owners and high earners"
        intro="Filing a return tells you what already happened. Planning during the year lets you change what happens next. We do both, for your business and for you personally, at the federal and Utah levels."
        answerQuestion="What is proactive tax planning?"
        answer="Proactive tax planning means we estimate your tax during the year, while there is still time to change the result, instead of only filing a return after the year ends. Our Park City team prepares federal and Utah returns for S-Corps, LLCs, corporations, partnerships, and complex individuals, and uses your current books to keep estimated payments and decisions on track."
        secondaryCta={{ label: "See all services", href: "/services" }}
      />

      <Section
        id="returns"
        heading="The returns we prepare and file"
        intro="Business and personal returns for owner-operated companies and the people who own them."
      >
        <FeatureGrid items={RETURNS} />
      </Section>

      <Section
        id="tax-calendar"
        tone="stone"
        heading="A tax calendar that runs all year"
        intro="Four checkpoints, one in each quarter, so decisions get made while they can still change your tax bill."
        aside={<TaxCalendarCard />}
      >
        <p className="mb-4 font-semibold text-ink">What this looks like in practice:</p>
        <ItemList items={HOW_ITEMS} />
      </Section>

      <Section
        id="year-round"
        heading="What we do between filings"
        intro="The return is the last step. The savings come from the work before it."
      >
        <FeatureGrid items={YEAR_ROUND} />
      </Section>

      <Section
        id="signs"
        tone="stone"
        heading="Signs it is time for proactive tax planning"
        intro="If any of these fit, a plan is likely to save more than it costs."
      >
        <div className="max-w-3xl">
          <ItemList items={SIGNS} variant="dot" />
        </div>
      </Section>

      <RelatedServices
        currentSlug={service.slug}
        reasons={{
          bookkeeping:
            "Tax planning only works when profit is known. Our monthly books give us the real year-to-date numbers to plan from.",
          "business-accounting-advisory":
            "When the plan involves choosing between an LLC and an S-Corp, or forecasting the cash to pay the tax, advisory work puts numbers behind the decision.",
          "payroll-compliance":
            "Owner salary and payroll filings are central to S-Corp savings. We run payroll so the pay we plan is the pay that happens.",
        }}
      />

      <Section
        id="faq"
        heading="Tax planning questions we hear from Park City owners"
        intro="Plain answers about timing, estimates, and notices."
      >
        <div className="max-w-3xl">
          <FaqSection faqs={FAQS} />
        </div>
      </Section>

      <CtaBanner
        title="Find out what you will owe before the year ends"
        description="Our Park City team reviews your prior-year return and current numbers, then shows you where tax planning could change the outcome. There is no cost and no obligation."
      />
      <JsonLd data={serviceSchema(service)} />
    </>
  );
}
