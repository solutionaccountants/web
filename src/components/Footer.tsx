import { cacheLife } from "next/cache";
import Link from "next/link";
import { serviceMenu, siteConfig } from "@/lib/site-config";

// Cached so that reading the clock does not make every page dynamic.
async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

const linkClass =
  "inline-flex min-h-8 items-center text-on-dark-muted hover:text-on-dark hover:underline";

export function Footer() {
  const { address } = siteConfig;

  return (
    <footer data-surface="dark" className="bg-accent-strong text-on-dark">
      <div className="container-page grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <h2 className="text-lg">{siteConfig.name}</h2>
          <address className="mt-4 text-on-dark-muted not-italic">
            <p>{address.streetAddress}</p>
            <p>
              {address.city}, {address.state} {address.postalCode}
            </p>
            <p>
              <a href={siteConfig.phoneHref} className={linkClass}>
                {siteConfig.phone}
              </a>
            </p>
            <p>
              <a href={`mailto:${siteConfig.email}`} className={linkClass}>
                {siteConfig.email}
              </a>
            </p>
          </address>
          <p>
            <a
              href={siteConfig.googleBusinessProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              View on Google Maps
            </a>
          </p>
          <p className="mt-4 text-sm text-on-dark-muted">
            Serving {siteConfig.serviceAreas.join(", ")}
          </p>
        </div>

        <nav aria-labelledby="footer-services">
          <h2 id="footer-services" className="text-lg">
            Services
          </h2>
          <ul className="mt-4 space-y-1">
            {serviceMenu.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={linkClass}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="space-y-10">
          <nav aria-labelledby="footer-locations">
            <h2 id="footer-locations" className="text-lg">
              Locations
            </h2>
            <ul className="mt-4 space-y-1">
              {siteConfig.locations.map((place) => (
                <li key={place.href}>
                  <Link href={place.href} className={linkClass}>
                    {place.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-labelledby="footer-industries">
            <h2 id="footer-industries" className="text-lg">
              Industries
            </h2>
            <ul className="mt-4 space-y-1">
              {siteConfig.industries.map((industry) => (
                <li key={industry.href}>
                  <Link href={industry.href} className={linkClass}>
                    {industry.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <nav aria-labelledby="footer-firm">
          <h2 id="footer-firm" className="text-lg">
            Our Firm
          </h2>
          <ul className="mt-4 space-y-1">
            {[
              ...siteConfig.nav,
              siteConfig.cta,
              ...siteConfig.resources.map(({ label, href }) => ({ label, href })),
              ...siteConfig.tools.map(({ label, href }) => ({ label, href })),
            ].map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={linkClass}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="border-t border-white/15">
        <div className="container-page flex flex-col gap-3 py-6 text-sm text-on-dark-muted md:flex-row md:items-center md:justify-between">
          <p>
            &copy; <CopyrightYear /> {siteConfig.name}. All rights reserved.
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-1">
            {siteConfig.legal.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={linkClass}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
