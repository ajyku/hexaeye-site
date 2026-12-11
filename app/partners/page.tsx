import type { Metadata } from "next"

import { Breadcrumbs } from "@/components/JsonLd"
import { Contact } from "@/components/Contact"
import { Container, DemoButton, Eyebrow, NumberedRows, SectionHeading } from "@/components/ui"
import { PARTNERS } from "@/content/pages"
import { pageMetadata } from "@/lib/seo"

export const metadata: Metadata = pageMetadata({
  title: "Partners | Hexaeye",
  shareTitle: "Partner with Hexaeye",
  description:
    "For drone service providers and system integrators: deliver Hexaeye's vision AI to your clients under your own brand, in the cloud or on-premise.",
  path: "/partners",
})

export default function PartnersPage() {
  return (
    <main id="main">
      <Breadcrumbs items={[{ name: "Partners", path: "/partners" }]} />
      <section aria-labelledby="hero-heading" className="bg-vis">
        <Container className="py-14 sm:py-20">
          <p className="font-mono text-xs uppercase tracking-[0.16em]">{PARTNERS.eyebrow}</p>
          <h1
            id="hero-heading"
            className="mt-6 font-display text-[clamp(2.6rem,6.4vw,5rem)] font-normal leading-[0.96] tracking-[-0.035em]"
          >
            {PARTNERS.title.map((t, i) => (
              <span key={t} className={`block ${i === PARTNERS.title.length - 1 ? "italic" : ""}`}>
                {t}
              </span>
            ))}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed">{PARTNERS.lead}</p>
          <DemoButton label="Become a partner" source="partner:hero" variant="ink" className="mt-8" />
        </Container>
      </section>

      <section aria-label="Partner types">
        <Container className="py-20 sm:py-28">
          <div className="grid gap-px border border-ink bg-ink md:grid-cols-2">
            {PARTNERS.kinds.map((k) => (
              <div key={k.who} className="bg-paper p-6 sm:p-8">
                <Eyebrow>{k.who}</Eyebrow>
                <h2 className="mt-5 font-display text-3xl italic leading-tight tracking-[-0.02em]">{k.line}</h2>
                <ul className="mt-6 space-y-3">
                  {k.points.map((p) => (
                    <li key={p} className="flex gap-3 leading-relaxed text-ink/80">
                      <span aria-hidden className="mt-3 inline-block h-px w-4 shrink-0 bg-ink" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section aria-labelledby="steps-heading" className="hx-grid border-t border-ink/15">
        <Container className="grid gap-12 py-20 sm:py-28 lg:grid-cols-[1fr_2fr]">
          <SectionHeading eyebrow={PARTNERS.steps.eyebrow} id="steps-heading">
            {PARTNERS.steps.heading}
          </SectionHeading>
          <NumberedRows items={PARTNERS.steps.items} />
        </Container>
      </section>

      <Contact source="partner:page" label="Become a partner" />
    </main>
  )
}
