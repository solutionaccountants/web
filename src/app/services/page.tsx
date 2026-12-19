import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { CtaBanner } from "@/components/visuals/CtaBanner";
import { ArrowRightIcon } from "@/components/visuals/icons";
import {
  absoluteUrl,
  getService,
  getTool,
  siteConfig,
  type Service,
} from "@/lib/site-config";

const TITLE = "Accounting Services in Park City, Utah";
const DESCRIPTION =
  "Bookkeeping, cleanup, tax planning, multi-state returns, advisory, and payroll from one Park City team. See how our services fit together and where to start.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: absoluteUrl("/services") },
  openGraph: {
    type: "website",
    url: absoluteUrl("/services"),
    siteName: siteConfig.name,
    title: `${TITLE} | ${siteConfig.name}`,
    description: DESCRIPTION,
  },
};

const CORE_SERVICES = siteConfig.services.filter(
  (service) => service.kind === "core",
);
const FOCUSED_SERVICES = siteConfig.services.filter(
  (service) => service.kind === "focused",
);

/** Who each service suits, keyed by slug. Names, links, and deliverables come from site-config. */
const BEST_FOR: Readonly<Record<string, string>> = {
  bookkeeping:
    "Owners who want numbers they can trust, or who need to catch up behind-schedule books.",
  "tax-planning-preparation":
    "S-Corp and partnership owners who want Utah PTET modeled, multi-state filings handled, and no surprises in April.",
  "business-accounting-advisory":
    "Established owners who need a cash forecast, KPI dashboard, or lender reporting without hiring a full-time CFO.",
  "payroll-compliance":
    "Employers with staff, seasonal teams, or an S-Corp owner who needs a documented salary.",
  "bookkeeping-cleanup":
    "Owners with a messy or months-behind QuickBooks file, facing a tax deadline, a loan, or a bookkeeper who left.",
  "individual-high-earner-tax":
    "Founders, executives, and investors with equity pay, several K-1s, rentals, or income in more than one state.",
};

const MONTHLY_FLOW = [
  {
    title: "Payroll runs on schedule",
    body: "Employees and the owner are paid, and Utah and federal payroll deposits go out. Every payroll posts to the books.",
  },
  {
    title: "The books are reconciled",
    body: "Bank, card, and loan accounts are matched to statements, and the month closes with a Profit & Loss, Balance Sheet, and Cash Flow statement.",
  },
  {
    title: "Tax projections update",
    body: "The same closed numbers refresh your year-to-date profit, so estimated payments and planning moves stay current.",
  },
  {
    title: "Advisory turns it into action",
    body: "Forecasts, margins, and your dashboard use those reports to guide hiring, pricing, structure, and cash decisions.",
  },
] as const;

const COMPARISON = [
  {
    slug: "bookkeeping",
    receive:
      "Reconciled accounts, Profit & Loss, Balance Sheet, Cash Flow statement, and a plain-English summary",
    cadence: "Every month",
  },
  {
    slug: "tax-planning-preparation",
    receive:
      "Federal and Utah returns, Utah PTET modeling, multi-state filings, and estimated payment amounts",
    cadence: "Year-round, with quarterly checkpoints and annual returns",
  },
  {
    slug: "business-accounting-advisory",
    receive:
      "13-week cash flow forecast, KPI dashboard, margin analysis, and lender or investor reporting",
    cadence: "Weekly forecast updates and a monthly review meeting",
  },
  {
    slug: "payroll-compliance",
    receive:
      "Payroll runs, federal and Utah payroll filings, owner W-2 pay, and year-end W-2s and 1099s",
    cadence: "Every pay period, plus quarterly and year-end filings",
  },
  {
    slug: "bookkeeping-cleanup",
    receive:
      "Free QuickBooks diagnostic, reconciled prior months, corrected errors, and tax-ready statements",
    cadence: "One-time project with a fixed fee",
  },
  {
    slug: "individual-high-earner-tax",
    receive:
      "Federal, Utah, and other state returns, equity and K-1 projections, and an estimated payment plan",
    cadence: "Annual returns, with projections when income changes",
  },
] as const;

function ServiceCards({ services }: { services: readonly Service[] }) {
  return (
    <ul className="grid gap-6 sm:grid-cols-2">
      {services.map((service) => (
        <li
          key={service.slug}
          className="group relative flex flex-col rounded-2xl border border-line bg-paper p-6 transition-shadow focus-within:shadow-lg hover:shadow-lg sm:p-8"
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
          <p className="mt-4 text-sm text-ink">
            <span className="font-semibold">Best for: </span>
            {BEST_FOR[service.slug]}
          </p>
          <ul className="mt-5 space-y-2 text-sm text-ink">
            {service.deliverables.map((item) => (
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
  );
}

export default function ServicesPage() {
  return (
    <>
      <PageHero
        trail={[{ name: "Services", path: "/services" }]}
        eyebrow="Our services"
        title="Accounting services for Park City and Salt Lake Valley business owners"
        intro="Clean books, a tax plan, practical advice, and payroll done right. Start with the year-round support you need, or with one urgent project, and add the rest as the business grows."
        answerQuestion="What accounting services do we offer?"
        secondaryCta={{ label: "See transparent monthly accounting pricing", href: "/pricing" }}
        answer="We offer monthly bookkeeping, Utah tax planning with PTET and multi-state compliance, fractional CFO and cash flow advisory, and payroll, all working from one set of numbers. We also take on two focused needs: QuickBooks cleanup for businesses that are behind, and multi-state tax for high-earning individuals."
      />

      <Section
        id="pillars"
        heading="The four pillars of our year-round accounting service"
        intro="Each one stands on its own. Together they replace a patchwork of separate providers with one team and one set of numbers."
      >
        <ServiceCards services={CORE_SERVICES} />
      </Section>

      <Section
        id="focused-services"
        tone="stone"
        heading="Two focused services for urgent or complex needs"
        intro="Need your books caught up before a deadline, or a personal return that covers several states? You can start here, without signing up for anything else."
      >
        <ServiceCards services={FOCUSED_SERVICES} />
        <p className="mt-8 max-w-3xl text-muted">
          If your file has fallen months behind, start with{" "}
          <Link
            href={getService("bookkeeping-cleanup").href}
            className="font-semibold text-accent underline underline-offset-4 hover:text-accent-strong"
          >
            QuickBooks cleanup and catch-up bookkeeping in Park City
          </Link>
          : a fixed-fee project that reconciles every past month and leaves
          the books ready for your tax return.
        </p>
      </Section>

      <Section
        id="monthly-system"
        heading="How the four core services work as one monthly system"
        intro="Each month follows the same loop. The output of one step feeds the next, so no one re-enters numbers and you are never the go-between."
      >
        <ol className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {MONTHLY_FLOW.map((step, index) => (
            <li
              key={step.title}
              className="rounded-2xl border border-line bg-paper p-6"
            >
              <span
                aria-hidden="true"
                className="flex size-9 items-center justify-center rounded-full bg-accent font-bold text-paper"
              >
                {index + 1}
              </span>
              <h3 className="mt-4 text-lg">
                <span className="sr-only">{`Step ${index + 1}: `}</span>
                {step.title}
              </h3>
              <p className="mt-2 leading-relaxed text-muted">{step.body}</p>
            </li>
          ))}
        </ol>
        <p className="mt-8 max-w-3xl text-lg text-muted">
          Then the loop starts again. Decisions from the advisory review shape
          next month&apos;s payroll, books, and tax projections, so the plan
          stays tied to what is really happening in the business.
        </p>
      </Section>

      <Section
        id="comparison"
        tone="stone"
        heading="Quick comparison of what you receive"
        intro="A side-by-side look at the deliverables, how often they arrive, and who each service suits best."
      >
        <div
          role="region"
          aria-label="Service comparison table. Scrolls sideways on small screens."
          tabIndex={0}
          className="overflow-x-auto rounded-2xl border border-line bg-paper"
        >
          <table className="w-full min-w-[46rem] border-collapse text-left text-sm">
            <caption className="sr-only">
              Comparison of our six accounting services by deliverables,
              frequency, and best fit
            </caption>
            <thead className="border-b border-line bg-stone">
              <tr>
                <th scope="col" className="px-5 py-4 font-semibold text-ink">
                  Service
                </th>
                <th scope="col" className="px-5 py-4 font-semibold text-ink">
                  What you receive
                </th>
                <th scope="col" className="px-5 py-4 font-semibold text-ink">
                  How often
                </th>
                <th scope="col" className="px-5 py-4 font-semibold text-ink">
                  Best fit
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {COMPARISON.map((row) => {
                const service = getService(row.slug);
                return (
                  <tr key={row.slug} className="align-top">
                    <th scope="row" className="px-5 py-4 font-semibold">
                      <Link
                        href={service.href}
                        className="text-accent underline underline-offset-4 hover:text-accent-strong"
                      >
                        {service.name}
                      </Link>
                    </th>
                    <td className="px-5 py-4 leading-relaxed text-muted">
                      {row.receive}
                    </td>
                    <td className="px-5 py-4 leading-relaxed text-muted">
                      {row.cadence}
                    </td>
                    <td className="px-5 py-4 leading-relaxed text-muted">
                      {BEST_FOR[row.slug]}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="mt-6 max-w-3xl text-muted">
          Not sure which combination fits? Our free review looks at your books,
          your last return, and your structure, then recommends where to start.
          To see what each one costs, visit our{" "}
          <Link
            href="/pricing"
            className="font-semibold text-accent underline underline-offset-4 hover:text-accent-strong"
          >
            transparent pricing and monthly packages
          </Link>
          .{" "}
          If your business is in a particular line of work, see{" "}
          <Link
            href="/industries"
            className="font-semibold text-accent underline underline-offset-4 hover:text-accent-strong"
          >
            the industries we serve in Park City and the Salt Lake Valley
          </Link>
          . Weighing an S-Corp election? Estimate the payroll tax savings
          with our{" "}
          <Link
            href={getTool("/tools/utah-s-corp-tax-calculator").href}
            className="font-semibold text-accent underline underline-offset-4 hover:text-accent-strong"
          >
            {getTool("/tools/utah-s-corp-tax-calculator").label}
          </Link>
          .
        </p>
      </Section>

      <CtaBanner
        title="Start with a free review of your taxes and books"
        description="Our Park City team inspects your prior-year return and current books, then recommends which services would help most. There is no cost and no obligation."
      />
    </>
  );
}
