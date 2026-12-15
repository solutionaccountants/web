import Link from "next/link";
import { MobileNav } from "@/components/MobileNav";
import { siteConfig } from "@/lib/site-config";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper">
      <div className="container-page flex min-h-18 items-center justify-between gap-4">
        <Link
          href="/"
          className="flex min-h-11 items-center gap-2.5 font-heading text-base font-bold tracking-tight sm:text-lg"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 32 32"
            className="size-8 shrink-0"
          >
            <rect width="32" height="32" rx="7" className="fill-ink" />
            <path
              d="M5 23 12.5 11l4.5 7 3-4.5L27 23Z"
              className="fill-on-dark-accent"
            />
          </svg>
          {siteConfig.name}
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {siteConfig.nav.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="inline-flex min-h-11 items-center font-medium hover:text-accent"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          {/* Wrapper handles visibility: .btn-primary sets its own display. */}
          <div className="hidden sm:block">
            <Link href={siteConfig.cta.href} className="btn-primary">
              {siteConfig.cta.label}
            </Link>
          </div>
          <MobileNav links={siteConfig.nav} cta={siteConfig.cta} />
        </div>
      </div>
    </header>
  );
}
