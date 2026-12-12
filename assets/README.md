# Assets

## Fonts (`fonts/`)

Used only by the generated images (Open Graph cards and icons; `lib/og-font.ts`), so the build needs no network.
The page itself loads its fonts through `next/font/google`.

| File                            | Font                                   | Notes                             |
| ------------------------------- | -------------------------------------- | --------------------------------- |
| `Newsreader-Medium.ttf`         | Newsreader 500, optical size 72        | Static instance from Google Fonts |
| `Newsreader-MediumItalic.ttf`   | Newsreader 500 italic, optical size 72 | Static instance from Google Fonts |
| `SchibstedGrotesk-SemiBold.ttf` | Schibsted Grotesk 600                  | Static instance from Google Fonts |
| `JetBrainsMono-Medium.ttf`      | JetBrains Mono 500                     | Static instance from Google Fonts |

All are licensed under the SIL Open Font License 1.1, which allows bundling them.

## Images

There are no photographs or screenshots. Every product picture is drawn in SVG (`components/figures/`) of a
made-up site. Never add footage, frames or screenshots of a real customer site.

## Icons (`app/`)

| File             | What                                                                      |
| ---------------- | ------------------------------------------------------------------------- |
| `icon.svg`       | Browser tab icon: the small logo (`components/Logo.tsx`), hand-kept       |
| `favicon.ico`    | 16, 32 and 48 px of `icon.svg`, for browsers and crawlers that ask for it |
| `icon1.png`      | 96 px of `icon.svg`; search engines prefer a PNG of a multiple of 48 px   |
| `apple-icon.tsx` | Home-screen icon, generated at build time (`lib/icon-image.tsx`)          |

The blade lines in `icon.svg` are solid white (not cut out) so they show on dark browser tabs. `favicon.ico` and `icon1.png` are rendered from `icon.svg` (render at 512 px, then scale down). Re-make them
whenever the logo changes.
