import { ImageResponse } from "next/og"

import { HexAperture } from "@/components/Logo"

// Home-screen icon (apple-icon), also the small icon chat apps show beside a shared link.
// Those apps keep one image for every reader, light or dark, so the reverse logo sits on a
// rounded night square that reads on both.
export function hexaeyeIcon(px: number) {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#0e1110",
        borderRadius: Math.round(px * 0.22),
      }}
    >
      <HexAperture size={Math.round(px * 0.78)} variant="reverse" accent />
    </div>,
    { width: px, height: px },
  )
}
