import type { Metadata } from "next";
import Link from "next/link";
import { FeatureGrid, type Feature } from "@/components/FeatureGrid";
import { ItemList } from "@/components/ItemList";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { RelatedServices } from "@/components/RelatedServices";
import { Section } from "@/components/Section";
import { CtaBanner } from "@/components/visuals/CtaBanner";
import { FaqSection } from "@/components/visuals/FaqSection";
import { HighEarnerRiskCard } from "@/components/visuals/HighEarnerRiskCard";
import { serviceSchema, type Faq } from "@/lib/schema";
import {
  absoluteUrl,
  formatPrice,
  getPricingTier,
  getService,
  siteConfig,
  UTAH_INCOME_TAX,
} from "@/lib/site-config";

const service = getService("individual-high-earner-tax");
const startingPrice = formatPrice(getPricingTier("individual-tax"));
const TITLE = "Park City Multi-State & High-Earner Tax";
const DESCRIPTION =
  "Tax planning and returns for Park City and Salt Lake Valley founders, executives, and investors: multi-state income, RSUs, K-1s, and short-term rentals.";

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
    title: "Multi-state returns",
    body: "Remote roles, a mid-year move to Utah, or property elsewhere can mean filing in several states. We work out where you owe a return, split the income correctly, and claim the Utah credit for tax paid to other states where it applies.",
  },
  {
    title: "RSUs and equity compensation",
    body: "Vested RSUs are taxed as wages, options follow their own rules, and withholding is often too low for either. We project the tax before a vest, exercise, or sale, including possible alternative minimum tax on incentive stock options.",
  },
  {
    title: "K-1s from multiple entities",
    body: "We track each partnership and S-Corp you own, follow your basis and any suspended losses, and plan an extension when a late K-1 makes one necessary.",
  },
  {
    title: "Real estate and short-term rentals",
    body: "Average guest stay, personal use days, and how involved you are can change how a Park City rental is taxed. We review each property on its own facts and keep its depreciation schedule current.",
  },
  {
    title: "Founders and business sales",
    body: "A sale, a funding round, or a large distribution can reshape a tax year. We model the federal and state effect before you sign, alongside your attorney and financial advisor.",
  },
  {
    title: "Households with several income streams",
    body: "Salary, bonuses, investments, rentals, and business income each come with different withholding. We bring them into one projection so you can see the full picture.",
  },
];

const PAYMENT_PLAN: readonly string[] = [
  "Project income from every source, then update it when something changes",
  "Set federal quarterly payments using the safe harbor that fits your year",
  "Plan Utah withholding and prepayments so the balance is funded by April",
  "Adjust after a vest, a sale, or a late K-1, before the next due date",
];

const FAQS: readonly Faq[] = [
  {
    question: "Do we need to file tax returns in more than one state?",
    answer:
      "Possibly. You may need a nonresident or part-year return if you worked in another state, moved during the year, own rental property elsewhere, or receive a K-1 from a business operating in other states. Utah residents generally report all income to Utah and may claim a credit for income tax paid to another state. We review each source and tell you which returns apply.",
  },
  {
    question: "Why is tax still due when RSUs already had withholding?",
    answer:
      "Employers commonly withhold federal tax on RSUs and bonuses at a flat supplemental rate of 22 percent, up to $1 million of that pay in a year. If your top federal rate is higher, the gap comes due later. We estimate the shortfall when shares vest, so you can adjust withholding or make a payment in time.",
  },
  {
    question: `How do Utah's ${UTAH_INCOME_TAX.rate} tax and quarterly payments work for high earners?`,
    answer: `Utah taxes individual income at a flat ${UTAH_INCOME_TAX.rate} for ${UTAH_INCOME_TAX.year}. Utah does not require individuals to pay in quarterly installments, but the full balance is due by the April deadline even if you extend the return. Federal rules are different and generally do expect quarterly payments. We plan both together, so neither balance catches you off guard.`,
  },
  {
    question: "How are short-term rentals and second homes reported?",
    answer:
      "It depends on how the property is used. A rental with an average guest stay of seven days or less can fall outside the usual rental rules, so your own involvement affects whether losses are usable now. Personal use can also limit deductions. Lodging and sales taxes are separate from income tax. We review bookings, use, and records for each property before we report it.",
  },
];

export default function HighEarnerTaxPage() {
  return (
    <>
      <PageHero
        trail={[
          { name: "Services", path: "/services" },
          { name: service.name, path: service.href },
        ]}
        eyebrow={service.name}
        title="Multi-state and high-earner tax planning in Park City and the Salt Lake Valley"
        intro="When income comes from equity, several entities, rentals, or more than one state, the return is the easy part. We plan the year first, then file returns that match the plan."
        answerQuestion="Who needs a high-earner tax specialist?"
        answer={`You likely do if you file in several states, receive RSUs or multiple K-1s, or own rental property. Our Park City team prepares federal, Utah, and other state returns, plans for Utah's flat ${UTAH_INCOME_TAX.rate} rate, and sets estimated payments before they are due. Fees start at ${startingPrice}.`}
        cta={{ label: "Get Your Free Tax Review", href: siteConfig.cta.href }}
        secondaryCta={{ label: "See transparent monthly accounting pricing", href: "/pricing" }}
      />

      <Section
        id="situations"
        heading="Complex income we plan for and report"
        intro="For founders, executives, investors, and second-home owners whose tax picture no longer fits one form."
      >
        <FeatureGrid items={SITUATIONS} />
      </Section>

      <Section
        id="risk-checklist"
        tone="stone"
        heading="Where high earners get surprised"
        intro="A large April balance often traces back to something that happened months earlier. This checklist shows what we look for first."
        aside={<HighEarnerRiskCard />}
      >
        <h3 className="text-xl">How we keep estimated payments on track</h3>
        <div className="mt-5">
          <ItemList items={PAYMENT_PLAN} />
        </div>
        <p className="mt-6 leading-relaxed text-muted">
          {`For ${UTAH_INCOME_TAX.year}, Utah taxes individual income at a flat ${UTAH_INCOME_TAX.rate}. If you own an S-Corp or partnership, the `}
          <Link
            href="/services/tax-planning-preparation#utah-tax"
            className="font-semibold text-accent underline underline-offset-4 hover:text-accent-strong"
          >
            Utah pass-through entity election
          </Link>
          {" may also reduce your federal tax, and it has to be made before the entity's year ends."}
        </p>
        <p className="mt-4 leading-relaxed text-muted">
          {"Paid in RSUs or stock options? Our "}
          <Link
            href="/industries/tech-founders-saas"
            className="font-semibold text-accent underline underline-offset-4 hover:text-accent-strong"
          >
            tech founder and SaaS startup accounting
          </Link>
          {" page explains how each type of equity is taxed. Second-home owners can read about residency and rental rules on our "}
          <Link
            href="/locations/park-city"
            className="font-semibold text-accent underline underline-offset-4 hover:text-accent-strong"
          >
            Park City accountant and bookkeeping
          </Link>
          {" page."}
        </p>
      </Section>

      <Section
        id="faq"
        heading="Questions high earners in Park City ask us"
        intro="Straight answers on states, equity, Utah tax, and rentals."
      >
        <div className="max-w-3xl">
          <FaqSection faqs={FAQS} />
        </div>
      </Section>

      <RelatedServices
        currentSlug={service.slug}
        reasons={{
          "tax-planning-preparation":
            "If you own the business behind the K-1, we prepare both returns together so the numbers and the timing agree.",
          "business-accounting-advisory":
            "Before a sale, a new entity, or a major purchase, advisory work tests the options while you can still choose.",
          bookkeeping:
            "Separate, reconciled books for each rental or company make your personal return faster and easier to support.",
        }}
      />

      <CtaBanner
        title="See what your tax picture looks like before April"
        description="Our Park City team reviews your prior-year return and this year's income sources, then shows you where planning could help. There is no cost and no obligation."
      />
      <JsonLd data={serviceSchema(service)} />
    </>
  );
}
