import { DAY, INK, type Palette, SIGNAL, VIS } from "./palette"

// A made-up industrial yard seen straight down, as a drone's wide camera would: roofs,
// roads, tanks, parked vehicles and people. Drawn, not filmed (docs/PLAN.md §4.4). The canvas
// is 960 × 540 (16:9). Parts are exported so other scenes reuse them; every part takes the
// palette, so the same yard can be shown by day or in thermal.

export const SCENE_W = 960
export const SCENE_H = 540

type P = { p?: Palette }

/** One worker from above: shoulders, then a head that is a helmet unless `bare`. */
export function Worker({
  x,
  y,
  rot = 0,
  bare = false,
  noVest = false,
  scale = 1,
  p = DAY,
}: P & { x: number; y: number; rot?: number; bare?: boolean; noVest?: boolean; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${scale})`}>
      <ellipse cx={1.5} cy={1.5} rx={6.5} ry={3.6} fill={p.shadow} opacity={0.6} />
      <ellipse rx={6.2} ry={3.3} fill={bare || noVest ? p.body : p.vest} />
      <circle r={3} fill={bare ? p.bare : p.helmet} />
    </g>
  )
}

export function LyingPerson({ x, y, rot = 0, p = DAY }: P & { x: number; y: number; rot?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <ellipse cx={2} cy={2} rx={13} ry={5} fill={p.shadow} opacity={0.6} />
      <ellipse rx={12} ry={4.6} fill={p.vest} />
      <circle cx={-12} cy={0} r={3.2} fill={p.helmet} />
    </g>
  )
}

export function Roof({
  x,
  y,
  w,
  h,
  ridges = 0,
  p = DAY,
}: P & { x: number; y: number; w: number; h: number; ridges?: number }) {
  const lines = Array.from({ length: ridges }, (_, i) => y + ((i + 1) * h) / (ridges + 1))
  return (
    <g>
      <rect x={x + 8} y={y + 8} width={w} height={h} fill={p.shadow} opacity={0.7} />
      <rect x={x} y={y} width={w} height={h} fill={p.roof} stroke={p.roofEdge} strokeWidth={2} />
      {lines.map((ly) => (
        <line key={ly} x1={x + 4} x2={x + w - 4} y1={ly} y2={ly} stroke={p.roofRidge} strokeWidth={2} />
      ))}
    </g>
  )
}

export function Tank({ cx, cy, r, p = DAY }: P & { cx: number; cy: number; r: number }) {
  return (
    <g>
      <circle cx={cx + 7} cy={cy + 7} r={r} fill={p.shadow} opacity={0.7} />
      <circle cx={cx} cy={cy} r={r} fill={p.tank} stroke={p.tankRing} strokeWidth={3} />
      <circle cx={cx} cy={cy} r={r * 0.62} fill="none" stroke={p.tankRing} strokeWidth={1.5} />
      <circle cx={cx} cy={cy} r={3} fill={p.tankRing} />
    </g>
  )
}

export function Car({
  x,
  y,
  rot = 0,
  w = 26,
  h = 13,
  p = DAY,
}: P & { x: number; y: number; rot?: number; w?: number; h?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <rect x={-w / 2 + 2} y={-h / 2 + 2} width={w} height={h} fill={p.shadow} opacity={0.6} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={2} fill={p.vehicle} />
      <rect x={-w / 2 + w * 0.3} y={-h / 2 + 2} width={w * 0.35} height={h - 4} fill={p.vehicleRoof} />
    </g>
  )
}

/** A truck from above, pointing along +x after `rot`. */
export function Truck({ x, y, rot = 0, p = DAY }: P & { x: number; y: number; rot?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <rect x={-36} y={-11} width={74} height={26} fill={p.shadow} opacity={0.6} />
      <rect x={-38} y={-13} width={56} height={26} fill={p.truck} />
      <rect x={20} y={-12} width={16} height={24} rx={2} fill={p.vehicle} />
    </g>
  )
}

export function TwoWheeler({ x, y, rot = 0, p = DAY }: P & { x: number; y: number; rot?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <rect x={-10} y={-2} width={22} height={6} fill={p.shadow} opacity={0.6} />
      <rect x={-11} y={-3.5} width={22} height={7} rx={3.5} fill={p.vehicle} />
      <circle cx={1} cy={0} r={3.2} fill={p.helmet} />
    </g>
  )
}

// The crowd: nine people standing close together.
export const CROWD: [number, number, number][] = [
  [452, 214, 10],
  [468, 206, -20],
  [484, 218, 40],
  [462, 228, 0],
  [478, 236, 70],
  [495, 230, -30],
  [447, 240, 20],
  [500, 212, 90],
  [470, 250, -50],
]

/** The yard itself, without boxes. `people` false leaves it empty (for scenes that add their own). */
export function SceneGround({ p = DAY, people = true }: P & { people?: boolean }) {
  return (
    <g>
      <rect width={SCENE_W} height={SCENE_H} fill={p.ground} />
      <rect x={0} y={0} width={360} height={290} fill={p.patch} />
      <rect x={650} y={360} width={310} height={180} fill={p.patchDark} />
      <rect x={660} y={0} width={300} height={290} fill={p.patchDark} />

      <rect x={0} y={296} width={SCENE_W} height={42} fill={p.road} />
      <line x1={0} x2={SCENE_W} y1={317} y2={317} stroke={p.roadLine} strokeWidth={2} strokeDasharray="18 16" />
      <rect x={598} y={0} width={42} height={SCENE_H} fill={p.road} />
      <line x1={619} x2={619} y1={0} y2={SCENE_H} stroke={p.roadLine} strokeWidth={2} strokeDasharray="18 16" />

      <line x1={0} x2={590} y1={288} y2={288} stroke={p.roofEdge} strokeWidth={4} />
      <line x1={0} x2={590} y1={281} y2={281} stroke={p.roofRidge} strokeWidth={2} />

      <Roof x={48} y={46} w={250} h={150} ridges={5} p={p} />
      <Roof x={362} y={40} w={180} h={104} ridges={3} p={p} />
      <Roof x={60} y={384} w={210} h={118} ridges={4} p={p} />
      <Roof x={684} y={392} w={236} h={110} ridges={4} p={p} />

      <Tank cx={748} cy={118} r={58} p={p} />
      <Tank cx={866} cy={92} r={40} p={p} />
      <Tank cx={872} cy={210} r={34} p={p} />

      <rect x={350} y={372} width={210} height={128} fill="none" stroke={p.roadLine} strokeWidth={1.5} />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <line key={i} x1={350 + i * 35} x2={350 + i * 35} y1={372} y2={410} stroke={p.roadLine} strokeWidth={1.5} />
      ))}
      <Car x={367} y={392} rot={90} p={p} />
      <Car x={437} y={392} rot={90} p={p} />
      <Car x={472} y={392} rot={90} p={p} />
      <Car x={542} y={392} rot={90} p={p} />
      <Car x={420} y={470} rot={0} w={44} h={18} p={p} />

      <Truck x={619} y={470} rot={-90} p={p} />

      {people ? (
        <>
          <TwoWheeler x={540} y={326} rot={-4} p={p} />
          {CROWD.map(([x, y, r]) => (
            <Worker key={`${x},${y}`} x={x} y={y} rot={r} p={p} />
          ))}
          <Worker x={318} y={250} rot={30} p={p} />
          <Worker x={700} y={226} rot={-20} bare p={p} />
          <Worker x={560} y={168} rot={60} p={p} />
          <Worker x={810} y={350} rot={0} noVest p={p} />
          <Worker x={206} y={236} rot={-12} p={p} />
        </>
      ) : null}
    </g>
  )
}

export type Box = {
  x: number
  y: number
  w: number
  h: number
  label: string
  tone: "vis" | "signal"
  delay?: number
}

/** A corner-tick detection box with a mono label; locks on when `animate`. */
export function DetectionBox({ b, animate = true, fontSize = 11 }: { b: Box; animate?: boolean; fontSize?: number }) {
  const colour = b.tone === "vis" ? VIS : SIGNAL
  const t = Math.min(10, b.w / 3)
  const labelW = b.label.length * fontSize * 0.63 + 10
  const labelH = fontSize + 5
  const above = b.y > labelH + 6
  return (
    <g
      className={animate ? "hx-lock" : undefined}
      style={animate ? ({ "--hx-delay": `${b.delay ?? 0}s` } as React.CSSProperties) : undefined}
    >
      <rect x={b.x} y={b.y} width={b.w} height={b.h} fill="none" stroke={colour} strokeWidth={1} opacity={0.6} />
      <path
        d={`M${b.x} ${b.y + t}V${b.y}H${b.x + t} M${b.x + b.w - t} ${b.y}H${b.x + b.w}V${b.y + t} M${b.x + b.w} ${b.y + b.h - t}V${b.y + b.h}H${b.x + b.w - t} M${b.x + t} ${b.y + b.h}H${b.x}V${b.y + b.h - t}`}
        fill="none"
        stroke={colour}
        strokeWidth={2.5}
      />
      <rect x={b.x} y={above ? b.y - labelH - 3 : b.y + b.h + 3} width={labelW} height={labelH} fill={colour} />
      <text
        x={b.x + 5}
        y={above ? b.y - 3 - labelH * 0.28 : b.y + b.h + 3 + labelH * 0.72}
        fill={b.tone === "vis" ? INK : "#ffffff"}
        fontSize={fontSize}
        fontWeight={500}
        letterSpacing={0.4}
        style={{ fontFamily: "var(--font-mono), ui-monospace, monospace" }}
      >
        {b.label}
      </text>
    </g>
  )
}

export const BOXES: Box[] = [
  { x: 432, y: 192, w: 84, h: 74, label: "CROWD · 9 · 34 s", tone: "vis", delay: 0.4 },
  { x: 794, y: 334, w: 32, h: 32, label: "VEST? · CHECK", tone: "signal", delay: 1.4 },
  { x: 684, y: 210, w: 32, h: 32, label: "HELMET? · CHECK", tone: "signal", delay: 2.4 },
  { x: 190, y: 220, w: 32, h: 32, label: "SHOES? · CHECK", tone: "signal", delay: 3.4 },
  { x: 302, y: 234, w: 32, h: 32, label: "PERSON", tone: "vis", delay: 4.2 },
]

/** The live view's boxes. */
export function SceneDetections({ animate = true }: { animate?: boolean }) {
  return (
    <g>
      {BOXES.map((b) => (
        <DetectionBox key={b.label + b.x} b={b} animate={animate} />
      ))}
    </g>
  )
}
