// Geometry for the hexagon, the identity's only shape (docs/PLAN.md §2.1).
// Pointy-top hexagons: a vertex at the top, neighbours to the left and right.

const SQRT3 = Math.sqrt(3)

/** The six corners of a pointy-top hexagon with circumradius r, as an SVG points string. */
export function hexPoints(cx: number, cy: number, r: number): string {
  const pts: string[] = []
  for (let i = 0; i < 6; i++) {
    const a = (Math.PI / 180) * (60 * i - 90)
    pts.push(`${round(cx + r * Math.cos(a))},${round(cy + r * Math.sin(a))}`)
  }
  return pts.join(" ")
}

/** Centres of the six neighbours of a cell at (cx, cy), cells spaced for circumradius R. */
export function ringCentres(cx: number, cy: number, R: number): [number, number][] {
  const d = SQRT3 * R
  return [0, 60, 120, 180, 240, 300].map((deg) => {
    const a = (Math.PI / 180) * deg
    return [round(cx + d * Math.cos(a)), round(cy + d * Math.sin(a))]
  })
}

/** Centres of a pointy-top lattice of spacing R covering a width × height box. */
export function lattice(width: number, height: number, R: number): [number, number][] {
  const dx = SQRT3 * R
  const dy = 1.5 * R
  const cells: [number, number][] = []
  for (let row = -1; row * dy < height + dy; row++) {
    const offset = row % 2 === 0 ? 0 : dx / 2
    for (let x = -dx + offset; x < width + dx; x += dx) {
      cells.push([round(x), round(row * dy)])
    }
  }
  return cells
}

function round(n: number) {
  return Math.round(n * 100) / 100
}
