import { cacheLife } from "next/cache";
import Link from "next/link";
import { filled, siteConfig } from "@/lib/site-config";

// Cached so that reading the clock does not make every page dynamic.
async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

const linkClass =
  "inline-flex min-h-8 items-center text-on-dark-muted hover:text-on-dark hover:underline";

export function Footer() {
  const { address, credit } = siteConfig;
  const street = filled(address.streetAddress);
  const phone = filled(siteConfig.phone);
  const cityLine = [`${address.city}, ${address.state}`, filled(address.postalCode)]
    .filter(Boolean)
    .join(" ");

  return (
    <footer data-surface="dark" className="bg-ink text-on-dark">
      <div className="container-page grid gap-10 py-14 md:grid-cols-3">
        <div>
          <h2 className="text-lg">{siteConfig.name}</h2>
          <address className="mt-4 text-on-dark-muted not-italic">
            {street && <p>{street}</p>}
            <p>{cityLine}</p>
            {phone && (
              <p>
                <a href={`tel:${phone.replace(/[^\d+]/g, "")}`} className={linkClass}>
                  {phone}
                </a>
              </p>
            )}
            <p>
              <a href={`mailto:${siteConfig.email}`} className={linkClass}>
                {siteConfig.email}
              </a>
            </p>
          </address>
          <p className="mt-4 text-sm text-on-dark-muted">
            Serving {siteConfig.serviceAreas.join(", ")}
          </p>
        </div>

        <nav aria-labelledby="footer-services">
          <h2 id="footer-services" className="text-lg">
            Services
          </h2>
          <ul className="mt-4 space-y-1">
            {siteConfig.services.map((service) => (
              <li key={service.slug}>
                <Link href={service.href} className={linkClass}>
                  {service.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-labelledby="footer-firm">
          <h2 id="footer-firm" className="text-lg">
            Our Firm
          </h2>
          <ul className="mt-4 space-y-1">
            {[...siteConfig.nav, siteConfig.cta].map((link) => (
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
            <li>
              <a href={credit.href} rel="noopener" className={linkClass}>
                {credit.label}
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
