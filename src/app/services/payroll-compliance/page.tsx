import type { Metadata } from "next";
import { FeatureGrid, type Feature } from "@/components/FeatureGrid";
import { ItemList } from "@/components/ItemList";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { Prose, TextLink } from "@/components/Prose";
import { RelatedServices } from "@/components/RelatedServices";
import { Section } from "@/components/Section";
import { CtaBanner } from "@/components/visuals/CtaBanner";
import { FaqSection } from "@/components/visuals/FaqSection";
import { PayrollChecklistCard } from "@/components/visuals/PayrollChecklistCard";
import { serviceSchema, type Faq } from "@/lib/schema";
import { absoluteUrl, getService, siteConfig } from "@/lib/site-config";

const service = getService("payroll-compliance");
const TITLE = "Park City Payroll & Compliance";
const DESCRIPTION =
  "Recurring payroll, owner W-2 pay, Utah withholding and unemployment filings, and year-end W-2s and 1099s for Park City employers, including seasonal staff.";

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
    title: "Recurring payroll runs",
    body: "We set payroll up once, then run it on your schedule, including direct deposit, new hires, raises, and final paychecks. Your team is paid correctly and on time.",
  },
  {
    title: "Owner W-2 reasonable compensation",
    body: "If your business is an S-Corp, the IRS expects you to pay yourself a reasonable salary through payroll. We set a figure based on your role and the market, document how we reached it, and balance it against distributions.",
  },
  {
    title: "Utah withholding and unemployment",
    body: "We register, calculate, and file Utah income tax withholding with the Utah State Tax Commission, and unemployment insurance wage reports with the Utah Department of Workforce Services, alongside your federal deposits and returns.",
  },
  {
    title: "Seasonal and hospitality staffing",
    body: "Winter and summer hiring waves, tipped employees, changing hours, several pay rates, and staff who leave when the season ends all take extra care. We handle onboarding, tip reporting, and offboarding so everyone is paid right.",
  },
  {
    title: "W-2 and 1099 year-end filings",
    body: "W-2s for employees and 1099s for contractors are prepared from your payroll and bookkeeping records and filed on time, so January is a final check and not a scramble.",
  },
  {
    title: "Payroll that matches your books",
    body: "Every payroll posts to your accounting file, so wages, withholdings, and payroll tax liabilities always agree with what was actually paid and filed.",
  },
];

const SIGNS: readonly string[] = [
  "You run payroll yourself and worry about a missed deposit or filing",
  "You own an S-Corp and have never paid yourself through payroll",
  "You hire seasonally and sort out the paperwork from scratch each time",
  "You pay contractors and gather their details in January",
  "You have received a payroll tax penalty or notice",
];

const OUTCOME_ITEMS: readonly string[] = [
  "Employees are paid correctly and on schedule",
  "Federal and Utah deposits and filings are made on time",
  "Owner pay is documented and holds up if questioned",
];

const FAQS: readonly Faq[] = [
  {
    question: "What does an S-Corp owner need to do about payroll?",
    answer:
      "An S-Corp owner who works in the business generally must be paid a reasonable salary as a W-2 employee, with payroll taxes withheld, before taking more profit as distributions. We set the salary based on the role and the business, run it through payroll, and document our reasoning.",
  },
  {
    question: "Which Utah filings does an employer have to make?",
    answer:
      "Employers with staff in Utah generally file and pay state income tax withholding with the Utah State Tax Commission, and report wages for unemployment insurance with the Utah Department of Workforce Services, in addition to federal payroll deposits and returns. We confirm your registrations and filing schedule when we start and keep them current.",
  },
  {
    question: "Can you handle payroll for seasonal and tipped employees?",
    answer:
      "Yes. We set up multiple pay rates, tip reporting, and short-term hires, and we handle the paperwork when seasonal staff come on and when they leave. Your payroll stays accurate through the busy season and the quiet one.",
  },
  {
    question: "When are W-2 and 1099 forms due?",
    answer:
      "W-2s and 1099-NEC forms for contractors are generally due to recipients and to the government by January 31. We collect contractor information through the year, so the filing is a final check and not a rush.",
  },
];

export default function PayrollCompliancePage() {
  return (
    <>
      <PageHero
        trail={[
          { name: "Services", path: "/services" },
          { name: service.name, path: service.href },
        ]}
        eyebrow={service.name}
        title="Payroll and compliance for Park City employers, on time and filed correctly"
        intro="Payroll mistakes are expensive and stressful, and the rules change by state. We run payroll for your team and keep every federal and Utah filing on track, so you can focus on customers."
        answerQuestion="What does payroll and compliance cover for a Utah business?"
        answer="Payroll and compliance means employees are paid correctly and on schedule, and payroll taxes and filings are made to the federal government and to Utah. Our Park City team runs recurring payroll, sets owner W-2 pay at a reasonable level, handles Utah withholding and unemployment filings, and prepares year-end W-2s and 1099s."
        secondaryCta={{ label: "See all Park City accounting services", href: "/services" }}
      />

      <Section
        id="included"
        heading="What our payroll and compliance service covers"
        intro="From the weekly paycheck to the January filing, one team keeps it all moving."
      >
        <FeatureGrid items={INCLUDED} />
      </Section>

      <Section
        id="payroll-checklist"
        tone="stone"
        heading="A checklist that never gets skipped"
        intro="Payroll compliance is a set of small tasks on a fixed schedule. Missing one is what causes penalties, so we track each one."
        aside={<PayrollChecklistCard />}
      >
        <p className="mb-4 font-semibold text-ink">When the checklist is done, you can count on:</p>
        <ItemList items={OUTCOME_ITEMS} />
      </Section>

      <Section
        id="signs"
        heading="Signs your payroll needs a steadier hand"
        intro="If any of these are true, the risk is usually larger than it feels."
      >
        <div className="max-w-3xl">
          <ItemList items={SIGNS} variant="dot" />
        </div>
        <div className="mt-8">
          <Prose>
            <p>
              Contractors who pay crews and subcontractors can see how payroll
              and 1099s fit into job costing on our{" "}
              <TextLink href="/industries/construction-contractors">
                construction accounting and contractor bookkeeping
              </TextLink>{" "}
              page. Employers with remote staff outside Utah can read about
              multi-state registrations on our{" "}
              <TextLink href="/locations/salt-lake-city">
                Salt Lake City small business accounting
              </TextLink>{" "}
              page.
            </p>
          </Prose>
        </div>
      </Section>

      <RelatedServices
        currentSlug={service.slug}
        reasons={{
          bookkeeping:
            "Payroll posts straight to your books, so wage expense and tax liabilities match what was actually paid.",
          "tax-planning-preparation":
            "Owner pay and payroll taxes are a large part of S-Corp planning. We tie them to your yearly tax projections.",
          "business-accounting-advisory":
            "Staffing is often the biggest cost in a business. We build hiring and seasonal headcount into your cash forecasts and margins.",
        }}
      />

      <Section
        id="faq"
        heading="Payroll questions we hear from Park City employers"
        intro="Straight answers about owner pay, Utah filings, and seasonal teams."
      >
        <div className="max-w-3xl">
          <FaqSection faqs={FAQS} />
        </div>
      </Section>

      <CtaBanner
        title="Take payroll off your plate"
        description="Our Park City team reviews how payroll runs today, points out any filing gaps, and explains how we would take it over. There is no cost and no obligation."
      />
      <JsonLd data={serviceSchema(service)} />
    </>
  );
}
