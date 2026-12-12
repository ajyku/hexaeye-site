import Link from "next/link"

import { DEMO_LABEL } from "@/content/site"

// Shared building blocks of the field-sheet look (docs/PLAN.md §4.1): mono labels, serif
// headings, square buttons, and figures framed by viewfinder corner ticks.

type Tone = "dark" | "light"

/** Page-width container with the 16px phone gutter. */
export function Container({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-6xl px-4 sm:px-8 ${className}`}>{children}</div>
}

/** Small mono label above headings, led by a hi-vis hexagon. */
export function Eyebrow({ children, tone = "dark" }: { children: React.ReactNode; tone?: Tone }) {
  return (
    <p
      className={`flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.16em] ${
        tone === "light" ? "text-paper/70" : "text-muted"
      }`}
    >
      <svg aria-hidden viewBox="-10 -10 20 20" className="size-3 shrink-0">
        <polygon
          points="0,-9 7.8,-4.5 7.8,4.5 0,9 -7.8,4.5 -7.8,-4.5"
          fill="var(--color-vis)"
          stroke={tone === "light" ? "none" : "var(--color-ink)"}
          strokeWidth="1.5"
        />
      </svg>
      {children}
    </p>
  )
}

/** Eyebrow + H2 in the display serif. One per section. */
export function SectionHeading({
  eyebrow,
  children,
  id,
  tone = "dark",
  className = "",
}: {
  eyebrow: string
  children: React.ReactNode
  id?: string
  tone?: Tone
  className?: string
}) {
  return (
    <div className={className}>
      <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
      <h2
        id={id}
        className="mt-5 max-w-3xl text-balance font-display text-[clamp(2rem,4.4vw,3.4rem)] font-normal leading-[1.02] tracking-[-0.02em]"
      >
        {children}
      </h2>
    </div>
  )
}

/** Page H1 with the last part on the hi-vis highlight. */
export function PageTitle({
  parts,
  id,
  size = "lg",
  breakBeforeLast = false,
}: {
  parts: readonly string[]
  id?: string
  size?: "lg" | "md"
  /** Start the highlighted part on its own line. */
  breakBeforeLast?: boolean
}) {
  const last = parts[parts.length - 1]
  const lead = parts.slice(0, -1).join(" ")
  return (
    <h1
      id={id}
      className={`text-balance font-display font-normal leading-[0.94] tracking-[-0.035em] ${
        size === "lg" ? "text-[clamp(2.5rem,7.6vw,6.25rem)]" : "text-[clamp(2.6rem,6.4vw,5rem)]"
      }`}
    >
      {lead ? `${lead} ` : null}
      {lead && breakBeforeLast ? <br /> : null}
      <span className="hx-mark italic">{last}</span>
    </h1>
  )
}

/** Two-digit index ("01", "02"…). */
export function index2(i: number) {
  return String(i + 1).padStart(2, "0")
}

const buttonBase =
  "inline-flex min-h-12 items-center justify-center gap-2 px-6 text-[0.95rem] font-semibold tracking-[-0.005em] transition-colors"

/**
 * The contact action, hi-vis with ink text. A link to #contact; ContactDialog turns clicks on
 * any [data-hx-contact] element into the form modal and sends `source` with the request
 * (docs/PLAN.md D13), so enquiries show which page or use case they came from.
 */
export function DemoButton({
  label = DEMO_LABEL,
  source,
  variant = "vis",
  className = "",
}: {
  label?: string
  source?: string
  variant?: "vis" | "ink"
  className?: string
}) {
  const colours =
    variant === "ink"
      ? "border border-ink bg-ink text-paper hover:bg-ink/85"
      : "border border-ink bg-vis text-ink hover:bg-vis-hover"
  return (
    <a href="#contact" data-hx-contact data-hx-source={source} className={`${buttonBase} ${colours} ${className}`}>
      {label}
      <span aria-hidden>→</span>
    </a>
  )
}

/** Secondary link styled as an outline button. */
export function OutlineButton({
  label,
  href,
  tone = "dark",
  className = "",
}: {
  label: string
  href: string
  tone?: Tone
  className?: string
}) {
  const colours =
    tone === "light"
      ? "border border-paper/40 text-paper hover:border-paper hover:bg-paper/10"
      : "border border-ink/35 text-ink hover:border-ink hover:bg-ink/5"
  return (
    <Link href={href} className={`${buttonBase} ${colours} ${className}`}>
      {label}
    </Link>
  )
}

/** Viewfinder corner ticks around a figure, with a numbered mono caption below it. */
export function Figure({
  children,
  caption,
  tone = "dark",
  className = "",
}: {
  children: React.ReactNode
  caption?: string
  tone?: Tone
  className?: string
}) {
  const tick = tone === "light" ? "border-paper/70" : "border-ink"
  const corner = `pointer-events-none absolute size-4 ${tick}`
  return (
    <figure className={className}>
      <div className="relative p-2 sm:p-3">
        <span aria-hidden className={`${corner} left-0 top-0 border-l border-t`} />
        <span aria-hidden className={`${corner} right-0 top-0 border-r border-t`} />
        <span aria-hidden className={`${corner} bottom-0 left-0 border-b border-l`} />
        <span aria-hidden className={`${corner} bottom-0 right-0 border-b border-r`} />
        {children}
      </div>
      {caption ? (
        <figcaption
          className={`mt-2 font-mono text-xs uppercase tracking-[0.14em] ${
            tone === "light" ? "text-paper/60" : "text-muted"
          }`}
        >
          {caption}
        </figcaption>
      ) : null}
    </figure>
  )
}

/** Hairline-ruled list of numbered rows: title and short text. */
export function NumberedRows({ items }: { items: readonly { title: string; text: string }[] }) {
  return (
    <ol className="border-t border-ink">
      {items.map((item, i) => (
        <li
          key={item.title}
          className="grid grid-cols-[3rem_1fr] gap-y-1 border-b border-ink/25 py-5 sm:grid-cols-[3rem_14rem_1fr]"
        >
          <span className="font-mono text-sm text-muted">{index2(i)}</span>
          <h3 className="font-semibold">{item.title}</h3>
          <p className="col-start-2 leading-relaxed text-ink/75 sm:col-start-3">{item.text}</p>
        </li>
      ))}
    </ol>
  )
}

/** Questions as native disclosure rows. */
export function Faq({ items }: { items: readonly { q: string; a: string }[] }) {
  return (
    <div className="border-t border-ink">
      {items.map((item) => (
        <details key={item.q} className="group border-b border-ink/25">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 font-display text-xl leading-snug [&::-webkit-details-marker]:hidden">
            {item.q}
            <span aria-hidden className="mt-1 font-mono text-base text-muted transition-transform group-open:rotate-45">
              +
            </span>
          </summary>
          <p className="max-w-2xl pb-6 leading-relaxed text-ink/75">{item.a}</p>
        </details>
      ))}
    </div>
  )
}
