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
import { MonthlyCloseCard } from "@/components/visuals/MonthlyCloseCard";
import { serviceSchema, type Faq } from "@/lib/schema";
import { absoluteUrl, getService, siteConfig } from "@/lib/site-config";

const service = getService("bookkeeping");
const TITLE = "Park City Monthly Bookkeeping";
const DESCRIPTION =
  "Monthly reconciliations, QuickBooks and Xero cleanup, and decision-ready financial reports for Park City and Salt Lake Valley business owners.";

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
    title: "Clean monthly reconciliations",
    body: "Every bank, credit card, and loan account is matched to its statement each month. When your books agree with the bank, you can trust every report built on top of them.",
  },
  {
    title: "Accrual and cash visibility",
    body: "A cash view shows money in and out. An accrual view also shows what you have earned and what you owe, even before the money moves. We set up the view your business needs, so a large unpaid bill never hides the real picture.",
  },
  {
    title: "QuickBooks and Xero setup",
    body: "Starting fresh or switching platforms? We build your chart of accounts, bank feeds, and invoicing in the system that fits, so the software works for your business and not the other way around.",
  },
  {
    title: "QuickBooks and Xero cleanup",
    body: "Behind on the books or inheriting a mess? We catch up missing months, fix misposted transactions, and remove duplicates, so you start from a clean base instead of last year's problems.",
  },
  {
    title: "Decision-ready reports",
    body: "A Profit & Loss statement, a Balance Sheet, and a Cash Flow statement arrive every month, each with a short plain-English note on what changed and why it matters.",
  },
  {
    title: "Built for seasonal businesses",
    body: "Park City income rises and falls with the seasons. We track results by month and by season, so a quiet shoulder-season month reads as expected, not alarming.",
  },
];

const SIGNS: readonly string[] = [
  "You learn how the year went only when the tax return is due",
  "Your bank balance and your books show different numbers",
  "Months of transactions are uncategorized or missing",
  "You know whether there is cash in the account but not whether the business is profitable",
  "Your tax preparer keeps asking the same questions about last year",
];

const KNOW_ITEMS: readonly string[] = [
  "Whether the business made money last month",
  "How much cash you can safely use",
  "What you owe vendors, lenders, and tax agencies",
];

const FAQS: readonly Faq[] = [
  {
    question: "Do you work in QuickBooks, Xero, or both?",
    answer:
      "Both. We use the platform you already have, and we can recommend or set up the better fit if you are starting over or the current one is not working. You always keep access to your own file, so you can see everything we do.",
  },
  {
    question: "What if our books are months behind or a mess?",
    answer:
      "That is common, and it is fixable. We start with a cleanup: we review each account, catch up missing months, correct misposted transactions, and tell you plainly what we found. Once the books are current, monthly bookkeeping keeps them that way.",
  },
  {
    question: "Should our business use cash basis or accrual accounting?",
    answer:
      "It depends on your size, your lenders, and how you bill customers. Many small businesses run day to day on a cash view and also want an accrual view to see unpaid invoices and bills. Tax rules limit which method a business can use on its return, so we confirm that against your tax plan and set up reporting that shows both when it helps.",
  },
  {
    question: "When do monthly reports arrive after the month closes?",
    answer:
      "Once your account activity is current, reports follow shortly after month end. We confirm the exact timing with you when we start, so you know when to expect them and what we need from you to hit that date.",
  },
];

export default function BookkeepingPage() {
  return (
    <>
      <PageHero
        trail={[
          { name: "Services", path: "/services" },
          { name: service.name, path: service.href },
        ]}
        eyebrow={service.name}
        title="Monthly bookkeeping and financial reports you can use to run your Park City business"
        intro="Most owners do not want to learn accounting. They want to know whether the business is making money, how much cash is safe to spend, and what the tax bill will be. We keep the records current every month so those answers are always close at hand."
        answerQuestion="What does monthly bookkeeping include?"
        answer="Monthly bookkeeping means every bank and credit card account is reconciled to its statement, every transaction is categorized, and you receive a Profit & Loss statement, Balance Sheet, and Cash Flow statement you can read and act on. Our Park City team does the work in QuickBooks or Xero, so your taxes and your decisions rest on numbers you can trust."
        secondaryCta={{ label: "See all Park City accounting services", href: "/services" }}
      />

      <Section
        id="included"
        heading="What our monthly bookkeeping covers"
        intro="Six pieces that turn a pile of bank activity into a clear picture of the business."
      >
        <FeatureGrid items={INCLUDED} />
      </Section>

      <Section
        id="monthly-cadence"
        tone="stone"
        heading="What happens each month, and what you receive"
        intro="The rhythm never changes, which is the point. You always know what is being reconciled, when to expect reports, and what we still need from you."
        aside={<MonthlyCloseCard />}
      >
        <p className="mb-4 font-semibold text-ink">
          After every close, you can answer three questions:
        </p>
        <ItemList items={KNOW_ITEMS} />
      </Section>

      <Section
        id="signs"
        heading="Signs your books need attention"
        intro="If any of these sound familiar, the books are costing you time, money, or both."
      >
        <div className="max-w-3xl">
          <ItemList items={SIGNS} variant="dot" />
        </div>
        <div className="mt-8">
          <Prose>
            <p>
              If several of these signs apply and the file is months behind,
              monthly bookkeeping starts with a one-time{" "}
              <TextLink href="/services/bookkeeping-cleanup">
                QuickBooks cleanup and catch-up bookkeeping project in Park City
              </TextLink>
              , priced as a fixed fee, so the first monthly close begins from
              reconciled, tax-ready books.
            </p>
            <p>
              Still deciding between a bookkeeper on their own and one team for
              books and tax? Our{" "}
              <TextLink href="/resources/cpa-vs-bookkeeper-utah">
                CPA vs. bookkeeper in Utah comparison guide
              </TextLink>{" "}
              lays out the costs, the cleanup risk, and how to switch firms
              without missing a deadline.
            </p>
            <p>
              Some industries need more than a standard chart of accounts.
              Builders and trades need job costing, described on our{" "}
              <TextLink href="/industries/construction-contractors">
                construction accounting and contractor bookkeeping
              </TextLink>{" "}
              page, and rental owners need books kept by property, described
              on our{" "}
              <TextLink href="/industries/real-estate-short-term-rentals">
                short-term rental and real estate investor accounting
              </TextLink>{" "}
              page.
            </p>
          </Prose>
        </div>
      </Section>

      <RelatedServices
        currentSlug={service.slug}
        reasons={{
          "bookkeeping-cleanup":
            "Already months behind? We catch up the past for a fixed project fee first, then begin your monthly close from a clean start.",
          "tax-planning-preparation":
            "Clean books make tax planning accurate. Your estimates and your return come straight from the numbers we reconcile every month.",
          "business-accounting-advisory":
            "Once the books are current, we use them to forecast cash, study margins, and build the dashboard that guides your decisions.",
          "payroll-compliance":
            "Payroll posts to your books automatically, so wages and payroll taxes always match what was actually paid.",
        }}
      />

      <Section
        id="faq"
        heading="Bookkeeping questions we hear from Park City owners"
        intro="Straight answers about software, cleanup, and what to expect each month."
      >
        <div className="max-w-3xl">
          <FaqSection faqs={FAQS} />
        </div>
      </Section>

      <CtaBanner
        title="See what clean monthly books would show you"
        description="Our Park City team reviews your current books, tells you what is reliable and what is not, and explains the first steps in plain English. There is no cost and no obligation."
      />
      <JsonLd data={serviceSchema(service)} />
    </>
  );
}
