import type { Metadata } from "next";
import { FeatureGrid, type Feature } from "@/components/FeatureGrid";
import { ItemList } from "@/components/ItemList";
import { LeadForm } from "@/components/LeadForm";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { CtaBanner } from "@/components/visuals/CtaBanner";
import { DiagnosticPreviewCard } from "@/components/visuals/DiagnosticPreviewCard";
import { FaqSection } from "@/components/visuals/FaqSection";
import type { Faq } from "@/lib/schema";
import { absoluteUrl, filled, siteConfig } from "@/lib/site-config";

const PATH = siteConfig.cta.href;
const TITLE = "Free Tax & Books Review in Park City";
const DESCRIPTION =
  "Our Park City team reviews last year's tax return, your QuickBooks or Xero file, and your entity structure, then gives you a written summary to keep. Free.";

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

// Until bookingUrl is filled in, the booking buttons lead to the form instead.
const bookingUrl = filled(siteConfig.bookingUrl);
const BOOKING = bookingUrl
  ? { label: "Book Your Review Online", href: bookingUrl }
  : { label: "Request Your Free Review", href: "#request" };

const WHAT_WE_REVIEW: readonly Feature[] = [
  {
    title: "Last year's tax return",
    body: "We read your most recent federal and Utah returns and compare them with your books. We look for numbers that do not match, elections that need attention, and items likely to cause trouble again this year.",
  },
  {
    title: "QuickBooks or Xero ledger health",
    body: "We check whether your accounts are reconciled, whether transactions are in the right categories, and whether your reports are reliable enough to make decisions from.",
  },
  {
    title: "Entity structure",
    body: "We look at how your business is set up and taxed today, such as an LLC, S-Corp, or partnership, and tell you if a different setup is worth a closer look.",
  },
  {
    title: "Obvious missed deductions",
    body: "We scan for common deductions that owners overlook, such as home office, vehicle, retirement, and equipment costs, and flag the ones that deserve follow-up.",
  },
];

const WALK_AWAY: readonly string[] = [
  "A concise written summary of what we found, in plain English",
  "A short list of what is on track, what needs attention, and what to do first",
  "Any missed deductions or structure questions worth pursuing",
  "The summary is yours to keep, whether you hire us or not",
];

const NO_PRESSURE: readonly string[] = [
  "No cost, and no payment details requested",
  "No obligation to hire us afterward",
  "No pressure to decide on the spot",
  "You can take the summary to your current accountant",
];

const FAQS: readonly Faq[] = [
  {
    question: "What documents should you have handy for the review?",
    answer:
      "Have last year's federal and Utah tax returns, for the business and for you personally if both apply. It also helps to have access to your QuickBooks or Xero file, your most recent profit and loss statement and balance sheet, and a record of any estimated tax payments made this year. If something is missing, we can start with what you have.",
  },
  {
    question: "Is the information you share kept confidential?",
    answer:
      "Yes. We treat your tax return, books, and conversations as confidential. We use them to complete your review and discuss the results with you. We do not sell your information, and we do not share your return or financial records with anyone outside the review unless you ask us to or the law requires it.",
  },
  {
    question: "How do you share a tax return and books privately?",
    answer:
      "Please do not attach or paste tax documents, Social Security numbers, or bank details into the website form or a regular email. Use the form only to introduce yourself. Once we connect, we will agree on a secure way to share documents. For QuickBooks or Xero, you can invite us as a user and remove our access at any time, so you never need to share your password.",
  },
  {
    question: "What happens to your information if you do not hire us?",
    answer:
      "You keep your summary, and nothing else is required of you. You can ask us to delete the documents you shared for the review, and we will do so except where the law requires us to keep a record. You can also remove our access to your QuickBooks or Xero file yourself.",
  },
];

export default function FreeReviewPage() {
  return (
    <>
      <PageHero
        trail={[{ name: siteConfig.cta.label, path: PATH }]}
        eyebrow="Prior-Year Tax Return & Books Diagnostic"
        title="Free Tax & Books Review for Park City business owners"
        intro="Find out what last year's return and your current books are really telling you. We do the checking, explain it in plain English, and leave you with a written summary."
        answerQuestion="What is the Free Tax & Books Review?"
        answer="It is a no-cost diagnostic from our Park City accounting team. We review last year's tax return, the health of your QuickBooks or Xero ledger, your entity structure, and obvious missed deductions. You receive a concise written summary that you keep whether you hire us or not."
        cta={BOOKING}
        secondaryCta={
          bookingUrl
            ? { label: "Send us a request instead", href: "#request" }
            : { label: "See what we review", href: "#what-we-review" }
        }
      />

      <Section
        id="what-we-review"
        heading="What we review"
        intro="Four areas that show whether your taxes and books are working for you."
      >
        <FeatureGrid items={WHAT_WE_REVIEW} columns={2} />
      </Section>

      <Section
        id="what-you-get"
        tone="stone"
        heading="What you walk away with"
        intro="A clear picture of where you stand, written for an owner and not for an accountant."
        aside={<DiagnosticPreviewCard />}
      >
        <ItemList items={WALK_AWAY} />
      </Section>

      <Section
        id="request"
        heading="Request your free review"
        intro="Tell us how to reach you and what is on your mind. Only your name and email are required."
      >
        <div className="grid items-start gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <LeadForm context="free-review" />
          </div>
          <aside
            aria-labelledby="no-pressure-heading"
            className="rounded-2xl border border-t-4 border-line border-t-accent bg-stone p-6"
          >
            <h3 id="no-pressure-heading" className="mb-4 text-lg">
              Zero pressure, zero obligation
            </h3>
            <ItemList items={NO_PRESSURE} />
            {bookingUrl && (
              <a href={bookingUrl} className="btn-primary mt-6 w-full">
                {BOOKING.label}
              </a>
            )}
          </aside>
        </div>
      </Section>

      <Section
        id="faq"
        tone="stone"
        heading="Privacy, confidentiality, and what to bring"
        intro="What owners ask us before they share a tax return."
      >
        <div className="max-w-3xl">
          <FaqSection faqs={FAQS} />
        </div>
      </Section>

      <CtaBanner
        title="Know where you stand before the next deadline"
        description="One review, one written summary, and no obligation. Our Park City team is ready when you are."
        label={BOOKING.label}
        href={BOOKING.href}
      />
    </>
  );
}
