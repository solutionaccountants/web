import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { ArrowRightIcon } from "@/components/visuals/icons";
import { breadcrumbSchema, type Breadcrumb } from "@/lib/schema";
import { siteConfig } from "@/lib/site-config";

const HOME: Breadcrumb = { name: "Home", path: "/" };

interface HeroLink {
  label: string;
  href: string;
}

interface PageHeroProps {
  /** Crumbs after Home, in order. The last one is the current page. */
  trail: readonly Breadcrumb[];
  /** The page's only h1. */
  title: string;
  eyebrow?: string;
  /** One or two sentences under the h1. */
  intro?: string;
  /** The question the direct answer responds to, shown above the answer. */
  answerQuestion?: string;
  /** Concise direct answer. Written so it can be quoted on its own. */
  answer: string;
  cta?: HeroLink;
  secondaryCta?: HeroLink;
}

/**
 * Top of an interior page: visible breadcrumbs with matching BreadcrumbList
 * JSON-LD, the page's h1, and a short direct-answer box for search and AI
 * answer engines. Every page that uses it gets exactly one h1 from here.
 */
export function PageHero({
  trail,
  title,
  eyebrow,
  intro,
  answerQuestion,
  answer,
  cta = { label: "Book Your Free Tax and Books Review", href: siteConfig.cta.href },
  secondaryCta,
}: PageHeroProps) {
  const crumbs = [HOME, ...trail];

  return (
    <section className="bg-stone">
      <div className="container-page py-10 sm:py-14 lg:py-16">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted">
            {crumbs.map((crumb, index) => {
              const isCurrent = index === crumbs.length - 1;
              return (
                <li key={crumb.path} className="flex items-center gap-2">
                  {index > 0 && <span aria-hidden="true">/</span>}
                  {isCurrent ? (
                    <span aria-current="page" className="font-semibold text-ink">
                      {crumb.name}
                    </span>
                  ) : (
                    <Link
                      href={crumb.path}
                      className="underline underline-offset-4 hover:text-accent"
                    >
                      {crumb.name}
                    </Link>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>

        <div className="mt-8 grid items-start gap-10 lg:grid-cols-5 lg:gap-14">
          <div className="lg:col-span-3">
            {eyebrow && (
              <p className="text-sm font-semibold tracking-wide text-accent uppercase">
                {eyebrow}
              </p>
            )}
            <h1 className={`${eyebrow ? "mt-4 " : ""}text-4xl sm:text-5xl`}>
              {title}
            </h1>
            {intro && (
              <p className="mt-6 max-w-2xl text-lg text-muted">{intro}</p>
            )}
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
              <Link
                href={cta.href}
                {...(cta.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="btn-primary"
              >
                {cta.label}
              </Link>
              {secondaryCta && (
                <Link
                  href={secondaryCta.href}
                  {...(secondaryCta.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="inline-flex min-h-11 items-center gap-2 font-semibold text-ink underline decoration-2 underline-offset-4 hover:text-accent"
                >
                  {secondaryCta.label}
                  <ArrowRightIcon />
                </Link>
              )}
            </div>
          </div>

          <div className="rounded-2xl border border-l-4 border-line border-l-accent bg-paper p-6 shadow-sm lg:col-span-2">
            <p className="text-sm font-semibold tracking-wide text-accent uppercase">
              The short answer
            </p>
            {answerQuestion && (
              <p className="mt-2 font-heading text-lg font-bold text-ink">
                {answerQuestion}
              </p>
            )}
            <p className="mt-3 leading-relaxed text-ink">{answer}</p>
          </div>
        </div>
      </div>
      <JsonLd data={breadcrumbSchema(crumbs)} />
    </section>
  );
}
