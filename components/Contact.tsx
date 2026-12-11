import { CONTACT, FORMS_OFF_FALLBACK } from "@/content/site"
import { formsEnabled } from "@/lib/forms"

import { HexAperture } from "./Logo"
import { Container, DemoButton, Eyebrow } from "./ui"

// The closing section of every page: one action, tagged with where it came from (D13). No
// email address is shown; the mailto fallback appears only when the form is switched off.
export function Contact({ source, label }: { source: string; label?: string }) {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="hx-grid-dark bg-night text-paper">
      <Container className="grid gap-12 py-20 sm:py-28 lg:grid-cols-[1fr_auto] lg:items-end">
        <div>
          <Eyebrow tone="light">{CONTACT.eyebrow}</Eyebrow>
          <h2
            id="contact-heading"
            className="mt-5 text-balance font-display text-[clamp(2.4rem,6vw,4.25rem)] font-normal leading-[0.98] tracking-[-0.025em]"
          >
            {CONTACT.heading[0]}
            <br />
            <em className="text-vis">{CONTACT.heading[1]}</em>
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-paper/70">{CONTACT.text}</p>
          {formsEnabled ? (
            <DemoButton label={label} source={source} className="mt-10" />
          ) : (
            <p className="mt-10 leading-relaxed text-paper/75">
              {FORMS_OFF_FALLBACK.text}{" "}
              <a href={FORMS_OFF_FALLBACK.href} className="font-semibold text-vis underline underline-offset-4">
                {FORMS_OFF_FALLBACK.label}
              </a>
            </p>
          )}
        </div>
        <div aria-hidden className="hidden lg:block">
          <HexAperture size={180} variant="line" onDark />
        </div>
      </Container>
    </section>
  )
}
