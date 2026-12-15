import type { Metadata } from "next";
import { FeatureGrid, type Feature } from "@/components/FeatureGrid";
import { ItemList } from "@/components/ItemList";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { RelatedServices } from "@/components/RelatedServices";
import { Section } from "@/components/Section";
import { CtaBanner } from "@/components/visuals/CtaBanner";
import { FaqSection } from "@/components/visuals/FaqSection";
import { KpiSnapshotCard } from "@/components/visuals/KpiSnapshotCard";
import { serviceSchema, type Faq } from "@/lib/schema";
import { absoluteUrl, getService, siteConfig } from "@/lib/site-config";

const service = getService("business-accounting-advisory");
const TITLE = "Park City Business Accounting Advisory";
const DESCRIPTION =
  "LLC versus S-Corp analysis, cash flow forecasting, margin analysis, and KPI dashboards that help Park City business owners make confident decisions.";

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

const INCLUDED: readonly Feature[] = [
  {
    title: "Entity structuring: LLC vs. S-Corp analysis",
    body: "We model your actual profit under each structure, including owner salary, payroll cost, and tax, so you see the real after-tax difference before you change anything.",
  },
  {
    title: "Cash flow forecasting",
    body: "We project your cash for the coming months from your history, your seasons, and the bills we know are coming. You can see when to hire, when to buy equipment, and when tax payments are due.",
  },
  {
    title: "Margin analysis",
    body: "We look at what each service, product, property, or project really earns after its direct costs. Many owners are surprised by which work pays best and which quietly loses money.",
  },
  {
    title: "KPI dashboards",
    body: "We choose the handful of numbers that matter for your business and show them in one view every month, with plain-language notes on what moved.",
  },
  {
    title: "Regular review meetings",
    body: "We sit down on a schedule that suits you to go over results, answer questions, and agree on next steps, so the numbers lead to action.",
  },
  {
    title: "Systems and process improvement",
    body: "We tidy how invoices, bills, and expenses move through the business, so the accounting runs smoothly and takes less of your time.",
  },
];

const SIGNS: readonly string[] = [
  "You have never compared an LLC and an S-Corp using your real numbers",
  "The business looks profitable on paper, but cash always feels tight",
  "You are not sure which services, products, or properties earn the most",
  "You are planning to hire, expand, or buy and want to test the idea first",
  "A lender, partner, or buyer wants reports you cannot easily produce",
];

const VISIBILITY_ITEMS: readonly string[] = [
  "See profit and cash in the same place, in plain language",
  "Know how much to set aside for taxes before the bill arrives",
  "Spot a slipping margin while it is still easy to fix",
];

const FAQS: readonly Faq[] = [
  {
    question: "How do we know if an S-Corp is better than an LLC?",
    answer:
      "Compare after-tax results, not labels. An LLC can elect to be taxed as an S-Corp, so this is a tax choice, not a different kind of company. It can reduce certain self-employment taxes when profit is high enough, but it requires a reasonable owner salary, payroll, and an extra return. We run your numbers both ways so you can decide with facts.",
  },
  {
    question: "What is the difference between bookkeeping and advisory?",
    answer:
      "Bookkeeping records and reports what happened. Advisory uses those reports to look ahead: forecasting cash, comparing options, and recommending actions. We usually recommend current books first, because a forecast built on messy data is a guess.",
  },
  {
    question: "What goes on a KPI dashboard?",
    answer:
      "Only numbers you will act on. Common examples are gross margin, how many months of cash the business could cover, how much to set aside for taxes, and the trend in net profit. We choose them with you, based on how your business earns money.",
  },
  {
    question: "Can you forecast cash flow for a seasonal Park City business?",
    answer:
      "Yes. Seasonal income is a big part of life in Park City, so we build forecasts around winter, summer, and the quieter shoulder seasons. You see how much cash to hold back in busy months to cover the slower ones.",
  },
];

export default function AdvisoryPage() {
  return (
    <>
      <PageHero
        trail={[
          { name: "Services", path: "/services" },
          { name: service.name, path: service.href },
        ]}
        eyebrow={service.name}
        title="Business accounting and advisory that turns your numbers into decisions"
        intro="Good records are the start. The value comes from knowing what they mean and what to do next. We help you choose the right structure, plan your cash, and see which parts of the business earn the most."
        answerQuestion="What does an accounting advisor do for a small business?"
        answer="An accounting advisor explains what your financial data means and what to do about it. Our Park City team compares entity structures such as an LLC and an S-Corp, forecasts cash, studies margins, and builds a simple dashboard so you can see profit, cash, and tax needs at a glance."
        secondaryCta={{ label: "See all services", href: "/services" }}
      />

      <Section
        id="included"
        heading="How our advisory work helps you decide"
        intro="Practical analysis in plain English, built on your own books."
      >
        <FeatureGrid items={INCLUDED} />
      </Section>

      <Section
        id="kpi-snapshot"
        tone="stone"
        heading="Clean financial visibility, on one screen"
        intro="Instead of digging through reports, you get a short dashboard that answers the questions owners ask most."
        aside={<KpiSnapshotCard />}
      >
        <p className="mb-4 font-semibold text-ink">With a dashboard like this, you can:</p>
        <ItemList items={VISIBILITY_ITEMS} />
      </Section>

      <Section
        id="signs"
        heading="Signs you could use an advisor"
        intro="Advisory is for owners who face a decision and want facts before they act."
      >
        <div className="max-w-3xl">
          <ItemList items={SIGNS} variant="dot" />
        </div>
      </Section>

      <RelatedServices
        currentSlug={service.slug}
        reasons={{
          bookkeeping:
            "Advice is only as good as the data behind it. Monthly bookkeeping gives every forecast and dashboard a reliable base.",
          "tax-planning-preparation":
            "Entity and cash decisions have tax effects. Our tax work models them, so a good business choice never becomes a tax surprise.",
          "payroll-compliance":
            "Owner pay and staffing costs drive both margin and tax. Payroll puts the plan into action every pay period.",
        }}
      />

      <Section
        id="faq"
        heading="Advisory questions we hear from Park City owners"
        intro="Straight answers about structure, forecasts, and dashboards."
      >
        <div className="max-w-3xl">
          <FaqSection faqs={FAQS} />
        </div>
      </Section>

      <CtaBanner
        title="Get a clear view of where the business stands"
        description="Our Park City team reviews your structure, books, and tax position, then explains what we see and what could improve. There is no cost and no obligation."
      />
      <JsonLd data={serviceSchema(service)} />
    </>
  );
}
