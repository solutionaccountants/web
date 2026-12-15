import { CheckIcon } from "@/components/visuals/icons";

/** Short list with check marks (outcomes) or dots (signs and symptoms). */
export function ItemList({
  items,
  variant = "check",
}: {
  items: readonly string[];
  variant?: "check" | "dot";
}) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-ink">
          {variant === "check" ? (
            <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-accent text-paper">
              <CheckIcon className="size-3.5" />
            </span>
          ) : (
            <span
              aria-hidden="true"
              className="mt-2.5 size-2 shrink-0 rounded-full bg-accent"
            />
          )}
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
