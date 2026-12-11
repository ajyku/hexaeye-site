import { readFile } from "node:fs/promises"
import { join } from "node:path"

// Fonts for images generated with next/og (Open Graph cards, icons), read from assets/fonts
// at build time so the build needs no network. Static instances from Google Fonts, SIL Open
// Font License 1.1 (assets/README.md). The page itself loads its fonts with next/font.
const FONTS = {
  display: "Newsreader-Medium.ttf",
  displayItalic: "Newsreader-MediumItalic.ttf",
  sans: "SchibstedGrotesk-SemiBold.ttf",
  mono: "JetBrainsMono-Medium.ttf",
} as const

export async function loadFont(name: keyof typeof FONTS): Promise<ArrayBuffer> {
  const buf = await readFile(join(process.cwd(), "assets/fonts", FONTS[name]))
  return buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength) as ArrayBuffer
}
