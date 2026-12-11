import { NextRequest, NextResponse } from "next/server"
import { Resend } from "resend"

import { FORM, SITE } from "@/content/site"
import { isRateLimited } from "@/lib/rate-limit"

// POST /api/contact — the contact form.
// What this collects, where it goes and what it keeps must match app/privacy/page.tsx:
// the message is emailed to HEXAEYE_LEADS_TO and nothing is stored. The only state is the
// one-hour IP counter in the rate limiter. No automatic email goes to the visitor: anyone
// could type someone else's address.

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const MIN_FILL_MS = 3000 // faster than a person can fill the form: treat as a bot

type Outcome = "sent" | "invalid" | "honeypot" | "too_fast" | "rate_limited" | "send_failed" | "not_configured"

// One line per request, no personal data.
function log(outcome: Outcome) {
  console.log(JSON.stringify({ event: "hexaeye_contact", outcome }))
}

function clientIp(req: NextRequest): string {
  const forwardedFor = req.headers.get("x-forwarded-for")
  if (forwardedFor) return forwardedFor.split(",")[0]!.trim()
  return req.headers.get("x-real-ip") ?? "unknown"
}

function field(form: FormData, name: string, max: number) {
  const value = String(form.get(name) ?? "").trim()
  return value.length > max ? null : value
}

function choice(form: FormData, name: string, allowed: readonly string[]) {
  const value = String(form.get(name) ?? "")
  return value === "" || allowed.includes(value) ? value : null
}

// Where the request came from (docs/PLAN.md D13), e.g. "solution:ppe-compliance" or
// "page:/industries/mining". Set by our own page, but still checked: short, plain characters.
const SOURCE_RE = /^[a-z]+:[a-z0-9/_-]*$/

function sourceOf(form: FormData) {
  const value = String(form.get("source") ?? "")
  if (value === "") return ""
  return value.length <= FORM.sourceMax && SOURCE_RE.test(value) ? value : null
}

function oneLine(value: string) {
  return value.replace(/[\r\n]+/g, " ")
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;")
}

export async function POST(req: NextRequest) {
  if (await isRateLimited(clientIp(req))) {
    log("rate_limited")
    return NextResponse.json(
      { error: "Too many messages from your network. Please try again in an hour." },
      { status: 429 },
    )
  }

  let form: FormData
  try {
    form = await req.formData()
  } catch {
    log("invalid")
    return NextResponse.json({ error: "Invalid form data." }, { status: 400 })
  }

  // Bots: answer as if it worked, send nothing.
  if (form.get("hp_field")) {
    log("honeypot")
    return NextResponse.json({ ok: true })
  }
  const started = Number(form.get("started"))
  if (Number.isFinite(started) && started > 0 && Date.now() - started < MIN_FILL_MS) {
    log("too_fast")
    return NextResponse.json({ ok: true })
  }

  const f = FORM.fields
  const name = field(form, "name", f.name.max)
  const email = field(form, "email", f.email.max)
  const organisation = field(form, "organisation", f.organisation.max)
  const role = field(form, "role", f.role.max)
  const phone = field(form, "phone", f.phone.max)
  const message = field(form, "message", f.message.max)
  const kind = choice(form, "kind", FORM.kinds)
  const source = sourceOf(form)
  const consent = form.get("consent") === "yes"

  if (
    !name ||
    !email ||
    !EMAIL_RE.test(email) ||
    !organisation ||
    role === null ||
    phone === null ||
    message === null ||
    kind === null ||
    source === null ||
    !consent
  ) {
    log("invalid")
    return NextResponse.json(
      { error: "Please fill in your name, a valid work email and your organisation, and tick the consent box." },
      { status: 400 },
    )
  }

  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    log("not_configured")
    return NextResponse.json({ error: "Sending is not available right now." }, { status: 503 })
  }

  const rows = (
    [
      ["Name", name],
      ["Work email", email],
      ["Organisation", organisation],
      ["Role", role],
      ["Phone", phone],
      ["You are", kind],
      ["From page", source],
    ] as [string, string][]
  ).filter(([, v]) => v)

  const host = SITE.url.replace("https://", "")
  const text = [
    ...rows.map(([k, v]) => `${k}: ${v}`),
    "",
    message ? `Message:\n${message}` : "",
    "",
    `Sent from ${host}`,
  ]
    .filter((line, i, all) => line || all[i - 1])
    .join("\n")

  const html = `
    ${rows.map(([k, v]) => `<p><strong>${k}:</strong> ${escapeHtml(v)}</p>`).join("")}
    ${message ? `<p><strong>Message:</strong><br/>${escapeHtml(message).replace(/\n/g, "<br/>")}</p>` : ""}
    <p style="color:#5c605a">Sent from ${host}</p>
  `

  try {
    const resend = new Resend(apiKey)
    const { error } = await resend.emails.send({
      // The sender must be on the domain verified in the Resend account that owns
      // RESEND_API_KEY: hexaeye.com (docs/PLAN.md §3, D3).
      from: process.env.EMAIL_FROM || "Hexaeye <noreply@hexaeye.com>",
      to: process.env.HEXAEYE_LEADS_TO || SITE.email,
      replyTo: email,
      subject: oneLine(`Hexaeye enquiry — ${organisation} (${name})${source ? ` · ${source}` : ""}`),
      text,
      html,
    })
    if (error) {
      log("send_failed")
      return NextResponse.json({ error: "We couldn't send your message." }, { status: 502 })
    }
  } catch {
    log("send_failed")
    return NextResponse.json({ error: "We couldn't send your message." }, { status: 502 })
  }

  log("sent")
  return NextResponse.json({ ok: true })
}
