// Copy for the home, platform, partners, company and contact pages. Short by rule
// (docs/PLAN.md §4.2): headline ≤ 8 words, section text ≤ 2 sentences, tiles ≤ 15 words.

export const HOME = {
  eyebrow: "Physical AI · vision analytics",
  title: ["Physical AI for", "operations that never\u00a0stop."],
  lead: "From the air and the ground: events found, checked by a person, reported.",
  figure: "Fig. 01 — A site seen through many facets",
  figureAlt:
    "Drawing of an industrial site from above, seen through a honeycomb of hexagonal facets; some facets are outlined where Hexaeye found people, a crowd and a vehicle.",
  ticker: [
    "Helmet missing · Gate 3",
    "Hot spot · Conveyor 2",
    "Truck in no-go zone · Yard B",
    "Crowd · 13 people · 2 min",
    "Safety shoes missing · Bay 4",
    "Hot cell · Solar row 3",
    "Two people outside fence · 02:14",
    "Plume · Pipe joint 14",
    "New structure · Corridor km 12",
    "Stockpile B · 8,620 m³",
  ],
  solutions: { eyebrow: "Solutions", heading: "Twelve ways to see a site." },
  sources: {
    eyebrow: "Air and ground",
    heading: "From above, and from the fence.",
    air: { title: "Air", text: "Drones stream live or upload after landing." },
    ground: { title: "Ground", text: "Fixed cameras can follow the same rules." },
  },
  steps: {
    eyebrow: "How it works",
    heading: "See. Detect. Decide. Report.",
    items: [
      { title: "See", text: "Video from drones and cameras, live or recorded." },
      { title: "Detect", text: "Models trained for your view find what matters." },
      { title: "Decide", text: "A person confirms or dismisses each event." },
      { title: "Report", text: "Evidence, maps and counts, ready to share." },
    ],
  },
  industries: { eyebrow: "Industries", heading: "Built for heavy, busy sites." },
  custom: {
    eyebrow: "Built for your site",
    heading: "Don't see your problem? We'll train for it.",
    text: "Every site is different. Show us what you need to watch, and we'll build it on your footage.",
  },
  partners: {
    eyebrow: "Partners",
    heading: "Fly it, install it, sell it under your name.",
    text: "Drone service providers and system integrators deliver Hexaeye to their own clients.",
  },
} as const

export const PLATFORM = {
  eyebrow: "Platform",
  title: ["One platform.", "Every vantage point."],
  lead: "The same detections, rules and reports, whether the video comes from a drone, a fixed camera or your own servers.",
  // The common names for what the platform does, for readers and search (docs/PLAN.md §9).
  terms:
    "Drone video analytics, CCTV and IP camera analytics, and computer vision for industrial sites, in one console.",
  vantages: [
    {
      id: "air",
      name: "Air",
      product: "Fly",
      text: "Drones stream live during the flight, or upload the recording after landing.",
      points: ["Live view in the browser", "Position and zoom from the video", "Colour cameras; thermal on request"],
    },
    {
      id: "ground",
      name: "Ground",
      product: "Fixed cameras · on request",
      text: "Cameras and recorders you already have, or ones we install, set up on request.",
      points: ["Standard IP cameras", "Rules per camera and zone", "The same review and reports"],
    },
    {
      id: "on-premise",
      name: "On-premise",
      product: "Inside your network · on request",
      text: "The platform can run on your servers when video must stay on site.",
      points: ["The same console", "On your hardware", "Updates on your schedule"],
    },
  ],
  liveFigure: "Fig. 01 — Live view from a drone",
  liveAlt:
    "Drawing of a live drone view over an industrial yard, with boxes around a crowd, a person without a helmet, a person without a vest and a person to check for safety shoes, and an alert list beside it.",
  groundFigure: "Fig. 02 — A fixed camera at a gate",
  review: {
    eyebrow: "Decide and report",
    heading: "Nothing reaches a report unchecked.",
    text: "Each event comes with a clip, a close-up, a time and a place. A person confirms it or dismisses it with a reason.",
    figure: "Fig. 03 — A report, ready to share",
  },
  features: {
    eyebrow: "In the console",
    heading: "Everything a site team needs.",
    items: [
      { title: "Zones and rules", text: "Draw zones on the site map and set what alerts where." },
      { title: "Live alerts", text: "On screen, with sound, while the video is still running." },
      { title: "Review", text: "Confirm or dismiss with a reason; dismissals improve the models." },
      { title: "Reports", text: "Maps, counts and evidence, as PDF and CSV." },
      { title: "Many sites, many clients", text: "Each organisation sees only its own sites." },
      { title: "Your brand", text: "Your name, logo and colours on the console." },
    ],
  },
  principles: {
    eyebrow: "Principles",
    heading: "What we hold to.",
    items: [
      { title: "A person decides", text: "Hexaeye flags; people judge. Never an automatic verdict." },
      { title: "No face recognition", text: "It looks for situations, not identities." },
      { title: "Your equipment or ours", text: "Use your drones and cameras, or we bring them." },
      { title: "Trained for your site", text: "Models are tuned on your footage, not a generic demo." },
      { title: "Cloud or on-premise", text: "Run it with us, or inside your own network." },
    ],
  },
} as const

export const PARTNERS = {
  eyebrow: "Partners",
  title: ["Your clients.", "Your brand.", "Our eyes."],
  lead: "Add vision AI to the work you already deliver.",
  kinds: [
    {
      who: "Drone service providers",
      line: "Sell analytics, not only footage.",
      points: ["Live and post-flight analysis", "A console under your brand", "Accounts for each of your clients"],
    },
    {
      who: "System integrators",
      line: "Add vision AI to your camera projects.",
      points: ["Standard IP cameras", "Cloud or on-premise", "Models trained for each site"],
    },
  ],
  steps: {
    eyebrow: "How it starts",
    heading: "From first call to first client.",
    items: [
      { title: "Talk", text: "Tell us about your clients and the sites you serve." },
      { title: "Pilot", text: "We run Hexaeye on one of your client sites with you." },
      { title: "Grow", text: "You sell it under your name; we keep improving the models." },
    ],
  },
} as const

export const COMPANY = {
  eyebrow: "Company",
  title: ["We build the eyes", "for physical work."],
  name: {
    eyebrow: "The name",
    heading: "A fly sees through thousands of facets.",
    text: "Each facet of a compound eye sees a small part; together they see everything. Hexaeye works the same way: one platform, many vantage points.",
  },
} as const

export const CONTACT_PAGE = {
  eyebrow: "Contact",
  title: ["Tell us what", "you need to watch."],
  lead: "We reply within two working days.",
  next: {
    heading: "What happens next",
    items: [
      { title: "A short call", text: "About your site, your risks and your video." },
      { title: "A demo", text: "The use cases you care about, on footage from a site like yours." },
      { title: "A pilot", text: "Hexaeye on your site, with results reviewed together." },
    ],
  },
} as const
