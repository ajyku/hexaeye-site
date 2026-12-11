import type { Metadata } from "next"

import { Contact } from "@/components/Contact"
import { CompoundEye } from "@/components/figures/CompoundEye"
import { LiveConsole } from "@/components/figures/LiveConsole"
import { Scene } from "@/components/scenes/signature"
import { Ticker } from "@/components/Ticker"
import { IndustryRow, SolutionTile } from "@/components/tiles"
import {
  Container,
  DemoButton,
  Eyebrow,
  Figure,
  OutlineButton,
  PageTitle,
  SectionHeading,
  index2,
} from "@/components/ui"
import { INDUSTRIES } from "@/content/industries"
import { HOME } from "@/content/pages"
import { SITE } from "@/content/site"
import { SOLUTIONS } from "@/content/solutions"
import { homeJsonLd, jsonLdString } from "@/lib/jsonld"
import { pageMetadata } from "@/lib/seo"

export const metadata: Metadata = pageMetadata({
  title: SITE.title,
  shareTitle: SITE.shareTitle,
  description: SITE.description,
  path: "/",
})

export default function HomePage() {
  return (
    <main id="main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(homeJsonLd) }} />

      {/* 1 Hero */}
      <section aria-labelledby="hero-heading" className="hx-grid">
        <Container className="pb-14 pt-14 sm:pb-20 sm:pt-20">
          <Eyebrow>{HOME.eyebrow}</Eyebrow>
          <div className="mt-6">
            <PageTitle parts={HOME.title} id="hero-heading" breakBeforeLast />
          </div>
          <div className="mt-12 grid gap-12 lg:grid-cols-[5fr_7fr] lg:items-start">
            <div className="lg:pt-4">
              <p className="text-lg leading-relaxed text-ink/80 sm:text-xl">{HOME.lead}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <DemoButton source="page:/" />
                <OutlineButton label="Explore solutions" href="/solutions" />
              </div>
            </div>
            <Figure caption={HOME.figure}>
              <CompoundEye title={HOME.figureAlt} />
            </Figure>
          </div>
        </Container>
      </section>

      {/* 2 Findings ticker */}
      <Ticker items={HOME.ticker} />

      {/* 3 Solutions, by group */}
      <section aria-labelledby="solutions-heading">
        <Container className="py-20 sm:py-28">
          <SectionHeading eyebrow={HOME.solutions.eyebrow} id="solutions-heading">
            {HOME.solutions.heading}
          </SectionHeading>
          <ul className="mt-14 grid border-l border-t border-ink/20 sm:grid-cols-2 lg:grid-cols-4">
            {SOLUTIONS.map((s) => (
              <li key={s.slug} className="border-b border-r border-ink/20">
                <SolutionTile s={s} showGroup />
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* 4 Air and ground */}
      <section aria-labelledby="sources-heading" className="hx-grid-dark bg-night text-paper">
        <Container className="py-20 sm:py-28">
          <SectionHeading eyebrow={HOME.sources.eyebrow} id="sources-heading" tone="light">
            {HOME.sources.heading}
          </SectionHeading>
          <div className="mt-14 grid gap-10 lg:grid-cols-[3fr_2fr]">
            <div>
              <Figure tone="light">
                <LiveConsole title="Drawing of a live drone view with detection boxes and an alert list." />
              </Figure>
              <p className="mt-4 font-display text-2xl">{HOME.sources.air.title}</p>
              <p className="mt-1 text-paper/70">{HOME.sources.air.text}</p>
            </div>
            <div>
              <Figure tone="light">
                <div className="aspect-[16/9] overflow-hidden">
                  <Scene
                    id="ground"
                    title="Drawing of a fixed camera view at a gate, with people and a forklift boxed."
                  />
                </div>
              </Figure>
              <p className="mt-4 font-display text-2xl">{HOME.sources.ground.title}</p>
              <p className="mt-1 text-paper/70">{HOME.sources.ground.text}</p>
              <OutlineButton label="See the platform" href="/platform" tone="light" className="mt-8" />
            </div>
          </div>
        </Container>
      </section>

      {/* 5 How it works */}
      <section aria-labelledby="steps-heading">
        <Container className="py-20 sm:py-28">
          <SectionHeading eyebrow={HOME.steps.eyebrow} id="steps-heading">
            {HOME.steps.heading}
          </SectionHeading>
          <ol className="mt-14 grid gap-px border border-ink bg-ink sm:grid-cols-2 lg:grid-cols-4">
            {HOME.steps.items.map((step, i) => (
              <li key={step.title} className="bg-paper p-6">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">Step {index2(i)}</p>
                <h3 className="mt-6 font-display text-3xl leading-none tracking-[-0.02em]">{step.title}</h3>
                <p className="mt-4 leading-relaxed text-ink/75">{step.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* 6 Industries */}
      <section aria-labelledby="industries-heading" className="border-t border-ink/15 bg-paper-deep">
        <Container className="grid gap-12 py-20 sm:py-28 lg:grid-cols-[1fr_2fr]">
          <SectionHeading eyebrow={HOME.industries.eyebrow} id="industries-heading">
            {HOME.industries.heading}
          </SectionHeading>
          <div className="border-t border-ink">
            {INDUSTRIES.map((industry, i) => (
              <IndustryRow key={industry.slug} industry={industry} i={i} />
            ))}
          </div>
        </Container>
      </section>

      {/* 7 Built for your site */}
      <section aria-labelledby="custom-heading" className="hx-grid border-t border-ink/15">
        <Container className="grid gap-8 py-20 sm:py-24 lg:grid-cols-[2fr_1fr] lg:items-end">
          <div>
            <SectionHeading eyebrow={HOME.custom.eyebrow} id="custom-heading">
              {HOME.custom.heading}
            </SectionHeading>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink/80">{HOME.custom.text}</p>
          </div>
          <div>
            <DemoButton label="Tell us what you need" source="custom:home" />
          </div>
        </Container>
      </section>

      {/* 8 Partners */}
      <section aria-labelledby="partners-heading" className="bg-vis">
        <Container className="grid gap-8 py-16 sm:py-20 lg:grid-cols-[2fr_1fr] lg:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em]">{HOME.partners.eyebrow}</p>
            <h2
              id="partners-heading"
              className="mt-5 max-w-3xl font-display text-[clamp(2rem,4.4vw,3.4rem)] font-normal leading-[1.02] tracking-[-0.02em]"
            >
              {HOME.partners.heading}
            </h2>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed">{HOME.partners.text}</p>
          </div>
          <div>
            <OutlineButton label="Become a partner" href="/partners" className="border-ink text-ink" />
          </div>
        </Container>
      </section>

      {/* 9 Proof slot: shown only once a real case study may be published (D8). */}

      <Contact source="page:/" />
    </main>
  )
}
