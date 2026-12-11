import { hexPoints, lattice } from "@/lib/hex"

import { DAY, HOT, INK, SIGNAL, THERMAL, VIS } from "./palette"
import {
  type Box,
  Car,
  DetectionBox,
  LyingPerson,
  Roof,
  SCENE_H,
  SCENE_W,
  SceneGround,
  Truck,
  TwoWheeler,
  Worker,
} from "./yard"

// One signature scene per use case (docs/PLAN.md §5.2), all drawn from the yard's parts.
// Made-up places; numbers on them are illustrative. Each scene is a complete <svg>.

export type SceneId =
  | "ppe"
  | "zones"
  | "person-down"
  | "fire"
  | "crowd"
  | "vehicles"
  | "stockpile"
  | "construction"
  | "inspection"
  | "perimeter"
  | "intrusion"
  | "leaks"
  | "ground"

const MONO = { fontFamily: "var(--font-mono), ui-monospace, monospace" }

type SceneProps = { title: string; crop?: string }

/** `crop` is a tighter viewBox for small tiles, so the action fills the frame. */
function Svg({ title, viewBox, crop, children }: SceneProps & { viewBox?: string; children: React.ReactNode }) {
  return (
    <svg
      viewBox={crop ?? viewBox ?? `0 0 ${SCENE_W} ${SCENE_H}`}
      role="img"
      aria-label={title}
      className="block h-auto w-full"
      preserveAspectRatio="xMidYMid slice"
    >
      {children}
    </svg>
  )
}

/** A dark read-out tile in a scene corner. */
function Readout({ x, y, lines, w = 220 }: { x: number; y: number; lines: string[]; w?: number }) {
  return (
    <g style={MONO}>
      <rect x={x} y={y} width={w} height={18 + lines.length * 18} fill={INK} opacity={0.86} />
      {lines.map((l, i) => (
        <text key={l} x={x + 12} y={y + 24 + i * 18} fill={i === 0 ? VIS : "#f1efe8"} fontSize={12} letterSpacing={0.6}>
          {l}
        </text>
      ))}
    </g>
  )
}

function boxes(list: Box[]) {
  return list.map((b, i) => <DetectionBox key={b.label + i} b={{ delay: 0.4 + i * 0.9, ...b }} />)
}

function HotSpot({ cx, cy, r, id }: { cx: number; cy: number; r: number; id: string }) {
  return (
    <>
      <defs>
        <radialGradient id={id}>
          <stop offset="0%" stopColor={HOT[4]} />
          <stop offset="30%" stopColor={HOT[3]} />
          <stop offset="60%" stopColor={HOT[2]} />
          <stop offset="85%" stopColor={HOT[1]} stopOpacity={0.6} />
          <stop offset="100%" stopColor={HOT[0]} stopOpacity={0} />
        </radialGradient>
      </defs>
      <circle cx={cx} cy={cy} r={r} fill={`url(#${id})`} />
    </>
  )
}

// ---- Safety -------------------------------------------------------------------------------

function Ppe({ title, crop }: SceneProps) {
  const people: [number, number, number, boolean][] = [
    [86, 120, 20, false],
    [168, 88, -10, false],
    [250, 152, 40, false],
    [332, 98, 70, true],
    [404, 178, -30, false],
    [140, 206, 0, false],
  ]
  return (
    <Svg title={title} crop={crop} viewBox="0 0 480 270">
      <rect width={480} height={270} fill={DAY.ground} />
      <rect x={0} y={232} width={480} height={38} fill={DAY.road} />
      {Array.from({ length: 16 }, (_, i) => (
        <path key={i} d={`M${i * 32} 232 l14 0 l-14 14 z`} fill={DAY.helmet} opacity={0.55} />
      ))}
      <rect x={0} y={20} width={480} height={10} fill={DAY.roofEdge} />
      <rect x={0} y={34} width={480} height={4} fill={DAY.roofRidge} />
      {people.map(([x, y, r, bare]) => (
        <Worker key={`${x},${y}`} x={x} y={y} rot={r} bare={bare} scale={3.4} />
      ))}
      {boxes(
        people.map(([x, y, , bare]) => ({
          x: x - 26,
          y: y - 26,
          w: 52,
          h: 52,
          label: bare ? "NO HELMET" : "HELMET · VEST",
          tone: bare ? "signal" : "vis",
        })),
      )}
    </Svg>
  )
}

function Zones({ title, crop }: SceneProps) {
  return (
    <Svg title={title} crop={crop}>
      <defs>
        <pattern id="hx-hatch" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="14" stroke={SIGNAL} strokeWidth="3" opacity="0.45" />
        </pattern>
      </defs>
      <SceneGround people={false} />
      <polygon points="660,14 946,14 946,282 660,282" fill="url(#hx-hatch)" stroke={SIGNAL} strokeWidth={2} />
      <text x={672} y={36} fill={SIGNAL} fontSize={13} letterSpacing={1} style={MONO}>
        ZONE 3 · NO ENTRY
      </text>
      <polyline
        points="470,250 540,246 600,240 650,232 700,226"
        fill="none"
        stroke={VIS}
        strokeWidth={2}
        strokeDasharray="4 6"
        className="hx-draw"
        pathLength={1}
      />
      <Worker x={700} y={226} rot={-20} />
      <Worker x={318} y={250} rot={30} />
      <Worker x={560} y={168} rot={60} />
      {boxes([{ x: 684, y: 210, w: 32, h: 32, label: "ENTRY · ZONE 3", tone: "signal" }])}
    </Svg>
  )
}

function PersonDown({ title, crop }: SceneProps) {
  return (
    <Svg title={title} crop={crop} viewBox="96 150 320 180">
      <SceneGround people={false} />
      <LyingPerson x={206} y={236} rot={-12} />
      <Worker x={318} y={250} rot={30} />
      {boxes([{ x: 184, y: 218, w: 46, h: 36, label: "STILL · 00:48", tone: "signal" }])}
      <g style={MONO}>
        <rect x={300} y={160} width={108} height={22} fill={INK} opacity={0.86} />
        <circle cx={312} cy={171} r={4} fill={SIGNAL} className="hx-blink" />
        <text x={322} y={175} fill="#f1efe8" fontSize={11}>
          CHECK NOW
        </text>
      </g>
    </Svg>
  )
}

function Fire({ title, crop }: SceneProps) {
  return (
    <Svg title={title} crop={crop}>
      <SceneGround p={THERMAL} people={false} />
      <rect x={20} y={262} width={570} height={14} fill={THERMAL.roofEdge} />
      {Array.from({ length: 19 }, (_, i) => (
        <rect key={i} x={26 + i * 30} y={264} width={4} height={10} fill={THERMAL.roofRidge} />
      ))}
      <HotSpot cx={428} cy={269} r={46} id="hx-fire-1" />
      <HotSpot cx={760} cy={118} r={20} id="hx-fire-2" />
      {boxes([
        { x: 396, y: 240, w: 64, h: 58, label: "HOT SPOT · CONVEYOR 2", tone: "signal" },
        { x: 742, y: 100, w: 36, h: 36, label: "WARM · TANK 1", tone: "vis" },
      ])}
      <Readout x={24} y={24} lines={["THERMAL", "MAX 186 °C", "ALERT ABOVE 90 °C"]} w={190} />
    </Svg>
  )
}

function Crowd({ title, crop }: SceneProps) {
  const cx = 474
  const cy = 228
  const cells = lattice(SCENE_W, SCENE_H, 22)
    .map(([x, y]) => ({ x, y, d: Math.hypot(x - cx, y - cy) }))
    .filter((c) => c.d < 130)
  const extra: [number, number, number][] = [
    [430, 196, 30],
    [512, 246, -10],
    [436, 262, 50],
    [520, 200, 80],
  ]
  return (
    <Svg title={title} crop={crop}>
      <SceneGround />
      {extra.map(([x, y, r]) => (
        <Worker key={`${x},${y}`} x={x} y={y} rot={r} />
      ))}
      {cells.map((c) => (
        <polygon
          key={`${c.x},${c.y}`}
          points={hexPoints(c.x, c.y, 20)}
          fill={VIS}
          opacity={Math.max(0, 0.5 * (1 - c.d / 130))}
        />
      ))}
      {boxes([{ x: 420, y: 180, w: 110, h: 96, label: "CROWD · 13 · 2 MIN", tone: "vis" }])}
      <Readout x={24} y={24} lines={["OCCUPANCY", "PEOPLE IN VIEW 22", "PEAK 13 WITHIN 10 m"]} />
    </Svg>
  )
}

// ---- Operations ---------------------------------------------------------------------------

function Vehicles({ title, crop }: SceneProps) {
  const trail = (d: string) => (
    <path d={d} fill="none" stroke={VIS} strokeWidth={2} strokeDasharray="3 7" opacity={0.7} />
  )
  return (
    <Svg title={title} crop={crop}>
      <SceneGround people={false} />
      {trail("M0 312 H120")}
      <Truck x={160} y={310} />
      {trail("M960 324 H560")}
      <Truck x={520} y={324} rot={180} />
      {trail("M612 540 V200")}
      <Truck x={612} y={160} rot={-90} />
      {trail("M300 318 H240")}
      <TwoWheeler x={320} y={318} />
      <Car x={760} y={312} />
      {boxes([
        { x: 118, y: 294, w: 80, h: 34, label: "TRUCK · 18 km/h", tone: "vis" },
        { x: 478, y: 308, w: 80, h: 34, label: "TRUCK", tone: "vis" },
        { x: 596, y: 118, w: 34, h: 80, label: "TRUCK · WRONG WAY", tone: "signal" },
        { x: 304, y: 308, w: 34, h: 22, label: "2W", tone: "vis" },
        { x: 742, y: 302, w: 36, h: 22, label: "CAR", tone: "vis" },
      ])}
      <Readout x={24} y={24} lines={["LAST HOUR", "TRUCK 42 · CAR 31", "TWO-WHEELER 8"]} w={200} />
    </Svg>
  )
}

function Stockpile({ title, crop }: SceneProps) {
  const rings = Array.from({ length: 8 }, (_, i) => {
    const r = 220 - i * 26
    const pts = Array.from({ length: 48 }, (_, k) => {
      const a = (k / 48) * Math.PI * 2
      const wobble = 1 + 0.08 * Math.sin(a * 3 + i) + 0.05 * Math.cos(a * 5 - i)
      return `${(470 + r * 1.35 * wobble * Math.cos(a)).toFixed(1)},${(280 + r * 0.82 * wobble * Math.sin(a)).toFixed(1)}`
    })
    return { pts: pts.join(" "), shade: 30 + i * 9 }
  })
  return (
    <Svg title={title} crop={crop}>
      <rect width={SCENE_W} height={SCENE_H} fill={DAY.ground} />
      {rings.map((r, i) => (
        <polygon
          key={i}
          points={r.pts}
          fill={`rgb(${r.shade} ${r.shade + 4} ${r.shade - 2})`}
          stroke="#6d736c"
          strokeWidth={1}
        />
      ))}
      <polygon points={rings[0]!.pts} fill="none" stroke={VIS} strokeWidth={2.5} className="hx-lock" />
      <rect x={0} y={60} width={300} height={12} fill={DAY.roofEdge} transform="rotate(12 0 60)" />
      <Readout x={680} y={24} lines={["STOCKPILE B", "VOLUME 8,620 m³", "+4% SINCE MONDAY"]} w={250} />
    </Svg>
  )
}

function Construction({ title, crop }: SceneProps) {
  const grid = (ox: number, done: number) => (
    <g>
      <rect x={ox} y={0} width={480} height={540} fill={DAY.ground} />
      <rect x={ox + 60} y={90} width={360} height={360} fill="none" stroke={DAY.roadLine} strokeDasharray="6 6" />
      {Array.from({ length: 16 }, (_, i) => {
        const col = i % 4
        const row = Math.floor(i / 4)
        return (
          <rect
            key={i}
            x={ox + 72 + col * 87}
            y={102 + row * 87}
            width={78}
            height={78}
            fill={i < done ? DAY.roof : "none"}
            stroke={i < done ? DAY.roofEdge : DAY.roadLine}
            strokeWidth={1.5}
          />
        )
      })}
      <Truck x={ox + 240} y={490} />
    </g>
  )
  return (
    <Svg title={title} crop={crop}>
      {grid(0, 6)}
      {grid(480, 10)}
      <line x1={480} y1={0} x2={480} y2={540} stroke="#f1efe8" strokeWidth={4} />
      <Readout x={16} y={16} lines={["WEEK 12", "6 OF 16 SLABS"]} w={150} />
      <Readout x={496} y={16} lines={["WEEK 16", "10 OF 16 SLABS · +4"]} w={210} />
      {boxes([
        { x: 480 + 72 + 2 * 87, y: 102 + 87, w: 165, h: 78, label: "NEW · B3–B4", tone: "vis" },
        { x: 480 + 72, y: 102 + 2 * 87, w: 165, h: 78, label: "NEW · C1–C2", tone: "vis" },
      ])}
    </Svg>
  )
}

function Inspection({ title, crop }: SceneProps) {
  const rows = 8
  const cols = 13
  return (
    <Svg title={title} crop={crop}>
      <rect width={SCENE_W} height={SCENE_H} fill={THERMAL.ground} />
      {Array.from({ length: rows * cols }, (_, i) => {
        const r = Math.floor(i / cols)
        const c = i % cols
        return (
          <rect
            key={i}
            x={40 + c * 68}
            y={40 + r * 58}
            width={62}
            height={44}
            fill={THERMAL.panel}
            stroke={THERMAL.panelLine}
            strokeWidth={1.5}
          />
        )
      })}
      <HotSpot cx={40 + 8 * 68 + 31} cy={40 + 2 * 58 + 22} r={30} id="hx-cell-1" />
      <HotSpot cx={40 + 3 * 68 + 31} cy={40 + 5 * 58 + 22} r={24} id="hx-cell-2" />
      {boxes([
        { x: 40 + 8 * 68 - 4, y: 40 + 2 * 58 - 4, w: 70, h: 52, label: "HOT CELL · R3 C9", tone: "signal" },
        { x: 40 + 3 * 68 - 4, y: 40 + 5 * 58 - 4, w: 70, h: 52, label: "HOT CELL · R6 C4", tone: "signal" },
      ])}
      <Readout x={700} y={470} lines={["ROW SCAN", "2 OF 104 PANELS FLAGGED"]} w={240} />
    </Svg>
  )
}

// ---- Security -----------------------------------------------------------------------------

function Fence({ points, p }: { points: [number, number][]; p: typeof THERMAL }) {
  const d = points.map(([x, y]) => `${x},${y}`).join(" ")
  return (
    <g>
      <polyline points={d} fill="none" stroke={p.roadLine} strokeWidth={3} />
      <polyline points={d} fill="none" stroke={p.roofEdge} strokeWidth={9} strokeDasharray="2 22" />
    </g>
  )
}

function Perimeter({ title, crop }: SceneProps) {
  return (
    <Svg title={title} crop={crop}>
      <SceneGround p={THERMAL} people={false} />
      <rect x={0} y={420} width={SCENE_W} height={120} fill={THERMAL.patchDark} />
      <Fence
        points={[
          [0, 410],
          [960, 380],
        ]}
        p={THERMAL}
      />
      <Worker x={470} y={440} rot={-70} p={THERMAL} />
      <Worker x={486} y={452} rot={-60} p={THERMAL} />
      <Worker x={210} y={250} rot={20} p={THERMAL} />
      {boxes([
        { x: 450, y: 420, w: 56, h: 52, label: "2 PEOPLE · OUTSIDE FENCE", tone: "signal" },
        { x: 194, y: 234, w: 32, h: 32, label: "GUARD", tone: "vis" },
      ])}
      <Readout x={24} y={24} lines={["NIGHT PATROL · 02:14", "THERMAL · FENCE 4"]} w={230} />
    </Svg>
  )
}

function Intrusion({ title, crop }: SceneProps) {
  return (
    <Svg title={title} crop={crop}>
      <SceneGround people={false} />
      <polygon
        points="20,20 940,20 940,520 20,520"
        fill="none"
        stroke={VIS}
        strokeWidth={2}
        strokeDasharray="10 8"
        opacity={0.8}
      />
      <Roof x={392} y={196} w={66} h={44} ridges={2} />
      <Roof x={176} y={214} w={40} h={30} ridges={1} />
      {boxes([
        { x: 384, y: 188, w: 82, h: 60, label: "NEW STRUCTURE", tone: "signal" },
        { x: 168, y: 206, w: 56, h: 46, label: "NEW · SINCE LAST FLIGHT", tone: "signal" },
      ])}
      <Readout x={700} y={470} lines={["BOUNDARY CHECK", "2 CHANGES SINCE 3 NOV"]} w={230} />
    </Svg>
  )
}

// ---- Environment --------------------------------------------------------------------------

function Leaks({ title, crop }: SceneProps) {
  const puffs: [number, number, number, number][] = [
    [430, 270, 22, 0.9],
    [452, 246, 28, 0.7],
    [480, 222, 34, 0.5],
    [514, 200, 40, 0.35],
    [552, 182, 46, 0.2],
  ]
  return (
    <Svg title={title} crop={crop}>
      <SceneGround p={THERMAL} people={false} />
      <rect x={0} y={262} width={600} height={10} fill={THERMAL.tankRing} />
      <rect x={0} y={280} width={600} height={10} fill={THERMAL.tankRing} />
      <rect x={424} y={258} width={10} height={36} fill={THERMAL.roofEdge} />
      <defs>
        <radialGradient id="hx-plume">
          <stop offset="0%" stopColor={HOT[3]} />
          <stop offset="55%" stopColor={HOT[1]} stopOpacity={0.7} />
          <stop offset="100%" stopColor={HOT[0]} stopOpacity={0} />
        </radialGradient>
      </defs>
      {puffs.map(([x, y, r, o]) => (
        <circle key={x} cx={x} cy={y} r={r} fill="url(#hx-plume)" opacity={o} />
      ))}
      {boxes([{ x: 404, y: 176, w: 200, h: 122, label: "PLUME · PIPE JOINT 14", tone: "signal" }])}
      <Readout x={24} y={24} lines={["PIPE RACK A", "THERMAL ANOMALY"]} w={190} />
    </Svg>
  )
}

// ---- Fixed camera (oblique) -----------------------------------------------------------------

function Standing({ x, y, s, bare = false }: { x: number; y: number; s: number; bare?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-7} y={-34} width={14} height={22} fill={DAY.vest} />
      <rect x={-6} y={-12} width={5} height={14} fill={DAY.roof} />
      <rect x={1} y={-12} width={5} height={14} fill={DAY.roof} />
      <circle cx={0} cy={-40} r={6} fill={bare ? DAY.bare : DAY.helmet} />
    </g>
  )
}

function Ground({ title, crop }: SceneProps) {
  return (
    <Svg title={title} crop={crop}>
      <rect width={SCENE_W} height={SCENE_H} fill="#262c28" />
      <rect width={SCENE_W} height={170} fill="#1b201d" />
      <polygon points="0,170 960,170 960,540 0,540" fill="#2b312d" />
      <polygon points="420,170 540,170 900,540 60,540" fill="#343b36" />
      <line x1={480} y1={170} x2={480} y2={540} stroke={DAY.roadLine} strokeWidth={3} strokeDasharray="20 18" />
      <rect x={30} y={40} width={260} height={150} fill={DAY.roof} />
      {Array.from({ length: 8 }, (_, i) => (
        <rect key={i} x={46 + (i % 4) * 60} y={60 + Math.floor(i / 4) * 60} width={40} height={34} fill="#1b201d" />
      ))}
      <rect x={660} y={70} width={260} height={120} fill={DAY.roof} />
      <rect x={720} y={110} width={80} height={80} fill="#1b201d" />
      <Standing x={300} y={420} s={2.4} />
      <Standing x={360} y={410} s={2.3} bare />
      <Standing x={640} y={300} s={1.5} />
      <Standing x={560} y={230} s={0.9} />
      <g transform="translate(700 400)">
        <rect x={-50} y={-60} width={100} height={60} fill={DAY.helmet} opacity={0.85} />
        <rect x={50} y={-90} width={10} height={90} fill={DAY.roofEdge} />
        <circle cx={-30} cy={4} r={12} fill={INK} />
        <circle cx={30} cy={4} r={12} fill={INK} />
      </g>
      {boxes([
        { x: 276, y: 306, w: 50, h: 120, label: "HELMET · VEST", tone: "vis" },
        { x: 336, y: 298, w: 50, h: 118, label: "NO HELMET", tone: "signal" },
        { x: 642, y: 300, w: 136, h: 120, label: "FORKLIFT · 2 m FROM PERSON", tone: "signal" },
        { x: 622, y: 224, w: 36, h: 80, label: "PERSON", tone: "vis" },
      ])}
      <Readout x={24} y={480} lines={["CAM 07 · GATE 2", "LIVE"]} w={170} />
    </Svg>
  )
}

const SCENES: Record<SceneId, (props: SceneProps) => React.ReactElement> = {
  ppe: Ppe,
  zones: Zones,
  "person-down": PersonDown,
  fire: Fire,
  crowd: Crowd,
  vehicles: Vehicles,
  stockpile: Stockpile,
  construction: Construction,
  inspection: Inspection,
  perimeter: Perimeter,
  intrusion: Intrusion,
  leaks: Leaks,
  ground: Ground,
}

/** Tile crops (16:9), centred on each scene's event. Scenes without one show whole. */
const TILE_CROPS: Partial<Record<SceneId, string>> = {
  zones: "440 0 520 292",
  crowd: "330 120 300 169",
  fire: "300 160 520 292",
  perimeter: "300 300 420 236",
  intrusion: "100 140 440 248",
  leaks: "300 140 400 225",
}

/** Render a scene by id; `tile` uses the scene's tighter crop. */
export function Scene({ id, title, tile = false }: { id: SceneId; title: string; tile?: boolean }) {
  const Component = SCENES[id]
  return <Component title={title} crop={tile ? TILE_CROPS[id] : undefined} />
}
