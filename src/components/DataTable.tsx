import type { ReactNode } from "react";

export interface DataTableProps {
  /** Visible caption. It names the table for screen readers and crawlers. */
  caption: string;
  /** Column headings, left to right. The first column holds row headings. */
  columns: readonly string[];
  /** One array of cells per row, in column order. */
  rows: readonly (readonly ReactNode[])[];
  /** Minimum width before the table scrolls sideways, as a Tailwind class. */
  minWidth?: string;
}

/**
 * Plain semantic HTML table, rendered on the server, so search engines and AI
 * crawlers can read every cell without running JavaScript. The first cell in
 * each row is a row heading. On narrow screens the wrapper scrolls sideways
 * and can take keyboard focus.
 */
export function DataTable({
  caption,
  columns,
  rows,
  minWidth = "min-w-[42rem]",
}: DataTableProps) {
  return (
    <figure className="overflow-hidden rounded-2xl border border-line bg-paper">
      <div
        role="region"
        aria-label={`${caption}. Scrolls sideways on small screens.`}
        tabIndex={0}
        className="overflow-x-auto"
      >
        <table className={`w-full ${minWidth} border-collapse text-left text-sm sm:text-base`}>
          <caption className="border-b border-line bg-stone px-5 py-4 text-left font-heading text-base font-bold text-ink">
            {caption}
          </caption>
          <thead className="border-b border-line bg-stone">
            <tr>
              {columns.map((column) => (
                <th key={column} scope="col" className="px-5 py-3 font-semibold text-ink">
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {rows.map((cells, rowIndex) => (
              <tr key={rowIndex} className="align-top">
                {cells.map((cell, cellIndex) =>
                  cellIndex === 0 ? (
                    <th
                      key={cellIndex}
                      scope="row"
                      className="px-5 py-4 font-semibold text-ink"
                    >
                      {cell}
                    </th>
                  ) : (
                    <td key={cellIndex} className="px-5 py-4 leading-relaxed text-muted">
                      {cell}
                    </td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </figure>
  );
}
