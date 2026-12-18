import type { Metadata } from "next";
import { ItemList } from "@/components/ItemList";
import { PageHero } from "@/components/PageHero";
import { PricingCards } from "@/components/PricingCards";
import { Section } from "@/components/Section";
import {
  ComparisonCard,
  type ComparisonRow,
} from "@/components/visuals/ComparisonCard";
import { CtaBanner } from "@/components/visuals/CtaBanner";
import { FaqSection } from "@/components/visuals/FaqSection";
import type { Faq } from "@/lib/schema";
import {
  absoluteUrl,
  formatPrice,
  getPricingTier,
  siteConfig,
  type PricingGroup,
} from "@/lib/site-config";

const PATH = "/pricing";
const TITLE = "Flat-Fee Accounting Pricing in Park City";
const DESCRIPTION =
  "Flat-fee pricing for monthly bookkeeping, QuickBooks and Xero cleanup, and tax planning in Park City, UT. Clear scope and no hourly bills for quick questions.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: absoluteUrl(PATH) },
  openGraph: {
    type: "website",
    url: absoluteUrl(PATH),
    siteName: siteConfig.name,
    title: `${TITLE} | ${siteConfig.name}`,
    description: DESCRIPTION,
  },
};

function getGroup(id: string): PricingGroup {
  const group = siteConfig.pricingTiers.find((item) => item.id === id);
  if (!group) throw new Error(`Unknown pricing group: ${id}`);
  return group;
}

const bookkeeping = getGroup("bookkeeping");
const cleanup = getGroup("cleanup");
const taxAdvisory = getGroup("tax-advisory");

// Prices quoted in copy come from site-config, so they always match the cards.
const price = (id: string) => formatPrice(getPricingTier(id));

const QUOTE_FACTORS: readonly string[] = [
  "How many months are behind",
  "How many bank, card, and loan accounts need reconciling",
  "How many transactions run through them",
  "Whether payroll, sales tax, or lodging tax also needs correcting",
];

const SAME_FIRM_ROWS: readonly ComparisonRow[] = [
  {
    topic: "Year-end handoff",
    reactive:
      "Your bookkeeper exports a file in January, and your tax preparer finds the problems in March.",
    proactive:
      "The team that closes your books each month prepares the return, so there is no handoff to go wrong.",
  },
  {
    topic: "Cleanup fees",
    reactive:
      "You can pay once for the books, then again when the preparer has to fix them before filing.",
    proactive:
      "Books are kept tax-ready all year, so you do not pay twice for the same correction.",
  },
  {
    topic: "Tax planning",
    reactive:
      "Your preparer sees the numbers after December 31, when most choices are already closed.",
    proactive:
      "We project tax from current books, in time for decisions such as the Utah TC-75 election.",
  },
  {
    topic: "Accountability",
    reactive:
      "When numbers disagree, each vendor points to the other and you carry the messages.",
    proactive:
      "One Park City team owns the ledger and the return, and answers for both.",
  },
];

const FAQS: readonly Faq[] = [
  {
    question: "How does flat monthly pricing work?",
    answer: `We review your books, agree on a scope, and put one monthly fee in writing before we start. Monthly bookkeeping starts at ${price("bookkeeping-essentials")}. The fee reflects your transaction volume, the number of accounts and entities, and the reporting you need. Quick questions by phone or email are part of the service, not a separate hourly invoice.`,
  },
  {
    question: "What happens to the fee if our transaction volume grows?",
    answer:
      "Your fee does not change because of one busy month, which matters in a seasonal town like Park City. If volume stays above the agreed scope, we talk with you, show you the numbers, and propose a new flat fee. Nothing changes until you approve it.",
  },
  {
    question: "How is cleanup priced before monthly service starts?",
    answer: `Cleanup is a separate one-time project starting at ${price("cleanup-project").replace(" one-time", "")}. After the Free Tax and Books Review, we quote a fixed fee based on how many months and accounts are behind. Once the books are current, you move to a flat monthly fee, so old problems never inflate your ongoing price.`,
  },
  {
    question: "Can we bundle bookkeeping and tax with one firm?",
    answer: `Yes, and most owners are better served that way. Business Tax + Planning starts at ${price("business-tax-planning")}, or one annual flat fee, and works alongside any bookkeeping plan. Because the same team closes the books and prepares the return, you avoid year-end surprises and duplicate cleanup fees. We quote both together so you see one clear total.`,
  },
  {
    question: "Are we locked into a long-term contract?",
    answer:
      "No. We do not use long-term lock-ins. Your engagement agreement spells out the scope, the fee, and how either side can end the service. Your QuickBooks or Xero file stays yours, so your records go with you if you ever leave.",
  },
];

export default function PricingPage() {
  return (
    <>
      <PageHero
        trail={[{ name: "Pricing", path: PATH }]}
        eyebrow="Pricing"
        title="Flat-fee accounting pricing for Park City businesses and high earners"
        intro="You should know what your accountant costs before the work starts. Here is where our fees begin, what each one covers, and what can move it up or down."
        answerQuestion="How does flat-fee accounting pricing work in Park City, UT?"
        answer={`You pay one agreed price for a defined scope of work instead of paying by the hour. Our monthly bookkeeping starts at ${price("bookkeeping-essentials")}, business tax and planning at ${price("business-tax-planning")}, and complex individual tax at ${price("individual-tax")}. We confirm your exact fee in writing after a free review, and quick questions never trigger a surprise hourly invoice.`}
        secondaryCta={{ label: "Compare our services", href: "/services" }}
      />

      <Section
        id={bookkeeping.id}
        heading={bookkeeping.name}
        intro={bookkeeping.summary}
      >
        <PricingCards tiers={bookkeeping.tiers} />
      </Section>

      <Section
        id={cleanup.id}
        tone="stone"
        heading={cleanup.name}
        intro={cleanup.summary}
        aside={<PricingCards tiers={cleanup.tiers} />}
      >
        <p className="mb-4 font-semibold text-ink">What sets your quote:</p>
        <ItemList items={QUOTE_FACTORS} variant="dot" />
      </Section>

      <Section
        id={taxAdvisory.id}
        heading={taxAdvisory.name}
        intro={taxAdvisory.summary}
      >
        <PricingCards tiers={taxAdvisory.tiers} />
        <p className="mt-8 max-w-3xl text-muted">
          All prices shown are starting points. Your exact fee depends on scope
          and is confirmed in a written agreement before any work begins.
        </p>
      </Section>

      <Section
        id="same-firm"
        tone="stone"
        heading="Why Your Bookkeeper and Tax Preparer Should Be the Same Firm"
        intro="Two vendors often look cheaper on paper. The cost shows up at year end, when the books and the return do not agree."
      >
        <ComparisonCard
          reactiveTitle="Split Vendors"
          proactiveTitle="One Integrated Park City Team"
          rows={SAME_FIRM_ROWS}
        />
      </Section>

      <Section
        id="faq"
        heading="Pricing questions we hear from Park City owners"
        intro="Plain answers about fees, growth, cleanup, and commitment."
      >
        <div className="max-w-3xl">
          <FaqSection faqs={FAQS} />
        </div>
      </Section>

      <CtaBanner
        title="Get your exact flat fee after a free review"
        description="Our Park City team looks at your prior-year return and current books, then gives you a clear scope and price in writing. There is no cost and no obligation."
      />
    </>
  );
}
