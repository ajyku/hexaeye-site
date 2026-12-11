import { hexPoints, lattice } from "@/lib/hex"

import { BOXES, SCENE_H, SCENE_W, SceneGround } from "@/components/scenes/yard"

// Home hero (docs/PLAN.md §2.1): the yard seen through a compound eye. Facets inside an
// ellipse show the scene through small paper gaps; facets around them are empty outlines,
// as if the eye went on. Facets where something was found light up in hi-vis, in turn.

const R = 50
const CELL = R - 2.5
const cx = SCENE_W / 2
const cy = SCENE_H / 2

function inside(x: number, y: number, rx: number, ry: number) {
  return ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1
}

// Only whole facets: a cell cut by the canvas edge would show a flat side.
const ALL = lattice(SCENE_W, SCENE_H, R).filter(
  ([x, y]) => y - CELL >= 0 && y + CELL <= SCENE_H && x - CELL >= 0 && x + CELL <= SCENE_W,
)
const SEEING = ALL.filter(([x, y]) => inside(x, y, 470, 268))
const OUTLINE = ALL.filter(([x, y]) => !inside(x, y, 470, 268) && inside(x, y, 620, 360))

function nearest([px, py]: [number, number]) {
  let best = SEEING[0]!
  let bestD = Infinity
  for (const c of SEEING) {
    const d = (c[0] - px) ** 2 + (c[1] - py) ** 2
    if (d < bestD) {
      bestD = d
      best = c
    }
  }
  return best
}

const LIT = BOXES.map((b) => ({ centre: nearest([b.x + b.w / 2, b.y + b.h / 2]), delay: b.delay, tone: b.tone }))

export function CompoundEye({ title }: { title: string }) {
  return (
    <svg viewBox={`0 0 ${SCENE_W} ${SCENE_H}`} role="img" aria-label={title} className="block h-auto w-full">
      <defs>
        <clipPath id="hx-facets">
          {SEEING.map(([x, y]) => (
            <polygon key={`${x},${y}`} points={hexPoints(x, y, CELL)} />
          ))}
        </clipPath>
      </defs>

      {OUTLINE.map(([x, y]) => (
        <polygon
          key={`${x},${y}`}
          points={hexPoints(x, y, CELL)}
          fill="none"
          stroke="var(--color-ink)"
          strokeOpacity={0.12}
        />
      ))}

      <g clipPath="url(#hx-facets)">
        <SceneGround />
      </g>

      {LIT.map(({ centre: [x, y], delay, tone }) => (
        <polygon
          key={`${x},${y}`}
          points={hexPoints(x, y, CELL - 1)}
          fill="none"
          stroke={tone === "vis" ? "#d4f53c" : "#e5484d"}
          strokeWidth={3}
          className="hx-lock"
          style={{ "--hx-delay": `${delay}s` } as React.CSSProperties}
        />
      ))}
    </svg>
  )
}
