import type { Thing, WithContext } from "schema-dts";

/** Renders one JSON-LD block. "<" is escaped so content cannot close the tag. */
export function JsonLd({ data }: { data: WithContext<Thing> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
