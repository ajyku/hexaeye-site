// Facts shared by every page. Everything here is public (docs/PLAN.md): no client names,
// sites, footage, prices or internal status, and no claims about where data is kept or
// about data-protection law (Ajay, Dec 12, 2026).

export const SITE = {
  // Canonical origin, no trailing slash (D4). www.hexaeye.com redirects here (Vercel domains).
  url: "https://hexaeye.com",
  name: "Hexaeye",
  line: "Physical AI for operations that never stop.",
  title: "Hexaeye: Physical AI for industrial safety and operations",
  shareTitle: "Hexaeye: Physical AI for operations that never stop",
  // ≤ 155 characters.
  description:
    "Hexaeye turns video from drones and fixed cameras into events, evidence and reports, for safety, operations and security on industrial sites.",
  // Contact address (D3, Ajay, Dec 12, 2026). Enquiries are sent here; shown in the privacy notice.
  email: "hello@infergent.com",
  company: "Infergent Labs",
  companyLegal: "Infergent Labs Private Limited",
  companyUrl: "https://infergent.com",
  privacyUrl: "/privacy",
} as const

export const NAV = [
  { label: "Solutions", href: "/solutions" },
  { label: "Industries", href: "/industries" },
  { label: "Platform", href: "/platform" },
  { label: "Partners", href: "/partners" },
  { label: "Company", href: "/company" },
] as const

export const DEMO_LABEL = "Talk to us"

export const FORMS_OFF_FALLBACK = {
  text: "Our contact form is paused for a moment. Write to us instead:",
  label: SITE.email,
  href: `mailto:${SITE.email}`,
} as const

export const FORM = {
  endpoint: "/api/contact",
  eyebrow: "Contact",
  heading: "Tell us about your site",
  thanksHeading: "Thank you",
  intro: "A few details, and we'll reply within two working days.",
  thanks: "Your message is on its way. We'll write back to the email address you gave.",
  fields: {
    name: { label: "Your name", max: 100 },
    email: { label: "Work email", max: 200 },
    organisation: { label: "Organisation", max: 150 },
    role: { label: "Role (optional)", max: 100 },
    phone: { label: "Phone (optional)", max: 30 },
    kind: { label: "You are" },
    message: { label: "What would you like to see? (optional)", max: 2000 },
  },
  kinds: [
    "Plant or site operator",
    "Enterprise or group",
    "Public sector",
    "Drone service provider",
    "System integrator",
    "Other",
  ],
  // The page or use case a request came from (D13): "<kind>:<slug>", lower case.
  sourceMax: 80,
  choose: "Choose…",
  consentBefore: "I agree that Hexaeye may use these details to reply to me, as described in the",
  consentLink: "privacy notice",
  submit: "Send",
  sending: "Sending…",
  close: "Close",
  errorGeneric: "We couldn't send your message. Please try again in a minute.",
} as const

export const CONTACT = {
  eyebrow: "Contact",
  heading: ["Show us your site.", "We'll show you what it sees."],
  text: "Tell us what you need to watch. The first demo runs on footage from a site like yours.",
} as const
