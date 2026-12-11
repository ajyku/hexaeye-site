// Colours for drawn scenes (docs/PLAN.md §4.4). "day" is the colour camera; "thermal" is an
// ironbow palette (black → purple → orange → white) in which people, engines and leaks glow.

export type Palette = {
  ground: string
  patch: string
  patchDark: string
  road: string
  roadLine: string
  roof: string
  roofEdge: string
  roofRidge: string
  tank: string
  tankRing: string
  vehicle: string
  vehicleRoof: string
  truck: string
  shadow: string
  body: string
  vest: string
  helmet: string
  bare: string
  panel: string
  panelLine: string
}

export const DAY: Palette = {
  ground: "#1b201d",
  patch: "#20261f",
  patchDark: "#161a18",
  road: "#2b312d",
  roadLine: "#4b524c",
  roof: "#323a34",
  roofEdge: "#424b44",
  roofRidge: "#3b443d",
  tank: "#38403a",
  tankRing: "#4a544c",
  vehicle: "#59615a",
  vehicleRoof: "#323a34",
  truck: "#6a716b",
  shadow: "#0f1311",
  body: "#d8d2c3",
  vest: "#e8743b",
  helmet: "#f2c94c",
  bare: "#7a6552",
  panel: "#24324a",
  panelLine: "#3b4a63",
}

export const THERMAL: Palette = {
  ground: "#140c24",
  patch: "#180f2c",
  patchDark: "#110a1f",
  road: "#1f1438",
  roadLine: "#33245a",
  roof: "#26183f",
  roofEdge: "#36235a",
  roofRidge: "#2e1d4c",
  tank: "#2f1d4d",
  tankRing: "#4a2c6e",
  vehicle: "#8c3a78",
  vehicleRoof: "#5e2a66",
  truck: "#7a3270",
  shadow: "#0a0614",
  body: "#ff9a3c",
  vest: "#ff9a3c",
  helmet: "#ffd27a",
  bare: "#fff1c4",
  panel: "#2a1a48",
  panelLine: "#3e2763",
}

// Overlay colours, the same on both palettes.
export const VIS = "#d4f53c"
export const SIGNAL = "#e5484d"
export const INK = "#101311"
export const HOT = ["#7a2a8c", "#d2453f", "#f28a2e", "#ffd36b", "#fff6d8"] as const
