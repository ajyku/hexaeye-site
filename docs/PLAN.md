# hexaeye.com — Website Plan (v3)

Dec 12, 2026 · Ajay Kumar · **Status: built; in review.**

v3 follows Ajay's review of v2 (Dec 12, 2026): Hexaeye is a **Physical AI platform** for any industry, not a drone tool. Use cases are generic outcomes, not today's specific detections. Pictures are drawn, as in v1. Copy is short.

This repository is public: no client names, sites, footage, prices or internal status in it.

## 1. Positioning

|                    |                                                                                                                                          |
| ------------------ | ---------------------------------------------------------------------------------------------------------------------------------------- |
| **Line**           | Physical AI for operations that never stop. (Ajay, Dec 12, 2026; replaces "the places people work" and "sites that never stop")          |
| **What it is**     | One vision AI platform that watches video from the air and the ground and turns it into events, evidence and reports a person can act on |
| **Vantage points** | **Air** (Fly: drones and docks) · **Ground** (fixed cameras) · **On-premise** (edge, for sites that keep video inside)                   |
| **Who buys**       | Enterprises and plants · public sector · drone service providers (DSPs) who resell it · system integrators                               |
| **What they buy**  | The platform (cloud or on-premise), or a **complete solution**: flying through partner DSPs, set-up, and models trained for their site   |
| **Model**          | Show the full range; build what customers ask for. Two labels: **Ready** and **Built for your site**                                     |

**Messaging pillars (trust):** a person decides on every event · cloud or on-premise · no face recognition · your drones and cameras or ours: we bring them when needed · models trained for your site.

**Not on the site (Ajay, Dec 12, 2026):** where data is stored or processed, data-protection law, privacy claims. These are covered during the engagement.

## 2. Review summary

| Source       | Take                                                                                                                                                                       | Leave                                                                                                     |
| ------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| **Pixroot**  | Breadth of use cases; hero naming industries; findings ticker; one page per use case, the same list in menu, home and index; proof down the home page; use-case blog posts | Service-company content (pilots, hire a team), thin text pages, fake case-study button, conflicting stats |
| **FlytBase** | Use-case and industry page layout: big visual, short blocks, related links; numbered flow                                                                                  | Hardware, docks, integrations, global stats                                                               |
| **Category** | "Physical AI" as the category term                                                                                                                                         | Dark video heroes, logo walls without customers, unexplained accuracy claims                              |

## 3. Decisions

| #   | Topic                         | Decision                                                                                                                                                                                                                                                                                                 |
| --- | ----------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| D1  | Name                          | **Hexaeye** in text; "HexaEye" in the logo                                                                                                                                                                                                                                                               |
| D2  | Operator (footer, legal page) | Infergent Labs Private Limited (default)                                                                                                                                                                                                                                                                 |
| D3  | Contact email                 | `hello@infergent.com` (Ajay, Dec 12, 2026): enquiries go there and it is the address in the privacy notice. Sender `noreply@hexaeye.com`; hexaeye.com must be verified in the Resend account of the key (Ajay, Dec 12, 2026)                                                                             |
| D4  | Canonical address             | `hexaeye.com`; `www` redirects (default)                                                                                                                                                                                                                                                                 |
| D5  | Use cases                     | 12 generic use cases in 4 groups (§5.2), labelled Ready or Built for your site                                                                                                                                                                                                                           |
| D6  | Industries                    | 8 (§5.3)                                                                                                                                                                                                                                                                                                 |
| D7  | Partners                      | DSPs and system integrators addressed openly                                                                                                                                                                                                                                                             |
| D8  | Proof                         | Case studies only when real and permitted; a slot waits on the home page                                                                                                                                                                                                                                 |
| D9  | Logo                          | Positive as main, line as display, reverse on dark (§4.3)                                                                                                                                                                                                                                                |
| D10 | Analytics, languages          | None; English only                                                                                                                                                                                                                                                                                       |
| D11 | Sign in                       | None on the site (Ajay, Dec 12, 2026): the console address is shared with customers after an enquiry                                                                                                                                                                                                     |
| D12 | Pictures                      | Drawn scenes and product outputs, no photographs (§4.4)                                                                                                                                                                                                                                                  |
| D13 | Enquiries                     | Each form carries the page it came from (use case, industry, partner), so requests show what to build next                                                                                                                                                                                               |
| D14 | Privacy notice                | A short, generic notice about the contact form at `/privacy` (what is collected, why, who receives it, how long it is kept, how to ask for access or deletion), linked from the footer and the form's consent line. It names no country or law (Ajay, Dec 12, 2026). No privacy messaging on other pages |

## 4. Design

UI/UX decisions are Claude's (Ajay, Dec 12, 2026), aligned with the v1 build.

### 4.1 Look (as v1)

- **Field sheet:** paper `#F1EFE8`, ink `#101311`, night `#0E1110`, sheet grid, hairlines, square corners, viewfinder ticks, numbered figure captions.
- **One accent:** hi-vis `#D4F53C`, as a fill behind ink text. Red `#E5484D` only inside figures.
- **Type:** Newsreader (headlines), Schibsted Grotesk (text), JetBrains Mono (labels).
- **New: thermal mode.** An ironbow palette (black → purple → orange → white) for night, heat and fire scenes, the second visual mode.
- **Not used:** gradients, glow, glass, rounded cards, emoji, icon grids, stock photos.

### 4.2 Short copy

| Element         | Limit                  |
| --------------- | ---------------------- |
| Hero headline   | ≤ 8 words              |
| Hero lead       | 1 sentence, ≤ 25 words |
| Section heading | ≤ 8 words              |
| Section text    | ≤ 2 sentences          |
| Tile or row     | ≤ 15 words             |
| FAQ answer      | ≤ 3 sentences          |

Drawings explain; words label. A use-case page is about 3 screens.

### 4.3 Logo

Ajay's hex-aperture logo, as a family:

| Version                         | Use                                                           | Why                                                            |
| ------------------------------- | ------------------------------------------------------------- | -------------------------------------------------------------- |
| **Positive (solid disc), main** | Header, favicon, icons, partner co-branding, anything ≤ 48 px | Reads at every size and on any background                      |
| **Line, display**               | Hero mark, link-preview cards, print and merchandise, ≥ 96 px | Fits the hairline style; its fine strokes only show when large |
| **Reverse**                     | Footer and dark bands                                         |                                                                |

- Drawn as SVG in `components/Logo.tsx`, from Ajay's source file if he has one.
- At ≤ 32 px the blades are drawn thicker, so the mark doesn't read as a hex nut.
- The pupil dot is hi-vis on the site; monochrome everywhere else.
- Before launch: trademark search, classes 9 and 42 (Ajay).

### 4.4 Pictures: a drawn visual system

One drawing engine, many scenes, the same style as v1's live view and report:

- **Scene parts:** yard, roofs, roads, tanks, conveyors, panels, towers, stockpiles, people, vehicles.
- **Views:** top-down (drone), oblique (fixed camera), thermal.
- **Overlays:** corner-tick boxes, zones, tracks, counts, heat.
- **One signature scene per use case** (§5.2).
- **Product outputs reused everywhere:** alert card, map pin with time, report extract, count chart, timeline. They show what the product produces, without photographs.
- **Motion:** CSS only. Boxes lock on, counts tick, paths draw. Off under reduced motion.
- Our own footage replaces drawings only where it adds proof.

## 5. Site map and pages

```
/                          Home
/solutions                 Use cases index, by group
/solutions/<slug>          12 use-case pages
/industries                Industries index
/industries/<slug>         8 industry pages
/platform                  Air · Ground · On-premise; how it works
/partners                  DSPs and system integrators
/company                   About Hexaeye, principles
/contact                   Contact (the dialog also opens everywhere)
/privacy                   Form notice (footer only)
/notes                     Articles, later
```

`/fly` (v1) redirects to `/platform#air`.

**Header:** logo · Solutions (mega menu by group) · Industries (menu) · Platform · Partners · Company · **Talk to us** (the one action label, Ajay, Dec 12, 2026; Partners uses "Become a partner").

**Footer:** the same lists, contact, Privacy, ©.

### 5.1 Home

| #   | Section             | Content                                                                                                                                                                                               |
| --- | ------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Hero                | "Physical AI for operations that never stop." · "From the air and the ground: events found, checked by a person, reported." · Talk to us · Explore solutions · compound-eye figure with the line logo |
| 2   | Findings ticker     | Events scrolling across industries: "Helmet missing · Gate 3 — Hot spot · Conveyor 2 — Truck in no-go zone — Crowd · 9 people …"                                                                      |
| 3   | Solutions           | 4 groups × their use cases: a tile per use case with a scene crop, name, one line and label (Pixroot breadth)                                                                                         |
| 4   | Air and ground      | Live view figure (air) next to an oblique camera figure (ground); one line each                                                                                                                       |
| 5   | How it works        | See → Detect → Decide → Report                                                                                                                                                                        |
| 6   | Industries          | 8 tiles                                                                                                                                                                                               |
| 7   | Built for your site | "Don't see your problem? We train for it." → contact (the build-on-request model)                                                                                                                     |
| 8   | Partners            | Hi-vis band for DSPs and system integrators                                                                                                                                                           |
| 9   | Proof slot          | Hidden until a real case study                                                                                                                                                                        |
| 10  | Contact             |                                                                                                                                                                                                       |

### 5.2 Solutions (12)

| Group       | Use case                      | Label                 | Signature scene                                            |
| ----------- | ----------------------------- | --------------------- | ---------------------------------------------------------- |
| Safety      | PPE compliance                | Ready (helmets first) | Close crop: helmets boxed, one bare head in red            |
| Safety      | Restricted and danger zones   | Ready                 | Map with a red zone, one track crossing it                 |
| Safety      | Person down                   | Built for your site   | One person lying, a timer counting                         |
| Safety      | Fire, smoke and hot spots     | Built for your site   | Thermal yard, hot patch on a conveyor                      |
| Safety      | Crowd and occupancy           | Ready                 | Hex heat-map over a yard, a count                          |
| Operations  | Vehicle and traffic movement  | Ready                 | Trucks with trails, a count by class                       |
| Operations  | Stockpile and material volume | Built for your site   | Contour lines, a volume read-out                           |
| Operations  | Construction progress         | Built for your site   | Same site at two dates, changes outlined                   |
| Operations  | Asset inspection              | Built for your site   | Solar rows with two hot cells; a tower with an anomaly box |
| Security    | Perimeter and night patrol    | Built for your site   | Thermal fence line, a person boxed at night                |
| Security    | Intrusion and encroachment    | Built for your site   | Boundary line, new structure outlined                      |
| Environment | Leaks, spills and emissions   | Built for your site   | Thermal plume from a pipe joint                            |

Vantage points and camera types that are not standard yet are offered "on request" (Ajay, Dec 12, 2026). The air product is named "Fly" alone, never "Hexaeye Fly". The contact band reads "Show us your site. / We'll show you what it sees."; the fly story stays on the Company page. The labels are not shown on tiles or in menus (only an arrow); each solution page states it once in "How it sees". "Ready" means the platform does it today; Claude checks each against the platform before the label goes live. "Built for your site" means we train or configure it for the customer.

**Use-case page (FlytBase-like, short):**

1. Hero: group, name, label, one line, large signature scene
2. What it flags: 3 items
3. How it sees: air, ground or both, with the conditions in one line
4. What you get: alert, evidence, report (shared output figures)
5. Industries: links
6. FAQ: 3
7. "Talk to us about <use case>": the enquiry is tagged with it (D13)

### 5.3 Industries (8)

Steel and metals · Power and utilities · Oil, gas and refineries · Mining · Construction and infrastructure · Ports and logistics · Railways · Cities and public events.

**Industry page:**

1. Hero: industry, one line, a scene
2. Typical risks: 4 short rows
3. Solutions for it: tiles
4. How it runs: air, ground or both, in 3 steps
5. Contact, tagged with the industry

### 5.4 Platform

| Section            | Content                                                               |
| ------------------ | --------------------------------------------------------------------- |
| Air                | Fly: drones live or after the flight (live view figure)               |
| Ground             | Fixed cameras (oblique figure)                                        |
| On-premise         | The same platform inside the customer's network                       |
| How it works       | See → Detect → Decide → Report                                        |
| Review and reports | v1 report figure                                                      |
| Zones and rules    | Per site, per zone                                                    |
| Your brand         | Logo and colours, many client organisations                           |
| Principles         | A person decides · no face recognition · models trained for your site |

### 5.5 Partners

| Section                  | Content                                                        |
| ------------------------ | -------------------------------------------------------------- |
| For DSPs                 | Sell analytics, not only footage; the console under your brand |
| For system integrators   | Add vision AI to your projects; cloud or on-premise            |
| How a partnership starts | 3 steps                                                        |
| Contact                  | Tagged "partner"                                               |

### 5.6 Company, Contact, Privacy

- **Company:** what Hexaeye is, the name (compound eye), principles, operator. Short.
- **Contact:** form plus "what happens next" in 3 steps.
- **Privacy:** a short, generic notice about the contact form only; no country or law named (D14).

## 6. Technology

As v1: Next.js 16, React 19, TypeScript strict, Tailwind 4, static pages, contact through Resend with Upstash rate limiting, `next/og`, JSON-LD, sitemap, CI, Vercel.

- Solutions and industries are data (`content/solutions.ts`, `content/industries.ts`); one template each (`generateStaticParams`). A new use case is a data entry plus a scene.
- Scenes are composed from shared SVG parts (`components/scenes/`), with day and thermal palettes.
- Menus use `<details>` and CSS; the client components are the contact dialog, the contact form and the menu closer.
- The contact form sends a hidden `source` field (page and use case); the email subject includes it.

## 7. What changes from the v1 build

| v1                                         | v3                                                         |
| ------------------------------------------ | ---------------------------------------------------------- |
| Platform plus Fly page                     | Solutions, industries, platform, partners                  |
| Drone-specific detections                  | 12 generic use cases in 4 groups                           |
| Seven-cell hex mark                        | Ajay's logo family                                         |
| Data-residency and privacy points on pages | Removed                                                    |
| Long copy                                  | §4.2 limits                                                |
| Kept                                       | Tokens, fonts, figures, contact dialog and API, SEO set-up |

## 8. Build steps (after approval)

Steps 1–8 built on Dec 12, 2026; step 9 (review) is next.

| #   | Step                                                                                              |
| --- | ------------------------------------------------------------------------------------------------- |
| 1   | Logo family; icons and Open Graph cards                                                           |
| 2   | Scene engine: parts, day and thermal palettes, output figures                                     |
| 3   | Data, templates, header mega menu, footer; enquiry tagging                                        |
| 4   | Home                                                                                              |
| 5   | Solutions index and 12 pages (scenes one by one)                                                  |
| 6   | Industries index and 8 pages                                                                      |
| 7   | Platform, Partners, Company, Contact; `/fly` redirect; privacy rewritten as a generic form notice |
| 8   | Copy pass to §4.2; typecheck, lint, build, desktop and phone screenshots                          |
| 9   | Ajay's review rounds                                                                              |
| 10  | Launch: Vercel, DNS in Route 53 (not touching `fly.*`), environment variables, Search Console     |

## 9. SEO content (approved and built Dec 12, 2026)

Ajay's changes to the samples: PPE works from drones and CCTV, as written; reports stay generic (no daily or per-shift reports are promised); mining leads with drones, and customers' own drones are named without saying we support them. Rate limiting through Upstash is on hold: the code stays, and without its keys it falls back to a per-server limit.

The technical base is in place: a title, description, canonical address and sharing card on each page; sitemap and robots; static HTML; and structured data for the organisation, the website, the platform and the solution FAQs. What is missing is **text**: a solution page has about 120 words and an industry page about 80, and the words people search for ("PPE detection", "drone analytics", "CCTV analytics") are rarely used. Search engines and AI answers rank and quote text, not drawings.

**Rule:** the look and the hero stay as they are. New text goes lower on the page, in plain sentences, and states only what the platform does today. Planned items are written "on request" (§5.2).

### 9.1 What changes

| Page                | Change                                                                                                                                                                                                         |
| ------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Solution pages (12) | An **About** section before the questions: a heading and two short paragraphs, 100–150 words in total. Two more FAQ entries, each answer ≤ 2 sentences. A title and description that use the main search term. |
| Industry pages (8)  | An **About** paragraph under the hero, 60–90 words. Two FAQ entries. FAQ structured data.                                                                                                                      |
| Platform            | One plain line under the title naming the common terms: drone video analytics, CCTV and IP camera analytics, computer vision for industrial sites.                                                             |
| Home                | No change.                                                                                                                                                                                                     |
| All inner pages     | Breadcrumb structured data (Home › Solutions › PPE compliance).                                                                                                                                                |
| §4.2 limits         | Section text stays ≤ 2 sentences, except the About section (≤ 150 words, two paragraphs).                                                                                                                      |

### 9.2 Main search terms

One main term per solution in the title and description; the others appear once in the About text.

| Solution                      | Main term                        | Also                                            |
| ----------------------------- | -------------------------------- | ----------------------------------------------- |
| PPE compliance                | PPE detection                    | hard hat detection, safety vest detection       |
| Restricted and danger zones   | restricted area monitoring       | danger zone alerts, geofencing                  |
| Person down                   | man down detection               | lone worker safety                              |
| Fire, smoke and hot spots     | fire and smoke detection         | thermal hot spot detection                      |
| Crowd and occupancy           | crowd monitoring                 | people counting, occupancy                      |
| Vehicle and traffic movement  | vehicle detection and counting   | site traffic monitoring                         |
| Stockpile and material volume | stockpile volume measurement     | drone stockpile survey                          |
| Construction progress         | construction progress monitoring | drone site progress                             |
| Asset inspection              | drone inspection                 | solar thermal inspection, power line inspection |
| Perimeter and night patrol    | perimeter security               | night drone patrol, intrusion detection         |
| Intrusion and encroachment    | encroachment detection           | right-of-way monitoring, change detection       |
| Leaks, spills and emissions   | gas leak detection               | optical gas imaging, spill detection            |

Title pattern: `<Name>: <main term> from drones and cameras | Hexaeye`, ≤ 60 characters where it fits; otherwise `<Main term> | Hexaeye`.

### 9.3 Sample: PPE compliance

**Title:** PPE detection from drones and cameras | Hexaeye
**Description:** Hexaeye checks hard hats and hi-vis vests on every person in view, from drone and camera video. Each event goes to a person to confirm.

**About (heading: "PPE detection, checked by a person.")**

> Hexaeye checks personal protective equipment on every person a drone or camera sees. It looks for hard hats first, then hi-vis vests, and raises an event with a close-up, the time and the place on the site map. A safety officer confirms or dismisses each one, so reports count only what a person has checked.
>
> From the air, it works live during a patrol flight or on a recording uploaded after landing; the drone needs to pass low or zoom in. On fixed CCTV and IP cameras it is set up on request. Models are tuned on footage from your site, so they learn your uniforms, colours and equipment.

(116 words)

**Two more questions**

- _Does it work on our existing CCTV?_ Fixed cameras are set up on request. A camera needs a clear view of where people work.
- _What does a PPE report show?_ Events per site and per day, how many were confirmed, and the evidence for each. Reports open in the browser and export as CSV or PDF.

### 9.4 Sample: Mining

**Title:** Mining: drone and camera analytics for safety | Hexaeye
**Description:** Drone and camera video analytics for mines and quarries: people and vehicles in restricted zones, crowds, stockpiles and fires, with evidence.

**About (under the hero, no heading)**

> Hexaeye brings drone and camera video analytics to open-pit mines, quarries and processing plants. A patrol flight covers pits, haul roads and stockpiles, and the platform flags people and vehicles inside restricted zones, missing PPE and crowds at shift change. Stockpile volumes and fires on belts are set up for your site. Every event has a clip, a time and a place on the mine map, and a supervisor confirms it before it reaches a report.

(78 words)

**Two questions**

- _Can a drone cover a whole pit?_ Yes. A patrol flight covers the pit and haul roads in sections, and the video is analysed with the drone's position.
- _Do we need new drones or cameras?_ No. Use your own, or we bring them.

### 9.5 After launch

1. Add hexaeye.com to Google Search Console and Bing Webmaster Tools; submit the sitemap.
2. After 4–6 weeks, check which searches bring visitors and which pages are shown but not clicked; adjust titles and About text.
3. Each new use case gets its About text and FAQ when it is added (§6).

### 9.6 Build steps (after approval)

1. Data: `about`, `faq` additions, `searchTitle` and `searchDescription` for each solution; `about` and `faq` for each industry.
2. Templates: About section on solution and industry pages; FAQ structured data on industry pages; breadcrumb structured data on all inner pages; the Platform terms line.
3. Copy for all 12 solutions and 8 industries in the style of §9.3–9.4, checked against what the platform does today.
4. Typecheck, lint, build; desktop and phone screenshots; Ajay's review.
