import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: { absolute: `Park City Accounting, Tax & Bookkeeping | ${siteConfig.name}` },
  description: siteConfig.description,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <section className="bg-stone">
      <div className="container-page py-20 sm:py-28">
        <h1 className="max-w-3xl text-4xl sm:text-5xl">
          Accounting, tax, and bookkeeping for Park City businesses
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-muted">
          {siteConfig.description}
        </p>
        <Link href={siteConfig.cta.href} className="btn-primary mt-8">
          {siteConfig.cta.label}
        </Link>
      </div>
    </section>
  );
}
