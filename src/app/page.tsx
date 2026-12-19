import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import heroDesk from "@/assets/hero-desk.jpg";
import { ComparisonCard } from "@/components/visuals/ComparisonCard";
import { CtaBanner } from "@/components/visuals/CtaBanner";
import { DiagnosticPreviewCard } from "@/components/visuals/DiagnosticPreviewCard";
import { FaqSection } from "@/components/visuals/FaqSection";
import {
  ArrowRightIcon,
  BookIcon,
  CalendarIcon,
  PinIcon,
} from "@/components/visuals/icons";
import { ProcessDiagram } from "@/components/visuals/ProcessDiagram";
import type { Faq } from "@/lib/schema";
import { siteConfig } from "@/lib/site-config";

const TITLE = `Park City Accountants for Tax Planning & Bookkeeping | ${siteConfig.name}`;
const DESCRIPTION =
  "Year-round bookkeeping and proactive tax planning for Park City and Salt Lake Valley business owners and high earners. Start with a free tax and books review.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: siteConfig.url },
  openGraph: {
    type: "website",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: TITLE,
    description: DESCRIPTION,
  },
};

const TRUST_ITEMS = [
  {
    icon: PinIcon,
    text: "Kimball Junction office serving Park City, Heber City & Salt Lake Valley",
  },
  { icon: BookIcon, text: "QuickBooks & Xero support" },
  { icon: CalendarIcon, text: "Year-round proactive service" },
] as const;

const INDUSTRIES = [
  {
    name: "Construction & Contractors",
    description:
      "QuickBooks job costing, WIP schedules, progress billing, and subcontractor 1099s for builders and trades working across many projects.",
    link: "Construction accounting and contractor bookkeeping",
    href: "/industries/construction-contractors",
  },
  {
    name: "Real Estate & Short-Term Rentals",
    description:
      "Property-level books, platform payouts, transient room tax readiness, and cost segregation planning for rental owners and investors.",
    link: "Short-term rental and real estate investor accounting",
    href: "/industries/real-estate-short-term-rentals",
  },
  {
    name: "Tech Founders & SaaS",
    description:
      "RSU and stock option tax planning, SaaS deferred revenue, multi-state payroll, and 13-week runway models for founders and startups.",
    link: "Tech founder and SaaS startup accounting",
    href: "/industries/tech-founders-saas",
  },
  {
    name: "Hospitality & Local Service Businesses",
    description:
      "Clean monthly books, seasonal cash planning, payroll, and estimated tax planning for the lodges, restaurants, shops, and trades that keep the region running.",
    link: "Hospitality and local service accounting",
    href: "/industries#hospitality",
  },
] as const;

const { address } = siteConfig;

const FAQS: readonly Faq[] = [
  {
    question: "Can a business switch accountants in the middle of the year?",
    answer:
      "Yes. You do not need to wait for January. We review your prior-year return and your current books, catch up anything that has fallen behind, and take over from where you are today. Switching mid-year is often the best time, because there are still months left to plan your taxes and change the outcome.",
  },
  {
    question: "What is included in the Free Tax and Books Review?",
    answer:
      "We inspect four areas: your prior-year return, your entity structure including S-Corp efficiency, the reconciliation health of your QuickBooks or Xero file, and whether your estimated tax payments match your actual profit. You receive a plain-English summary of what we found and what we recommend. The review is free and carries no obligation.",
  },
  {
    question: "Do you support both QuickBooks and Xero?",
    answer:
      "Yes. We work in whichever platform you already use, and we can help you set up or move to the one that fits your business. Either way, we reconcile your accounts monthly so your reports stay current and your tax return is built from clean books.",
  },
  {
    question: "Can an S-Corp really save a business owner money on taxes?",
    answer:
      "For many profitable owner-operated businesses it can, because part of your earnings may be taxed as distributions instead of payroll. It is not right for everyone: you must pay yourself a reasonable salary, and payroll and filing add cost. We model your numbers during the review so you can see whether an S-Corp election is worth it before you decide.",
  },
  {
    question: "Do you work with Park City and Salt Lake Valley businesses?",
    answer: `Yes. Our office is at ${address.streetAddress} in Kimball Junction, ${address.city}, right off I-80 and SR-224, so we are a short drive from Park City, the Snyderville Basin, Deer Valley, Heber City, and the Greater Salt Lake Valley. We understand the seasonal income, short-term rental activity, and project-based work common across Summit County and the Wasatch Back, and we handle both federal and Utah filings.`,
  },
];

export default function HomePage() {
  return (
    <>
      <section
        data-surface="dark"
        className="relative overflow-hidden bg-accent-strong text-on-dark"
      >
        {/* Decorative. The file is pre-darkened, and with the overlay that keeps
            hero text above 4.5:1. Recheck contrast if either one changes. */}
        <Image
          src={heroDesk}
          alt=""
          fill
          sizes="100vw"
          preload
          placeholder="blur"
          decoding="sync"
          className="object-cover max-md:object-left"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-linear-to-r from-accent-strong/50 via-accent-strong/45 to-accent-strong/10 max-lg:bg-accent-strong/45 max-lg:bg-none"
        />
        <div className="container-page relative grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-2 lg:gap-16 lg:py-24">
          <div>
            <p className="text-sm font-semibold tracking-wide uppercase">
              {siteConfig.tagline}
            </p>
            <h1 className="mt-4 text-4xl sm:text-5xl">
              Year-round accounting and tax planning for Park City and Salt Lake
              Valley business owners
            </h1>
            <p className="mt-6 max-w-xl text-lg">
              We keep your books current and plan your taxes during the year, so
              you stop guessing what you owe. Our Utah CPAs and bookkeepers work
              with business owners and high-earning individuals who want clear numbers and a
              plan, not a surprise in April.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
              <Link
                href={siteConfig.cta.href}
                className="inline-flex min-h-11 items-center justify-center rounded-md bg-on-dark-accent px-5 py-2.5 text-center font-semibold text-ink transition-colors hover:bg-on-dark"
              >
                Book Your Free Tax &amp; Books Review
              </Link>
              <Link
                href="/services"
                className="inline-flex min-h-11 items-center gap-2 font-semibold underline decoration-2 underline-offset-4 hover:text-on-dark-accent"
              >
                Explore Park City accounting services
                <ArrowRightIcon />
              </Link>
            </div>
          </div>
          <DiagnosticPreviewCard />
        </div>
      </section>

      <section
        aria-label="Where and how we work"
        className="border-t border-white/15 bg-accent-strong"
      >
        <div data-surface="dark" className="container-page py-6">
          <ul className="grid gap-4 text-on-dark lg:grid-cols-3 lg:gap-8">
            {TRUST_ITEMS.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-3 font-medium">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-on-dark/10 text-on-dark-accent">
                  <Icon className="size-5" />
                </span>
                {text}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="services-heading" className="bg-paper">
        <div className="container-page py-16 sm:py-20">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <h2 id="services-heading" className="text-3xl sm:text-4xl">
                One team for your books, taxes, and growth
              </h2>
              <p className="mt-4 text-lg text-muted">
                Start with year-round support, or with the problem in front of
                you: books that have fallen behind, or a personal return that
                has outgrown one state.
              </p>
            </div>
            <Link
              href="/pricing"
              className="inline-flex min-h-11 shrink-0 items-center gap-2 font-semibold text-accent underline decoration-2 underline-offset-4 hover:text-accent-strong"
            >
              See flat-fee pricing
              <ArrowRightIcon />
            </Link>
          </div>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {siteConfig.services.map((service) => (
              <li
                key={service.slug}
                className="group relative flex flex-col rounded-2xl border border-line bg-paper p-6 transition-shadow focus-within:shadow-lg hover:shadow-lg"
              >
                <h3 className="text-xl">
                  <Link
                    href={service.href}
                    className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-offset-8"
                  >
                    {service.name}
                  </Link>
                </h3>
                <p className="mt-3 text-muted">{service.summary}</p>
                <ul className="mt-5 flex-1 space-y-2 text-sm text-ink">
                  {service.deliverables.slice(0, 3).map((item) => (
                    <li key={item} className="flex gap-2">
                      <span
                        aria-hidden="true"
                        className="mt-2 size-1.5 shrink-0 rounded-full bg-accent"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
                <span
                  aria-hidden="true"
                  className="mt-6 inline-flex items-center gap-2 font-semibold text-accent group-hover:text-accent-strong"
                >
                  {service.cue}
                  <ArrowRightIcon />
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="industries-heading" className="bg-stone">
        <div className="container-page py-16 sm:py-20">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <h2 id="industries-heading" className="text-3xl sm:text-4xl">
                Who we serve across Park City and the Salt Lake Valley
              </h2>
              <p className="mt-4 text-lg text-muted">
                We focus on the kinds of businesses and households that make
                this region work, from the Snyderville Basin and Deer Valley to
                Heber City, starting at our{" "}
                <Link
                  href="/locations/park-city"
                  className="font-semibold text-accent underline underline-offset-4 hover:text-accent-strong"
                >
                  Park City accounting office in Kimball Junction
                </Link>{" "}
                to clients in{" "}
                <Link
                  href="/locations/salt-lake-city"
                  className="font-semibold text-accent underline underline-offset-4 hover:text-accent-strong"
                >
                  Salt Lake City and the Salt Lake Valley
                </Link>{" "}
                and{" "}
                <Link
                  href="/locations/heber-city-wasatch-back"
                  className="font-semibold text-accent underline underline-offset-4 hover:text-accent-strong"
                >
                  Heber City and the Wasatch Back
                </Link>
                .
              </p>
            </div>
            <Link
              href="/industries"
              className="inline-flex min-h-11 shrink-0 items-center gap-2 font-semibold text-accent underline decoration-2 underline-offset-4 hover:text-accent-strong"
            >
              Park City industry accounting specialties
              <ArrowRightIcon />
            </Link>
          </div>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {INDUSTRIES.map((industry) => (
              <li
                key={industry.name}
                className="group relative flex flex-col rounded-2xl border border-line bg-paper p-6 transition-shadow focus-within:shadow-lg hover:shadow-lg"
              >
                <h3 className="text-lg">{industry.name}</h3>
                <p className="mt-3 flex-1 text-muted">{industry.description}</p>
                <Link
                  href={industry.href}
                  className="mt-5 inline-flex items-center gap-2 font-semibold text-accent after:absolute after:inset-0 after:content-[''] group-hover:text-accent-strong focus-visible:outline-offset-8"
                >
                  {industry.link}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="switch-heading" className="bg-paper">
        <div className="container-page py-16 sm:py-20">
          <div className="max-w-2xl">
            <h2 id="switch-heading" className="text-3xl sm:text-4xl">
              Why business owners switch to year-round accounting
            </h2>
            <p className="mt-4 text-lg text-muted">
              Filing once a year tells you what already happened. Working with
              us all year lets you change what happens next.
            </p>
          </div>
          <div className="mt-10">
            <ComparisonCard />
          </div>
        </div>
      </section>

      <section aria-labelledby="process-heading" className="bg-stone">
        <div className="container-page py-16 sm:py-20">
          <div className="mx-auto max-w-2xl text-center">
            <h2 id="process-heading" className="text-3xl sm:text-4xl">
              How switching works without the headache
            </h2>
            <p className="mt-4 text-lg text-muted">
              Three clear steps, in plain English, with no surprises about scope
              or cost.
            </p>
          </div>
          <div className="mt-12">
            <ProcessDiagram />
          </div>
        </div>
      </section>

      <section aria-labelledby="faq-heading" className="bg-paper">
        <div className="container-page py-16 sm:py-20">
          <div className="mx-auto max-w-3xl">
            <h2 id="faq-heading" className="text-3xl sm:text-4xl">
              Questions Park City business owners ask us
            </h2>
            <p className="mt-4 mb-10 text-lg text-muted">
              Straight answers to the questions we hear most before someone
              switches accountants.
            </p>
            <FaqSection faqs={FAQS} />
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
