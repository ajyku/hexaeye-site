import { ImageResponse } from "next/og"

import { HexAperture, INK, PAPER, VIS } from "@/components/Logo"
import { SITE } from "@/content/site"

import { loadFont } from "./og-font"

// Link-preview card shared by the pages' opengraph-image.tsx files, generated at build time:
// paper, the logo and wordmark, a serif headline with the last words on a hi-vis highlight,
// and a mono strip with the address.
export const OG_SIZE = { width: 1200, height: 630 }

export async function ogCard({ lead, mark, strip = "PHYSICAL AI" }: { lead: string; mark: string; strip?: string }) {
  const [display, italic, sans, mono] = await Promise.all([
    loadFont("display"),
    loadFont("displayItalic"),
    loadFont("sans"),
    loadFont("mono"),
  ])
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: PAPER }}>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", padding: "64px 80px 0", color: INK }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <HexAperture size={76} accent />
          <div style={{ fontFamily: "Sans", fontSize: 54, letterSpacing: -1 }}>HexaEye</div>
        </div>
        <div
          style={{
            marginTop: 64,
            display: "flex",
            flexWrap: "wrap",
            fontFamily: "Display",
            fontSize: 92,
            lineHeight: 1,
            letterSpacing: -3,
          }}
        >
          <span>{lead}&nbsp;</span>
          <span style={{ fontFamily: "Italic", background: VIS, padding: "0 10px" }}>{mark}</span>
        </div>
      </div>
      <div
        style={{
          height: 84,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 80px",
          background: INK,
          color: PAPER,
          fontFamily: "Mono",
          fontSize: 26,
          letterSpacing: 2,
        }}
      >
        <div>{`${strip} · AIR AND GROUND`}</div>
        <div>{SITE.url.replace("https://", "").toUpperCase()}</div>
      </div>
    </div>,
    {
      ...OG_SIZE,
      fonts: [
        { name: "Display", data: display, weight: 500, style: "normal" },
        { name: "Italic", data: italic, weight: 500, style: "italic" },
        { name: "Sans", data: sans, weight: 600, style: "normal" },
        { name: "Mono", data: mono, weight: 500, style: "normal" },
      ],
    },
  )
}
