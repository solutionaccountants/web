import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { CtaBanner } from "@/components/visuals/CtaBanner";
import { ArrowRightIcon } from "@/components/visuals/icons";
import { absoluteUrl, getService, siteConfig } from "@/lib/site-config";

const TITLE = "Industries We Serve in Park City, Utah";
const DESCRIPTION =
  "Accounting for hospitality and short-term rentals, real estate and construction, local service businesses, and high-earning founders in Park City and the Salt Lake Valley.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: absoluteUrl("/industries") },
  openGraph: {
    type: "website",
    url: absoluteUrl("/industries"),
    siteName: siteConfig.name,
    title: `${TITLE} | ${siteConfig.name}`,
    description: DESCRIPTION,
  },
};

interface Industry {
  id: string;
  name: string;
  navLabel: string;
  intro: string;
  points: readonly { title: string; body: string }[];
  /** Most relevant services, each with the reason it matters for this industry. */
  services: readonly { slug: string; reason: string }[];
}

const INDUSTRIES: readonly Industry[] = [
  {
    id: "hospitality",
    name: "Hospitality, Tourism & Short-Term Rentals",
    navLabel: "Hospitality & rentals",
    intro:
      "Park City's calendar drives income: a strong ski season, a busy summer, and quieter weeks in between. Owners of hotels, restaurants, tour operators, and short-term rentals need books that make those swings visible, and filings that match how lodging is actually sold.",
    points: [
      {
        title: "Seasonal cash flow",
        body: "We forecast cash around peak and shoulder seasons, so you know how much to set aside in busy months to cover payroll, mortgages, and bills when bookings slow.",
      },
      {
        title: "Multi-property tracking",
        body: "Each property, unit, or location is tracked on its own, so you see which ones earn money after cleaning, platform fees, and upkeep. Owners with several properties get one combined view and a separate view of each.",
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
        reason: "Per-property books and reconciled platform payouts",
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
    id: "real-estate",
    name: "Real Estate, Developers & Construction",
    navLabel: "Real estate & construction",
    intro:
      "Builders, developers, investors, and agents run on projects, and every project needs its own numbers. We keep project costs, entities, and tax timing organized, so growth never outruns the paperwork.",
    points: [
      {
        title: "Job costing",
        body: "Materials, labor, subcontractors, and overhead are tracked job by job, so you know whether each project earned the margin you bid before the next bid goes out.",
      },
      {
        title: "Entity structuring",
        body: "Project LLCs, holding companies, and operating businesses each serve a purpose. We map how your entities fit together, review liability and tax treatment alongside your attorney, and keep each entity's books separate.",
      },
      {
        title: "1031 and depreciation coordination",
        body: "A 1031 exchange can defer tax on the sale of investment property, but it comes with strict timelines and a qualified intermediary. We coordinate with your intermediary and attorney, keep depreciation schedules current, and plan the tax effect before you sign.",
      },
      {
        title: "Contractor 1099s",
        body: "Subcontractors and trades are paid all year. We collect W-9s up front, track payments by vendor, and file 1099s on time, so January is simple.",
      },
    ],
    services: [
      {
        slug: "bookkeeping",
        reason: "Job costing and clean books for every project",
      },
      {
        slug: "tax-planning-preparation",
        reason: "1031, depreciation, and multi-entity returns",
      },
      {
        slug: "business-accounting-advisory",
        reason: "Entity structuring and margin analysis by project",
      },
      {
        slug: "payroll-compliance",
        reason: "Crew payroll and contractor 1099 filings",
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
      "When income comes from several places, such as a business, a partnership, equity compensation, or investments, the return is only as good as the planning behind it. We work with executives, founders, and professionals to organize the pieces and plan ahead.",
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
        title="Accounting for the businesses and households that drive Park City and the Salt Lake Valley"
        intro="Each kind of business has its own cash flow pattern, tax questions, and paperwork. We build our services around those patterns, so you spend less time explaining your business and more time running it."
        answerQuestion="Which industries do we serve?"
        answer="We focus on four groups across Park City, Summit County, and the Salt Lake Valley: hospitality and short-term rentals, real estate and construction, professional and local service businesses, and high-earning individuals and founders. Our accounting services are set up to handle the seasonal income, project work, and multi-entity taxes each group faces."
      />

      <nav
        aria-label="Industries on this page"
        className="border-b border-line bg-paper"
      >
        <ul className="container-page flex flex-wrap gap-x-6 gap-y-1 py-3 text-sm font-semibold">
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

      {INDUSTRIES.map((industry, index) => (
        <Section
          key={industry.id}
          id={industry.id}
          tone={index % 2 === 0 ? "paper" : "stone"}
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
