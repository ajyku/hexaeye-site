"use client"

import { useRef, useState } from "react"

import { FORM, SITE } from "@/content/site"

// The contact form, used in the dialog and on /contact. `source` says which page or use case
// the request came from (docs/PLAN.md D13); the server puts it in the email's subject.

type Status = "idle" | "sending" | "sent" | "error"

const input =
  "mt-1.5 block w-full border border-ink/30 bg-paper px-3 py-2.5 text-base text-ink placeholder:text-ink/40 focus:border-ink focus:outline-none"
const label = "block text-sm font-medium"

export function ContactForm({
  source,
  idPrefix,
  onDone,
  startedAt,
}: {
  source: string
  idPrefix: string
  onDone?: () => void
  startedAt?: number
}) {
  const [status, setStatus] = useState<Status>("idle")
  const [error, setError] = useState("")
  const mountedAt = useRef(Date.now())

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus("sending")
    setError("")
    const data = new FormData(e.currentTarget)
    data.set("started", String(startedAt ?? mountedAt.current))
    data.set("source", source)
    try {
      const res = await fetch(FORM.endpoint, { method: "POST", body: data })
      const body = (await res.json().catch(() => ({}))) as { error?: string }
      if (res.ok) {
        setStatus("sent")
      } else {
        setStatus("error")
        // Show the server's words only when the visitor can act on them.
        setError(res.status === 400 || res.status === 429 ? (body.error ?? "") : "")
      }
    } catch {
      setStatus("error")
      setError("")
    }
  }

  const f = FORM.fields
  const id = (name: string) => `${idPrefix}-${name}`

  if (status === "sent") {
    return (
      <div role="status">
        <p className="font-display text-3xl leading-none">{FORM.thanksHeading}</p>
        <p className="mt-4 text-lg leading-relaxed">{FORM.thanks}</p>
        {onDone ? (
          <button
            type="button"
            onClick={onDone}
            className="mt-8 inline-flex min-h-12 items-center bg-ink px-6 text-sm font-semibold text-paper hover:bg-ink/85"
          >
            {FORM.close}
          </button>
        ) : null}
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      {/* Honeypot: hidden from people and screen readers; bots fill it. */}
      <div aria-hidden className="absolute -left-[9999px] size-px overflow-hidden">
        <label>
          Leave this empty
          <input type="text" name="hp_field" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={id("name")} className={label}>
            {f.name.label}
          </label>
          <input id={id("name")} name="name" required maxLength={f.name.max} autoComplete="name" className={input} />
        </div>
        <div>
          <label htmlFor={id("email")} className={label}>
            {f.email.label}
          </label>
          <input
            id={id("email")}
            name="email"
            type="email"
            required
            maxLength={f.email.max}
            autoComplete="email"
            className={input}
          />
        </div>
        <div>
          <label htmlFor={id("organisation")} className={label}>
            {f.organisation.label}
          </label>
          <input
            id={id("organisation")}
            name="organisation"
            required
            maxLength={f.organisation.max}
            autoComplete="organization"
            className={input}
          />
        </div>
        <div>
          <label htmlFor={id("kind")} className={label}>
            {f.kind.label}
          </label>
          <select id={id("kind")} name="kind" defaultValue="" className={input}>
            <option value="">{FORM.choose}</option>
            {FORM.kinds.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor={id("role")} className={label}>
            {f.role.label}
          </label>
          <input
            id={id("role")}
            name="role"
            maxLength={f.role.max}
            autoComplete="organization-title"
            className={input}
          />
        </div>
        <div>
          <label htmlFor={id("phone")} className={label}>
            {f.phone.label}
          </label>
          <input
            id={id("phone")}
            name="phone"
            type="tel"
            maxLength={f.phone.max}
            autoComplete="tel"
            className={input}
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor={id("message")} className={label}>
            {f.message.label}
          </label>
          <textarea id={id("message")} name="message" rows={4} maxLength={f.message.max} className={input} />
        </div>
      </div>

      <label className="flex items-start gap-3 text-sm leading-relaxed">
        <input type="checkbox" name="consent" value="yes" required className="mt-1 size-4 shrink-0 accent-ink" />
        <span>
          {FORM.consentBefore}{" "}
          <a href={SITE.privacyUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
            {FORM.consentLink}
          </a>
          .
        </span>
      </label>

      <div aria-live="polite">
        {status === "error" ? (
          <p className="border-l-2 border-signal pl-3 text-sm leading-relaxed text-[#b42318]">
            {error || FORM.errorGeneric}
          </p>
        ) : null}
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="inline-flex min-h-12 items-center justify-center border border-ink bg-vis px-6 font-semibold text-ink hover:bg-vis-hover disabled:opacity-60"
      >
        {status === "sending" ? FORM.sending : FORM.submit}
      </button>
    </form>
  )
}
