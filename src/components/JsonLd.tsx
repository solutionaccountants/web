import type { Thing, WithContext } from "schema-dts";
import type { MultiTypeNode } from "@/lib/schema";

/** Renders one JSON-LD block. "<" is escaped so content cannot close the tag. */
export function JsonLd({
  data,
}: {
  data: WithContext<Thing> | MultiTypeNode;
}) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
