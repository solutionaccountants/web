import Image from "next/image";
import Link from "next/link";
import { MobileNav } from "@/components/MobileNav";
import { ServicesMenu } from "@/components/ServicesMenu";
import { serviceMenu, siteConfig } from "@/lib/site-config";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper">
      <div className="container-page flex min-h-18 items-center justify-between gap-4">
        <Link href="/" className="flex min-h-11 shrink-0 items-center">
          <Image
            src="/logo.png"
            alt={siteConfig.name}
            width={495}
            height={130}
            sizes="183px"
            preload
            className="h-11 w-auto sm:h-12"
          />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {siteConfig.nav.map((link) =>
              link.href === "/services" ? (
                <ServicesMenu key={link.href} hub={link} links={serviceMenu} />
              ) : (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="inline-flex min-h-11 items-center font-medium hover:text-accent"
                >
                  {link.label}
                </Link>
              </li>
              ),
            )}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          {/* Wrapper handles visibility: .btn-primary sets its own display. */}
          <div className="hidden sm:block">
            <Link href={siteConfig.cta.href} className="btn-primary">
              {siteConfig.cta.label}
            </Link>
          </div>
          <MobileNav links={siteConfig.nav} serviceLinks={serviceMenu} cta={siteConfig.cta} />
        </div>
      </div>
    </header>
  );
}
