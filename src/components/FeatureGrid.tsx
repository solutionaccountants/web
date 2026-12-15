export interface Feature {
  title: string;
  body: string;
}

/** Cards with an h3 each. Place inside a section that already has an h2. */
export function FeatureGrid({
  items,
  columns = 3,
}: {
  items: readonly Feature[];
  columns?: 2 | 3;
}) {
  const grid =
    columns === 3 ? "sm:grid-cols-2 lg:grid-cols-3" : "sm:grid-cols-2";

  return (
    <ul className={`grid gap-6 ${grid}`}>
      {items.map((item) => (
        <li
          key={item.title}
          className="flex flex-col rounded-2xl border border-line border-t-4 border-t-accent bg-paper p-6"
        >
          <h3 className="text-lg">{item.title}</h3>
          <p className="mt-3 leading-relaxed text-muted">{item.body}</p>
        </li>
      ))}
    </ul>
  );
}
