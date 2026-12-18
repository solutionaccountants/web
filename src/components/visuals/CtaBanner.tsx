import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import { ArrowRightIcon } from "./icons";

interface CtaBannerProps {
  title?: string;
  description?: string;
  /** Button label. Defaults to the long-form review offer. */
  label?: string;
  href?: string;
}

/** High-contrast conversion banner. Renders its own h2. */
export function CtaBanner({
  title = "Find out where your taxes and books really stand",
  description = "Our Park City team inspects your prior-year return and current books, then walks you through the results in plain English. There is no cost and no obligation.",
  label = "Book Your Free Tax and Books Review",
  href = siteConfig.cta.href,
}: CtaBannerProps) {
  return (
    <section
      data-surface="dark"
      aria-labelledby="cta-banner-heading"
      className="bg-accent-strong text-on-dark"
    >
      <div className="container-page flex flex-col gap-8 py-14 sm:py-16 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl">
          <h2 id="cta-banner-heading" className="text-3xl sm:text-4xl">
            {title}
          </h2>
          <p className="mt-4 text-lg text-on-dark-muted">{description}</p>
        </div>
        <Link
          href={href}
          {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-md bg-on-dark-accent px-6 py-3 text-center text-lg font-bold text-ink transition-colors hover:bg-on-dark"
        >
          {label}
          <ArrowRightIcon className="size-5" />
        </Link>
      </div>
    </section>
  );
}
