import type { Metadata } from "next";
import Link from "next/link";
import { FeatureGrid, type Feature } from "@/components/FeatureGrid";
import { ItemList } from "@/components/ItemList";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { PricingCards } from "@/components/PricingCards";
import { RelatedServices } from "@/components/RelatedServices";
import { Section } from "@/components/Section";
import { BooksRescueCard } from "@/components/visuals/BooksRescueCard";
import { CtaBanner } from "@/components/visuals/CtaBanner";
import { FaqSection } from "@/components/visuals/FaqSection";
import { serviceSchema, type Faq } from "@/lib/schema";
import {
  absoluteUrl,
  formatPrice,
  getPricingTier,
  getService,
  siteConfig,
} from "@/lib/site-config";

const service = getService("bookkeeping-cleanup");
const tier = getPricingTier("cleanup-project");
const startingPrice = formatPrice(tier).replace(" one-time", "");
const TITLE = "Bookkeeping Cleanup in Park City, Utah";
const DESCRIPTION =
  "Months behind on QuickBooks or Xero? Our Park City team catches up your books for a fixed fee quoted upfront, so you are ready for taxes, a loan, or a fresh start.";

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

const SITUATIONS: readonly Feature[] = [
  {
    title: "You are 3 to 18 months behind",
    body: "The bank feed kept running, but no one reviewed it. Uncategorized transactions pile up, reports stop making sense, and catching up alone feels impossible. We work month by month until every account agrees with its statement.",
  },
  {
    title: "A tax deadline is close",
    body: "A return is only as good as the books behind it. We put the year being filed first and coordinate with the return. If more time is needed, an extension moves the filing date but not the payment date, so we also help you estimate what to pay.",
  },
  {
    title: "A lender wants financials",
    body: "Banks often ask for a current Profit & Loss, a Balance Sheet, and prior-year statements that match your returns. We prepare reconciled statements and help you answer follow-up questions about the numbers.",
  },
  {
    title: "Your bookkeeper went quiet",
    body: "Reports stopped arriving, questions go unanswered, or the file changed hands without notes. We take over the QuickBooks or Xero file as it is, find what was left unfinished, and document what we correct.",
  },
];

const CLEANUP_WORK: readonly Feature[] = [
  {
    title: "Full account reconciliation",
    body: "Bank, credit card, and loan accounts are matched to statements for every month in scope, starting from the last balance we can prove.",
  },
  {
    title: "Error correction",
    body: "We remove duplicates, fix miscoded items, clear old undeposited funds, and separate personal spending from business spending.",
  },
  {
    title: "Tax-ready statements",
    body: "You receive a Profit & Loss and Balance Sheet for each year we clean up, organized the way your return needs them.",
  },
];

const PREPARE: readonly string[] = [
  "Access for our team to your QuickBooks or Xero file",
  "Bank, credit card, and loan statements for the months behind",
  "Your last filed business tax return",
  "Payroll reports, if you have employees",
];

const FAQS: readonly Faq[] = [
  {
    question: "How fast can a bookkeeping cleanup be finished?",
    answer:
      "It depends on how many months, accounts, and transactions are involved, and on how quickly statements reach us. A few months on a handful of accounts moves much faster than 18 months across several entities. We give you a timeline with your quote, and if a tax or loan deadline is driving the project, we work on those periods first.",
  },
  {
    question: "How many months or years back can you catch up?",
    answer:
      "Our cleanup projects are built for businesses 3 to 18 months behind. We can also go back several years when unfiled returns or a loan require it, as long as bank and card statements are available. We start with the oldest period that affects your taxes and tell you if an earlier year is not worth reopening.",
  },
  {
    question: "Do you clean up both QuickBooks and Xero?",
    answer:
      "Yes. We work directly in your existing QuickBooks or Xero file whenever it can be repaired. If the file is too damaged to fix sensibly, we explain why and quote a fresh start with correct opening balances. You keep ownership of the file either way.",
  },
  {
    question: "Is the cleanup fee fixed before work starts?",
    answer: `Yes. Cleanup projects start at ${startingPrice} as a one-time fee. After the Free Tax and Books Review, we quote a fixed project fee for a written scope, and work begins only when you approve it. If we uncover something outside that scope, we stop and agree on it with you first.`,
  },
];

export default function BookkeepingCleanupPage() {
  return (
    <>
      <PageHero
        trail={[
          { name: "Services", path: "/services" },
          { name: service.name, path: service.href },
        ]}
        eyebrow={service.name}
        title="Bookkeeping cleanup for Park City businesses that have fallen behind"
        intro="Falling behind on the books is common, and it is fixable. We find out exactly where things stand, quote one fixed fee, and bring your QuickBooks or Xero file back to numbers you can use."
        answerQuestion="What is a bookkeeping cleanup?"
        answer={`A bookkeeping cleanup is a one-time project that reconciles past months, corrects errors, and produces tax-ready financial statements. Our Park City team works in QuickBooks and Xero, usually for businesses 3 to 18 months behind. Projects start at ${startingPrice}, with a fixed fee quoted upfront after a free review.`}
        cta={{ label: "Get Your Free Books Review", href: siteConfig.cta.href }}
        secondaryCta={{ label: "See pricing", href: "/pricing" }}
      />

      <Section
        id="situations"
        heading="When owners call us for a cleanup"
        intro="These are four common reasons to catch up now. If one sounds familiar, waiting usually makes it harder."
      >
        <FeatureGrid items={SITUATIONS} columns={2} />
      </Section>

      <Section
        id="process"
        tone="stone"
        heading="How we rescue your books in three phases"
        intro="You know the scope and the price before we change a single transaction."
        aside={<BooksRescueCard />}
      >
        <p className="mb-4 font-semibold text-ink">What helps us start quickly:</p>
        <ItemList items={PREPARE} />
        <p className="mt-6 text-muted">
          Missing something? We can start with what you have and help you request
          the rest.
        </p>
      </Section>

      <Section
        id="included"
        heading="What the cleanup covers"
        intro="The result is a file your tax preparer, your lender, and you can all rely on."
      >
        <FeatureGrid items={CLEANUP_WORK} />
      </Section>

      <Section
        id="cleanup-pricing"
        tone="stone"
        heading="One fixed fee, quoted before we start"
        intro="You approve the scope and the price in writing. There is no hourly meter running while we work through old months."
        aside={<PricingCards tiers={[tier]} />}
      >
        <p className="leading-relaxed text-muted">
          When the same team then handles your monthly books and your tax
          return, the cleanup only has to happen once. That is how you avoid
          paying a bookkeeper to keep the file and a tax preparer to fix it.
        </p>
        <p className="mt-4">
          <Link
            href="/pricing"
            className="inline-flex min-h-11 items-center font-semibold text-accent underline underline-offset-4 hover:text-accent-strong"
          >
            Compare monthly bookkeeping and tax pricing
          </Link>
        </p>
      </Section>

      <Section
        id="faq"
        heading="Cleanup questions we hear from Park City owners"
        intro="Timing, scope, software, and cost, answered plainly."
      >
        <div className="max-w-3xl">
          <FaqSection faqs={FAQS} />
        </div>
      </Section>

      <RelatedServices
        currentSlug={service.slug}
        reasons={{
          bookkeeping:
            "Once the file is current, a monthly close keeps it that way, so you never need another cleanup.",
          "tax-planning-preparation":
            "Clean books let us file an accurate return and plan for the current year instead of untangling the last one.",
          "payroll-compliance":
            "If missed payroll entries or filings caused part of the mess, we can correct the process going forward.",
        }}
      />

      <CtaBanner
        title="Find out how far behind your books really are"
        description="Our Park City team reviews your file, tells you what needs fixing, and quotes a fixed fee for the cleanup. The review is free and carries no obligation."
      />
      <JsonLd data={serviceSchema(service)} />
    </>
  );
}
