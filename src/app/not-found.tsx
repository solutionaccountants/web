import type { Metadata } from "next";
import Link from "next/link";
import { LinkCards, type LinkCard } from "@/components/LinkCards";
import { Section } from "@/components/Section";
import { siteConfig } from "@/lib/site-config";

// Next.js adds the noindex tag to 404 responses, so only the title is set here.
export const metadata: Metadata = {
  title: "Page Not Found",
};

const DESTINATIONS: readonly LinkCard[] = [
  {
    href: "/",
    label: "Park City Bookkeeping, Tax & Advisory Home",
    summary:
      "Start at our home page for an overview of the firm, who we serve, and how we work.",
    cue: "Go to the home page",
  },
  {
    href: "/services",
    label: "Accounting Services in Park City, Utah",
    summary:
      "Monthly bookkeeping, QuickBooks cleanup, tax planning, payroll, and fractional CFO support.",
    cue: "Browse accounting services",
  },
  {
    href: "/pricing",
    label: "Bookkeeping & Tax Pricing Packages",
    summary:
      "Starting rates for bookkeeping, cleanup projects, tax filing, and advisory.",
    cue: "Compare starting rates",
  },
  {
    href: "/tools/utah-ptet-calculator",
    label: "2026 Utah PTET Calculator",
    summary:
      "Estimate your SALT cap, your Utah pass-through entity tax payment, and the federal tax it could save.",
    cue: "Estimate your PTET savings",
  },
];

export default function NotFound() {
  return (
    <>
      <section className="bg-stone">
        <div className="container-page py-14 sm:py-20">
          <p className="text-sm font-semibold tracking-wide text-accent uppercase">
            Error 404
          </p>
          <h1 className="mt-4 text-4xl sm:text-5xl">
            We could not find that page
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-muted">
            The address may be out of date, or the page may have moved when we
            rebuilt our site. The links below lead to current pages from our
            Park City team.
          </p>
          <div className="mt-8">
            <Link href={siteConfig.cta.href} className="btn-primary">
              Book Your Free Tax and Books Review
            </Link>
          </div>
        </div>
      </section>

      <Section id="popular-pages" heading="Find what you were looking for">
        <LinkCards items={DESTINATIONS} columns={2} />
      </Section>
    </>
  );
}
