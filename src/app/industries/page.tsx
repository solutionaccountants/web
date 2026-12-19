import type { Metadata } from "next";
import Link from "next/link";
import { LinkCards } from "@/components/LinkCards";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { CtaBanner } from "@/components/visuals/CtaBanner";
import { ArrowRightIcon } from "@/components/visuals/icons";
import { absoluteUrl, getService, siteConfig } from "@/lib/site-config";

const TITLE = "Industry Accounting in Utah: Contractors, Rentals & SaaS";
const DESCRIPTION =
  "Utah accounting by industry: construction & contractors, short-term rentals & real estate, tech founders & SaaS, plus hospitality and local service owners.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: absoluteUrl("/industries") },
  openGraph: {
    type: "website",
    url: absoluteUrl("/industries"),
    siteName: siteConfig.name,
    title: TITLE,
    description: DESCRIPTION,
  },
};

interface Industry {
  id: string;
  name: string;
  navLabel: string;
  intro: string;
  /** A dedicated industry page that covers part of this group in depth. */
  related?: { label: string; href: string };
  points: readonly { title: string; body: string }[];
  /** Most relevant services, each with the reason it matters for this industry. */
  services: readonly { slug: string; reason: string }[];
}

const INDUSTRIES: readonly Industry[] = [
  {
    id: "hospitality",
    name: "Hospitality, Restaurants & Tourism",
    navLabel: "Hospitality & tourism",
    intro:
      "Park City's calendar drives income: a strong ski season, a busy summer, and quieter weeks in between. Owners of lodges, restaurants, shops, and tour operators need books that make those swings visible, and filings that match how lodging and meals are actually sold. Owners of individual rental properties have their own page on short-term rental accounting.",
    related: {
      label: "Short-term rental and real estate investor accounting",
      href: "/industries/real-estate-short-term-rentals",
    },
    points: [
      {
        title: "Seasonal cash flow",
        body: "We forecast cash around peak and shoulder seasons, so you know how much to set aside in busy months to cover payroll, mortgages, and bills when bookings slow.",
      },
      {
        title: "Location-level reporting",
        body: "Each restaurant, shop, or lodging property is tracked on its own, so you see which ones earn money after labor, rent, and upkeep. Owners with several locations get one combined view and a separate view of each.",
      },
      {
        title: "Transient room and sales tax awareness",
        body: "Lodging in Utah can involve sales tax and transient room taxes, and some booking platforms collect certain taxes while others do not. We reconcile payouts to bookings by property and platform, so you can see what was collected, what is owed, and what still needs filing.",
      },
      {
        title: "Seasonal staff payroll",
        body: "Hiring waves, tipped employees, and staff who leave at season end are handled with the right Utah and federal filings.",
      },
    ],
    services: [
      {
        slug: "bookkeeping",
        reason: "Location-level books with tips and sales tax reconciled",
      },
      {
        slug: "business-accounting-advisory",
        reason: "Cash flow forecasts that carry you through slow seasons",
      },
      {
        slug: "payroll-compliance",
        reason: "Seasonal and tipped-staff payroll done correctly",
      },
    ],
  },
  {
    id: "professional-services",
    name: "Professional & Local Service Businesses",
    navLabel: "Professional & local services",
    intro:
      "Consultants, practices, studios, trades, and shops are owner-operated businesses where profit depends on the owner's own work. The goal is clean books, steady payroll, and a structure that lets you keep more of what you earn.",
    points: [
      {
        title: "S-Corp optimization",
        body: "We check whether an S-Corp election fits, set a reasonable owner salary, and keep distributions, payroll, and estimated taxes in line, so the structure saves money and holds up if questioned.",
      },
      {
        title: "Clean monthly retainers and billing reconciliations",
        body: "Retainers, recurring invoices, and client deposits are matched to what actually reached the bank. Unapplied payments, unbilled work, and money held for clients are kept apart from revenue, so your income reports are accurate.",
      },
      {
        title: "Payroll that runs itself",
        body: "Staff and owner pay go out on schedule with Utah and federal filings handled, so payroll stays a non-event.",
      },
    ],
    services: [
      {
        slug: "tax-planning-preparation",
        reason: "S-Corp review and quarterly estimates",
      },
      {
        slug: "bookkeeping",
        reason: "Monthly billing and retainer reconciliations",
      },
      {
        slug: "payroll-compliance",
        reason: "Owner W-2 pay and staff payroll",
      },
    ],
  },
  {
    id: "high-earners",
    name: "High-Earning Individuals & Founders",
    navLabel: "Individuals & founders",
    intro:
      "When income comes from several places, such as a business, a partnership, equity compensation, or investments, the return is only as good as the planning behind it. We work with executives, founders, and professionals to organize the pieces and plan ahead. Founders and employees paid in stock have their own page on tech and SaaS accounting.",
    related: {
      label: "Tech founder and SaaS startup accounting",
      href: "/industries/tech-founders-saas",
    },
    points: [
      {
        title: "Multi-entity K-1s",
        body: "K-1s from several partnerships and S-Corps often arrive late and affect one another. We track each entity's income and basis, plan for extensions, and make sure your personal return reflects all of it.",
      },
      {
        title: "Equity and bonus tax planning",
        body: "Withholding on bonuses, stock awards, and options often falls short of the actual tax on that income. We estimate the real tax before you receive it and plan the timing and payments.",
      },
      {
        title: "Proactive estimated payments",
        body: "We set quarterly federal and Utah payments from a current projection, so you meet the safe harbor rules where they help and avoid both penalties and overpaying.",
      },
    ],
    services: [
      {
        slug: "individual-high-earner-tax",
        reason: "Multi-state returns, equity pay, and year-round projections",
      },
      {
        slug: "tax-planning-preparation",
        reason: "Business and personal returns planned together",
      },
      {
        slug: "business-accounting-advisory",
        reason: "Entity structure and cash planning across holdings",
      },
      {
        slug: "bookkeeping",
        reason: "Clean books for each entity behind the K-1s",
      },
    ],
  },
];

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        trail={[{ name: "Industries", path: "/industries" }]}
        eyebrow="Industries we serve"
        title="Accounting by industry for Park City, Wasatch Back, and Salt Lake Valley businesses"
        intro="Each industry has its own cash flow pattern, tax rules, and reporting needs. We have dedicated pages for construction contractors, short-term rental and real estate owners, and tech founders and SaaS companies, and we also serve hospitality, local service businesses, and high-earning individuals. Every engagement starts with a Free Tax and Books Review and a fixed, written fee."
        answerQuestion="Which industries does Solution Accountants LLC specialize in?"
        answer="We specialize in construction and contractors, real estate and short-term rentals, and tech founders and SaaS companies, and we also serve hospitality and tourism businesses, professional and local service firms, and high-earning individuals across Park City, Summit County, Wasatch County, and the Salt Lake Valley."
        secondaryCta={{ label: "See pricing by package", href: "/pricing" }}
      />

      <nav
        aria-label="Industries on this page"
        className="border-b border-line bg-paper"
      >
        <ul className="container-page flex flex-wrap gap-x-6 gap-y-1 py-3 text-sm font-semibold">
          <li>
            <a
              href="#specialty-industries"
              className="inline-flex min-h-11 items-center text-accent underline underline-offset-4 hover:text-accent-strong"
            >
              Specialty industry pages
            </a>
          </li>
          {INDUSTRIES.map((industry) => (
            <li key={industry.id}>
              <a
                href={`#${industry.id}`}
                className="inline-flex min-h-11 items-center text-accent underline underline-offset-4 hover:text-accent-strong"
              >
                {industry.navLabel}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <Section
        id="specialty-industries"
        heading="Specialty industry accounting pages"
        intro="These three industries have their own pages, with the tax rules, bookkeeping methods, metrics, and pricing that apply to each one."
      >
        <LinkCards items={siteConfig.industries} action="See the full industry page" />
        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
          <Link href={siteConfig.cta.href} className="btn-primary">
            Book Your Free Tax and Books Review
          </Link>
          <Link
            href="/pricing"
            className="inline-flex min-h-11 items-center gap-2 font-semibold text-ink underline decoration-2 underline-offset-4 hover:text-accent"
          >
            Compare flat-fee packages and pricing
            <ArrowRightIcon />
          </Link>
        </div>
      </Section>

      {INDUSTRIES.map((industry, index) => (
        <Section
          key={industry.id}
          id={industry.id}
          tone={index % 2 === 0 ? "stone" : "paper"}
          heading={industry.name}
          intro={industry.intro}
          aside={
            <div className="rounded-2xl border border-line border-t-4 border-t-accent bg-paper p-6 shadow-sm">
              <h3 className="text-lg">Most relevant services</h3>
              <ul className="mt-4 space-y-4">
                {industry.services.map(({ slug, reason }) => {
                  const service = getService(slug);
                  return (
                    <li key={slug}>
                      <Link
                        href={service.href}
                        className="inline-flex items-center gap-2 font-semibold text-accent underline underline-offset-4 hover:text-accent-strong"
                      >
                        {service.name}
                        <ArrowRightIcon />
                      </Link>
                      <p className="mt-1 text-sm text-muted">{reason}</p>
                    </li>
                  );
                })}
              </ul>
              <Link
                href={siteConfig.cta.href}
                className="btn-primary mt-6 w-full"
              >
                Get Your Free Tax &amp; Books Review
              </Link>
            </div>
          }
        >
          {industry.related && (
            <p className="mb-8 text-lg text-muted">
              Read more:{" "}
              <Link
                href={industry.related.href}
                className="font-semibold text-accent underline underline-offset-4 hover:text-accent-strong"
              >
                {industry.related.label}
              </Link>
            </p>
          )}
          <ul className="space-y-6">
            {industry.points.map((point) => (
              <li key={point.title}>
                <h3 className="text-lg">{point.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{point.body}</p>
              </li>
            ))}
          </ul>
        </Section>
      ))}

      <CtaBanner
        title="Tell us about your business and we will show you where to start"
        description="Our Park City team inspects your prior-year return and current books, then explains what matters most for your industry. There is no cost and no obligation."
      />
    </>
  );
}
