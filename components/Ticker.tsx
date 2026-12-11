// A line of findings scrolling across the page, in mono (docs/PLAN.md §5.1). The list is
// rendered twice so the loop is seamless; the second copy is hidden from screen readers.
// Under reduced motion it stops and wraps.

export function Ticker({ items }: { items: readonly string[] }) {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {items.map((t) => (
        <li key={t} className="flex items-center whitespace-nowrap px-6">
          <span aria-hidden className="me-3 inline-block size-2 bg-vis" />
          {t}
        </li>
      ))}
    </ul>
  )
  return (
    <div
      aria-label="Examples of events Hexaeye flags"
      role="region"
      className="overflow-hidden border-y border-ink bg-night py-3 font-mono text-xs uppercase tracking-[0.14em] text-paper/85"
    >
      <div className="hx-ticker flex w-max">
        {row(false)}
        {row(true)}
      </div>
    </div>
  )
}
