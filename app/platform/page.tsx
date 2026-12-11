import type { Metadata } from "next"

import { Breadcrumbs } from "@/components/JsonLd"
import { Contact } from "@/components/Contact"
import { LiveConsole } from "@/components/figures/LiveConsole"
import { ReportSheet } from "@/components/figures/ReportSheet"
import { Scene } from "@/components/scenes/signature"
import {
  Container,
  DemoButton,
  Eyebrow,
  Figure,
  NumberedRows,
  PageTitle,
  SectionHeading,
  index2,
} from "@/components/ui"
import { PLATFORM } from "@/content/pages"
import { jsonLdString, platformJsonLd } from "@/lib/jsonld"
import { pageMetadata } from "@/lib/seo"

export const metadata: Metadata = pageMetadata({
  title: "Platform | Hexaeye",
  shareTitle: "Hexaeye: one platform, every vantage point",
  description:
    "Hexaeye's vision AI platform: drones (Fly), fixed cameras or on-premise. Live alerts, review, zones, reports and your brand.",
  path: "/platform",
})

export default function PlatformPage() {
  return (
    <main id="main">
      <Breadcrumbs items={[{ name: "Platform", path: "/platform" }]} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(platformJsonLd) }} />

      <section aria-labelledby="hero-heading" className="hx-grid border-b border-ink/15">
        <Container className="py-14 sm:py-20">
          <Eyebrow>{PLATFORM.eyebrow}</Eyebrow>
          <div className="mt-6">
            <PageTitle parts={PLATFORM.title} id="hero-heading" size="md" />
          </div>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink/80">{PLATFORM.lead}</p>
          <p className="mt-3 max-w-2xl leading-relaxed text-ink/65">{PLATFORM.terms}</p>
          <ul className="mt-12 grid gap-px border border-ink bg-ink md:grid-cols-3">
            {PLATFORM.vantages.map((v, i) => (
              <li key={v.id} className="bg-paper p-6">
                <a href={`#${v.id}`} className="group block">
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
                    {index2(i)} · {v.product}
                  </p>
                  <p className="mt-4 font-display text-4xl leading-none tracking-[-0.02em] group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4">
                    {v.name}
                  </p>
                  <p className="mt-3 leading-relaxed text-ink/75">{v.text}</p>
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Air and ground, with figures */}
      <section aria-label="Air and ground" className="hx-grid-dark bg-night text-paper">
        <Container className="space-y-20 py-20 sm:py-28">
          {PLATFORM.vantages.slice(0, 2).map((v, i) => (
            <div key={v.id} id={v.id} className="grid gap-10 lg:grid-cols-[2fr_3fr] lg:items-center">
              <div>
                <Eyebrow tone="light">
                  {index2(i)} · {v.product}
                </Eyebrow>
                <h2 className="mt-5 font-display text-5xl leading-none tracking-[-0.02em]">{v.name}</h2>
                <p className="mt-5 text-lg leading-relaxed text-paper/75">{v.text}</p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {v.points.map((p) => (
                    <li
                      key={p}
                      className="border border-paper/25 px-2.5 py-1.5 font-mono text-[0.7rem] uppercase tracking-[0.1em] text-paper/80"
                    >
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
              <Figure tone="light" caption={v.id === "air" ? PLATFORM.liveFigure : PLATFORM.groundFigure}>
                {v.id === "air" ? (
                  <LiveConsole title={PLATFORM.liveAlt} />
                ) : (
                  <div className="aspect-[16/9] overflow-hidden">
                    <Scene
                      id="ground"
                      title="Drawing of a fixed camera view at a gate, with people and a forklift boxed."
                    />
                  </div>
                )}
              </Figure>
            </div>
          ))}
        </Container>
      </section>

      {/* On-premise */}
      {(() => {
        const v = PLATFORM.vantages[2]
        return (
          <section id={v.id} aria-labelledby="onprem-heading" className="border-b border-ink/15">
            <Container className="grid gap-10 py-20 sm:py-24 lg:grid-cols-[2fr_3fr] lg:items-end">
              <div>
                <Eyebrow>03 · {v.product}</Eyebrow>
                <h2 id="onprem-heading" className="mt-5 font-display text-5xl leading-none tracking-[-0.02em]">
                  {v.name}
                </h2>
                <p className="mt-5 text-lg leading-relaxed text-ink/80">{v.text}</p>
              </div>
              <ul className="grid gap-px border border-ink bg-ink sm:grid-cols-3">
                {v.points.map((p) => (
                  <li key={p} className="bg-paper p-5 font-medium">
                    {p}
                  </li>
                ))}
              </ul>
            </Container>
          </section>
        )
      })()}

      {/* Decide and report */}
      <section aria-labelledby="review-heading">
        <Container className="grid gap-12 py-20 sm:py-28 lg:grid-cols-[5fr_6fr] lg:items-center">
          <div>
            <SectionHeading eyebrow={PLATFORM.review.eyebrow} id="review-heading">
              {PLATFORM.review.heading}
            </SectionHeading>
            <p className="mt-6 text-lg leading-relaxed text-ink/80">{PLATFORM.review.text}</p>
          </div>
          <Figure caption={PLATFORM.review.figure}>
            <ReportSheet title="Drawing of a report: a site map with a flight path and event pins, a table of events found and confirmed, and three evidence close-ups." />
          </Figure>
        </Container>
      </section>

      {/* Console features */}
      <section aria-labelledby="features-heading" className="border-t border-ink/15 bg-paper-deep">
        <Container className="py-20 sm:py-28">
          <SectionHeading eyebrow={PLATFORM.features.eyebrow} id="features-heading">
            {PLATFORM.features.heading}
          </SectionHeading>
          <ul className="mt-12 grid gap-px border border-ink bg-ink sm:grid-cols-2 lg:grid-cols-3">
            {PLATFORM.features.items.map((f, i) => (
              <li key={f.title} className="bg-paper p-6">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">{index2(i)}</p>
                <h3 className="mt-4 font-display text-2xl leading-tight">{f.title}</h3>
                <p className="mt-2 leading-relaxed text-ink/75">{f.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Principles */}
      <section id="principles" aria-labelledby="principles-heading" className="hx-grid border-t border-ink/15">
        <Container className="grid gap-12 py-20 sm:py-28 lg:grid-cols-[1fr_2fr]">
          <div>
            <SectionHeading eyebrow={PLATFORM.principles.eyebrow} id="principles-heading">
              {PLATFORM.principles.heading}
            </SectionHeading>
            <DemoButton source="page:/platform" className="mt-10" />
          </div>
          <NumberedRows items={PLATFORM.principles.items} />
        </Container>
      </section>

      <Contact source="page:/platform" />
    </main>
  )
}
