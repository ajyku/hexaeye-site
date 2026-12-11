import { hexPoints } from "@/lib/hex"

// The Hexaeye logo family (docs/PLAN.md §4.3), drawn from Ajay's hex-aperture artwork: six
// blades close on a hexagonal opening with a pupil. Plain SVG with hex colours, so it also
// renders in next/og images (icons, link previews).
//
// - "positive": the main logo; solid disc with the blade lines cut out (the background shows
//   through). At small sizes (`small`) the cuts are wider so the blades stay visible.
// - "reverse": paper disc, for dark backgrounds.
// - "line": the display logo, only large (≥ 96 px); its strokes are too fine below that.
//   `onDark` draws it in paper for dark backgrounds.
// On the site the opening carries the hi-vis accent (`accent`); everywhere else it is
// monochrome.

export const VIS = "#d4f53c"
export const INK = "#101311"
export const PAPER = "#f1efe8"

const R = 46 // disc
const H = 22 // hexagonal opening (circumradius)
const PUPIL = 8

type Point = [number, number]

function hexVertices(r: number): Point[] {
  return Array.from({ length: 6 }, (_, i) => {
    const a = (Math.PI / 180) * (60 * i - 90)
    return [r * Math.cos(a), r * Math.sin(a)]
  })
}

// Each blade edge: a side of the opening, carried on past its corner until it meets the disc.
function bladeLines(): [Point, Point][] {
  const v = hexVertices(H)
  return v.map((a, i) => {
    const b = v[(i + 1) % 6]!
    const d: Point = [b[0] - a[0], b[1] - a[1]]
    const len = Math.hypot(d[0], d[1])
    const u: Point = [d[0] / len, d[1] / len]
    // Solve |b + t·u| = R for t > 0.
    const bu = b[0] * u[0] + b[1] * u[1]
    const t = -bu + Math.sqrt(bu * bu - (b[0] * b[0] + b[1] * b[1] - R * R))
    return [b, [b[0] + t * u[0], b[1] + t * u[1]]]
  })
}

const BLADES = bladeLines()
const OPENING = hexPoints(0, 0, H)

export type LogoVariant = "positive" | "reverse" | "line"

export function HexAperture({
  size,
  variant = "positive",
  accent = false,
  small,
  onDark = false,
  title,
}: {
  size: number
  variant?: LogoVariant
  accent?: boolean
  small?: boolean
  onDark?: boolean
  title?: string
}) {
  const isSmall = small ?? size <= 32
  const disc = variant === "reverse" ? PAPER : INK
  const opening = accent ? VIS : variant === "reverse" ? INK : PAPER
  const pupil = variant === "reverse" && !accent ? PAPER : INK
  const a11y = title ? { role: "img", "aria-label": title } : { "aria-hidden": true }

  if (variant === "line") {
    const ink = onDark ? PAPER : INK
    const k = size < 96 ? 1.7 : 1 // heavier strokes when shown small (the footer)
    return (
      <svg width={size} height={size} viewBox="-50 -50 100 100" {...a11y}>
        <circle r={R - (k - 1) * 2} fill="none" stroke={ink} strokeWidth={4 * k} />
        {BLADES.map(([a, b]) => (
          <line key={a.join()} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={ink} strokeWidth={3 * k} />
        ))}
        <polygon
          points={OPENING}
          fill={accent ? VIS : "none"}
          stroke={ink}
          strokeWidth={3.5 * k}
          strokeLinejoin="round"
        />
        <circle r={PUPIL} fill={ink} />
      </svg>
    )
  }

  // The blade lines are cut out of the disc, so the background shows through them.
  const cut = isSmall ? "hx-cut-s" : "hx-cut-l"
  const discR = R + (isSmall ? 3 : 0)
  return (
    <svg width={size} height={size} viewBox="-50 -50 100 100" {...a11y}>
      <mask id={cut} maskUnits="userSpaceOnUse" x={-50} y={-50} width={100} height={100}>
        <circle r={discR} fill="#fff" />
        {BLADES.map(([a, b]) => (
          <line
            key={a.join()}
            x1={a[0]}
            y1={a[1]}
            x2={b[0]}
            y2={b[1]}
            stroke="#000"
            strokeWidth={isSmall ? 4.5 : 2.6}
          />
        ))}
      </mask>
      <circle r={discR} fill={disc} mask={`url(#${cut})`} />
      <polygon points={hexPoints(0, 0, isSmall ? H + 2 : H)} fill={opening} />
      <circle r={isSmall ? PUPIL + 1 : PUPIL} fill={pupil} />
    </svg>
  )
}

/** Mark and wordmark, one weight (docs/PLAN.md §4.3). "HexaEye" in the logo; "Hexaeye" in text. */
export function Wordmark({
  tone = "dark",
  size = 30,
  line = false,
}: {
  tone?: "dark" | "light"
  size?: number
  /** The line logo (as in the contact band), for large display on dark backgrounds. */
  line?: boolean
}) {
  return (
    <span className="inline-flex items-center gap-2.5">
      {line ? (
        <HexAperture size={size} variant="line" onDark={tone === "light"} />
      ) : (
        <HexAperture size={size} variant={tone === "light" ? "reverse" : "positive"} accent />
      )}
      <span className="text-[1.35rem] font-semibold leading-none tracking-[-0.02em]">HexaEye</span>
    </span>
  )
}
