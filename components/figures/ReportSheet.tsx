import { BOXES, SceneGround } from "@/components/scenes/yard"

// A drawn flight report (the console's report page, simplified): map with the flight path
// and event pins, counts per detection, and evidence close-ups cut from the same drawing.
// All names and numbers are made up.

const COUNTS = [
  { name: "Crowd gathering", n: 2, confirmed: 2 },
  { name: "Vest missing", n: 3, confirmed: 2 },
  { name: "Helmet missing", n: 4, confirmed: 3 },
  { name: "Safety shoes missing", n: 1, confirmed: 0 },
]

const PINS = [
  { x: 96, y: 70, tone: "vis" },
  { x: 168, y: 112, tone: "vis" },
  { x: 222, y: 58, tone: "signal" },
  { x: 62, y: 128, tone: "signal" },
  { x: 250, y: 140, tone: "vis" },
]

// Evidence: the first three boxes of the live drawing, padded a little.
const EVIDENCE = BOXES.slice(0, 3).map((b) => ({
  label: b.label,
  view: `${b.x - 14} ${b.y - 14} ${Math.max(b.w, b.h) + 28} ${Math.max(b.w, b.h) + 28}`,
  tone: b.tone,
}))

export function ReportSheet({ title }: { title: string }) {
  return (
    <div role="img" aria-label={title} className="border border-ink bg-[#fbfaf6] text-ink">
      <div className="flex items-baseline justify-between gap-4 border-b border-ink px-4 py-3">
        <div>
          <p className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-muted">Flight report</p>
          <p className="mt-1 font-display text-xl leading-tight">Yard patrol · North plant</p>
        </div>
        <p className="text-right font-mono text-[0.7rem] uppercase tracking-[0.12em] text-muted">
          18 min
          <br />
          62–80 m
        </p>
      </div>

      <div className="grid sm:grid-cols-[1.2fr_1fr]">
        <svg viewBox="0 0 300 180" className="block h-auto w-full border-b border-ink sm:border-b-0 sm:border-r">
          <rect width="300" height="180" fill="#e6e3d9" />
          <g stroke="#101311" strokeOpacity="0.18" fill="none">
            <rect x="20" y="24" width="90" height="52" />
            <rect x="140" y="20" width="60" height="38" />
            <circle cx="236" cy="48" r="20" />
            <rect x="26" y="112" width="70" height="44" />
            <rect x="200" y="118" width="80" height="40" />
          </g>
          <path d="M0 98H300M196 0V180" stroke="#101311" strokeOpacity="0.25" strokeWidth="6" fill="none" />
          <polygon points="8,8 292,8 292,172 8,172" fill="none" stroke="#101311" strokeDasharray="4 3" />
          <path
            d="M30 160 C 60 90, 90 60, 130 70 S 200 150, 240 120 S 280 40, 250 30 S 150 20, 120 110 S 70 150, 60 120"
            pathLength={1}
            className="hx-draw"
            fill="none"
            stroke="#101311"
            strokeWidth="2"
          />
          {PINS.map((p) => (
            <g key={`${p.x},${p.y}`} transform={`translate(${p.x} ${p.y})`}>
              <polygon
                points="0,-7 6,-3.5 6,3.5 0,7 -6,3.5 -6,-3.5"
                fill={p.tone === "vis" ? "#d4f53c" : "#e5484d"}
                stroke="#101311"
              />
            </g>
          ))}
        </svg>

        <table className="w-full self-start text-sm">
          <thead>
            <tr className="font-mono text-[0.7rem] uppercase tracking-[0.12em] text-muted">
              <th className="px-4 pb-1 pt-3 text-left font-normal">Event</th>
              <th className="px-2 pb-1 pt-3 text-right font-normal">Found</th>
              <th className="px-4 pb-1 pt-3 text-right font-normal">Confirmed</th>
            </tr>
          </thead>
          <tbody>
            {COUNTS.map((c) => (
              <tr key={c.name} className="border-t border-ink/15">
                <td className="px-4 py-2 leading-tight">{c.name}</td>
                <td className="px-2 py-2 text-right font-mono">{c.n}</td>
                <td className="px-4 py-2 text-right font-mono">{c.confirmed}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid grid-cols-3 gap-px border-t border-ink bg-ink">
        {EVIDENCE.map((e) => (
          <div key={e.label} className="bg-[#fbfaf6]">
            <svg viewBox={e.view} className="block aspect-square h-auto w-full">
              <SceneGround />
            </svg>
            <p className="flex items-center gap-1.5 px-2 py-1.5 font-mono text-[0.65rem] uppercase leading-tight tracking-[0.08em]">
              <span className={`inline-block size-1.5 shrink-0 ${e.tone === "vis" ? "bg-vis" : "bg-signal"}`} />
              <span className="truncate">{e.label}</span>
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}
