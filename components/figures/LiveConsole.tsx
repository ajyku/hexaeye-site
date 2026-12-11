import { SCENE_H, SCENE_W, SceneDetections, SceneGround } from "@/components/scenes/yard"

const LIVE_ALERTS = [
  { kind: "Crowd gathering", detail: "9 people · 34 s", time: "00:12:41", tone: "vis" },
  { kind: "Helmet missing", detail: "check · 1 person", time: "00:12:37", tone: "signal" },
  { kind: "Vest missing", detail: "check · 1 person", time: "00:12:20", tone: "signal" },
  { kind: "Safety shoes missing", detail: "check · 1 person", time: "00:11:58", tone: "signal" },
] as const

// Air (Fly): a drawn live view in the spirit of the console (not a screenshot): the stream
// with boxes locking on, a telemetry strip and the alert list. Telemetry numbers are
// illustrative and match the drawing (straight down, wide camera).

export function LiveConsole({ title }: { title: string }) {
  return (
    <div className="bg-night text-paper">
      <div className="flex items-center justify-between gap-4 border-b border-paper/10 px-3 py-2 font-mono text-[0.7rem] uppercase tracking-[0.14em] sm:px-4">
        <span className="flex items-center gap-2">
          <span aria-hidden className="hx-blink inline-block size-2 rounded-full bg-signal" />
          Live · Yard patrol
        </span>
        <span className="text-paper/60">00:12:41</span>
      </div>

      <div className="grid lg:grid-cols-[1fr_15rem]">
        <div className="relative">
          <svg viewBox={`0 0 ${SCENE_W} ${SCENE_H}`} role="img" aria-label={title} className="block h-auto w-full">
            <SceneGround />
            <SceneDetections />
          </svg>
          <p className="absolute bottom-0 left-0 right-0 flex flex-wrap gap-x-4 bg-night/70 px-3 py-1.5 font-mono text-[0.7rem] uppercase tracking-[0.12em] text-paper/75 sm:px-4">
            <span>Alt 62 m</span>
            <span>Zoom 1.0×</span>
            <span>Gimbal −90°</span>
            <span className="hidden sm:inline">Hdg 214°</span>
            <span className="hidden sm:inline">Wide · RGB</span>
          </p>
        </div>

        <div className="border-t border-paper/10 lg:border-l lg:border-t-0" aria-hidden>
          <p className="px-3 pb-2 pt-3 font-mono text-[0.7rem] uppercase tracking-[0.14em] text-paper/50 sm:px-4">
            Alerts
          </p>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-1">
            {LIVE_ALERTS.map((a) => (
              <li key={a.kind} className="flex gap-3 border-t border-paper/10 px-3 py-2.5 sm:px-4">
                <span className={`mt-1 inline-block size-2 shrink-0 ${a.tone === "vis" ? "bg-vis" : "bg-signal"}`} />
                <span className="min-w-0">
                  <span className="block text-sm font-semibold leading-tight">{a.kind}</span>
                  <span className="mt-0.5 block font-mono text-[0.7rem] uppercase tracking-[0.1em] text-paper/55">
                    {a.detail} · {a.time}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
