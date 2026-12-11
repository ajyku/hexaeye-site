import { Scene } from "@/components/scenes/signature"
import type { Solution } from "@/content/solutions"

// "What you get" (docs/PLAN.md §4.4): the three outputs every use case produces, drawn as
// product pieces: the alert, the evidence and the report line. Names and numbers are made up.

export function Outputs({ s }: { s: Solution }) {
  const event = s.flags[0] ?? s.name
  return (
    <div className="grid gap-px border border-ink bg-ink md:grid-cols-3">
      <div className="bg-night p-5 text-paper">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-paper/55">01 · Alert</p>
        <div className="mt-5 border border-paper/15 bg-ground p-4">
          <p className="flex items-center gap-2 font-mono text-[0.7rem] uppercase tracking-[0.12em] text-paper/60">
            <span aria-hidden className="hx-blink inline-block size-2 rounded-full bg-signal" />
            New event · 10:42
          </p>
          <p className="mt-2 text-lg font-semibold leading-tight">{event}</p>
          <p className="mt-1 font-mono text-[0.7rem] uppercase tracking-[0.1em] text-paper/55">Site 2 · Zone B</p>
          <div className="mt-4 flex gap-2 text-xs font-semibold">
            <span className="border border-vis bg-vis px-2.5 py-1.5 text-ink">Confirm</span>
            <span className="border border-paper/30 px-2.5 py-1.5">Dismiss</span>
          </div>
        </div>
        <p className="mt-4 text-sm text-paper/70">On screen and with sound, as it happens.</p>
      </div>

      <div className="bg-paper p-5">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">02 · Evidence</p>
        <div className="relative mt-5 aspect-[16/9] overflow-hidden border border-ink bg-ground">
          <Scene id={s.scene} title={`Evidence still: ${event}`} />
          <span className="absolute bottom-2 left-2 bg-night/85 px-2 py-1 font-mono text-[0.65rem] uppercase tracking-[0.1em] text-paper">
            ▶ Clip · 00:12
          </span>
        </div>
        <p className="mt-4 text-sm text-ink/70">A clip, a close-up, the time and the place on the map.</p>
      </div>

      <div className="bg-paper p-5">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">03 · Report</p>
        <table className="mt-5 w-full border border-ink text-sm">
          <tbody>
            {[
              [s.name, "Found", "Confirmed"],
              ["Site 1", "6", "5"],
              ["Site 2", "3", "3"],
              ["All sites", "9", "8"],
            ].map((row, i) => (
              <tr
                key={row[0]}
                className={i === 0 ? "bg-paper-deep font-mono text-[0.65rem] uppercase" : "border-t border-ink/15"}
              >
                <td className="px-3 py-2 leading-tight">{row[0]}</td>
                <td className="px-2 py-2 text-right font-mono">{row[1]}</td>
                <td className="px-3 py-2 text-right font-mono">{row[2]}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-4 text-sm text-ink/70">Counts, maps and evidence, as PDF or CSV.</p>
      </div>
    </div>
  )
}
