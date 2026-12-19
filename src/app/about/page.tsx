import type { Metadata } from "next";
import Link from "next/link";
import { FeatureGrid, type Feature } from "@/components/FeatureGrid";
import { ItemList } from "@/components/ItemList";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { ServiceAreaCard } from "@/components/ServiceAreaCard";
import { CtaBanner } from "@/components/visuals/CtaBanner";
import { absoluteUrl, siteConfig } from "@/lib/site-config";

const TITLE = "About Our Park City CPA Firm";
const DESCRIPTION =
  "Meet the Park City CPAs and bookkeepers behind Solution Accountants: proactive communication, clean QuickBooks and Xero books, and year-round tax strategy.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: absoluteUrl("/about") },
  openGraph: {
    type: "website",
    url: absoluteUrl("/about"),
    siteName: siteConfig.name,
    title: `${TITLE} | ${siteConfig.name}`,
    description: DESCRIPTION,
  },
};

const PRINCIPLES: readonly Feature[] = [
  {
    title: "Proactive communication",
    body: "We reach out before deadlines, not after them. When we see something in your numbers that needs a decision, we tell you what it means, what your options are, and what we recommend.",
  },
  {
    title: "Clean, modern cloud accounting",
    body: "We work in QuickBooks and Xero, so you and our team see the same current numbers. Accounts are reconciled every month, and your file stays yours.",
  },
  {
    title: "Year-round tax strategy",
    body: "We plan during the year, while choices can still change the result. By the time a return is due, the important decisions have already been made, and our CPAs prepare and sign it with no once-a-year scramble.",
  },
];

const EXPECTATIONS: readonly string[] = [
  "One team that handles your books, taxes, payroll, and planning together",
  "Plain-English answers, without jargon or vague reassurance",
  "Scope agreed in writing before any work begins",
  "Honest advice, including when a strategy is not worth the cost",
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        trail={[{ name: "About", path: "/about" }]}
        eyebrow="About our firm"
        title="A Park City CPA and accounting team that works with you all year"
        intro="We built our firm around a simple idea: business owners deserve to know where they stand every month, not once a year."
        answerQuestion="Who is Solution Accountants?"
        answer="Solution Accountants LLC is a CPA firm based in Park City, Utah. Our licensed Utah CPAs and bookkeepers provide monthly bookkeeping, proactive tax planning and preparation, business advisory, and payroll for business owners and high-earning individuals in Park City, Summit County, Heber City, and the Salt Lake Valley."
        secondaryCta={{ label: "Contact our team", href: "/contact" }}
      />

      <Section
        id="our-approach"
        heading="Why we work the way we do"
        aside={
          <div className="rounded-2xl border border-line bg-stone p-6 sm:p-8">
            <h3 className="mb-5 text-xl">What you can expect from us</h3>
            <ItemList items={EXPECTATIONS} />
          </div>
        }
      >
        <div className="space-y-5 text-lg leading-relaxed text-muted">
          <p>
            Many owners hear from their accountant once a year, when the return
            is due and the year is already over. By then, the choices that could
            have lowered the bill are gone, and the books are being sorted out
            in a hurry.
          </p>
          <p>
            We take the opposite approach. We keep the books current, review
            them with you, and plan taxes from real numbers as the year unfolds.
            Bookkeeping, tax, payroll, and advisory all draw on the same
            records, so nothing gets lost between providers.
          </p>
          <p>
            Our work is shaped by the place we call home. Park City runs on ski
            season, summer visitors, rentals, construction, and owner-operated
            companies. We plan around that rhythm, for both federal and Utah
            requirements.
          </p>
        </div>
      </Section>

      <Section
        id="principles"
        tone="stone"
        heading="The principles we operate by"
        intro="Three commitments that guide every client relationship."
      >
        <FeatureGrid items={PRINCIPLES} />
      </Section>

      <Section
        id="service-area"
        heading="Where we work"
        intro="We are a local team that knows the region's seasons, industries, and tax requirements. Cloud accounting keeps us connected between conversations, wherever in the area you operate."
        aside={<ServiceAreaCard />}
      >
        <p className="text-lg text-ink">
          Visit our office in the Kimball Junction and Newpark area of Park
          City at {siteConfig.address.streetAddress}, {siteConfig.address.city},{" "}
          {siteConfig.address.state} {siteConfig.address.postalCode}.{" "}
          <a
            href={siteConfig.googleBusinessProfileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-accent underline underline-offset-4 hover:text-accent-strong"
          >
            Get directions on Google Maps
          </a>
        </p>
      </Section>

      <Section
        id="local-resources"
        tone="stone"
        heading="Local pages and a free Utah tax guide"
        intro="Learn how we work in your part of the region, and read the guide we wrote for Utah business owners."
      >
        <ul className="flex flex-wrap gap-x-8 gap-y-3 text-lg">
          {[...siteConfig.locations, ...siteConfig.resources].map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="inline-flex min-h-11 items-center font-semibold text-ink underline decoration-accent decoration-2 underline-offset-4 hover:text-accent"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <CtaBanner
        title="See how we work before you commit to anything"
        description="Our Free Tax and Books Review shows you what we look for and how we explain it. You keep the written summary whether you hire us or not."
      />
    </>
  );
}
