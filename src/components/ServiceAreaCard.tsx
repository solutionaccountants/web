import { PinIcon } from "@/components/visuals/icons";
import { siteConfig } from "@/lib/site-config";

/** The areas we serve. Place inside a section that already has an h2. */
export function ServiceAreaCard() {
  return (
    <div className="rounded-2xl border border-t-4 border-line border-t-accent bg-paper p-6 shadow-sm sm:p-8">
      <h3 className="text-xl">Our service area</h3>
      <p className="mt-3 leading-relaxed text-muted">
        We are based in Park City, Utah, and work with clients across the
        Wasatch Back and the Salt Lake Valley.
      </p>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2">
        {siteConfig.serviceAreas.map((area) => (
          <li key={area} className="flex items-center gap-3 font-semibold text-ink">
            <PinIcon className="size-5 shrink-0 text-accent" />
            {area}
          </li>
        ))}
      </ul>
    </div>
  );
}
