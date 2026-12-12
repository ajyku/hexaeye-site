import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"

import { Contact } from "@/components/Contact"
import { Breadcrumbs, JsonLd } from "@/components/JsonLd"
import { Scene } from "@/components/scenes/signature"
import { SolutionTile } from "@/components/tiles"
import { Container, DemoButton, Faq, Figure, SectionHeading, index2 } from "@/components/ui"
import { INDUSTRIES, industryBySlug } from "@/content/industries"
import { solutionBySlug } from "@/content/solutions"
import { faqJsonLd } from "@/lib/jsonld"
import { pageMetadata } from "@/lib/seo"

// One industry (docs/PLAN.md §5.3): hero, typical risks, matching solutions, how it runs.

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return INDUSTRIES.map((i) => ({ slug: i.slug }))
}

export const dynamicParams = false

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const i = industryBySlug((await params).slug)
  if (!i) return {}
  return pageMetadata({
    title: i.search.title,
    shareTitle: `Hexaeye for ${i.name.toLowerCase()}`,
    description: i.search.description,
    path: `/industries/${i.slug}`,
    ownCard: true,
  })
}

export default async function IndustryPage({ params }: Props) {
  const industry = industryBySlug((await params).slug)
  if (!industry) notFound()
  const solutions = industry.solutions.map(solutionBySlug).filter((s) => s !== undefined)
  const source = `industry:${industry.slug}`

  return (
    <main id="main">
      <JsonLd data={faqJsonLd(industry.faq)} />
      <Breadcrumbs
        items={[
          { name: "Industries", path: "/industries" },
          { name: industry.name, path: `/industries/${industry.slug}` },
        ]}
      />
      <section aria-labelledby="hero-heading" className="hx-grid border-b border-ink/15">
        <Container className="pb-14 pt-10 sm:pb-20 sm:pt-14">
          <nav aria-label="Breadcrumb" className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
            <Link href="/industries" className="hover:text-ink">
              Industries
            </Link>
          </nav>
          <div className="mt-8 grid gap-10 lg:grid-cols-[5fr_7fr] lg:items-end">
            <div>
              <h1
                id="hero-heading"
                className="text-balance font-display text-[clamp(2.6rem,6vw,4.75rem)] font-normal leading-[0.96] tracking-[-0.03em]"
              >
                {industry.name}
              </h1>
              <p className="mt-5 text-lg leading-relaxed text-ink/80">{industry.line}</p>
              <DemoButton source={source} className="mt-8" />
            </div>
            <Figure caption={`Fig. 01 — ${industry.name}, drawn`}>
              <div className="aspect-[16/9] overflow-hidden bg-ground">
                <Scene id={industry.scene} title={`Drawing for ${industry.name}, with detections boxed.`} />
              </div>
            </Figure>
          </div>
        </Container>
      </section>

      {/* About: plain text for readers and search (docs/PLAN.md §9) */}
      <section aria-label={`About Hexaeye for ${industry.name.toLowerCase()}`}>
        <Container className="pt-20 sm:pt-24">
          <p className="max-w-4xl text-pretty font-display text-2xl leading-snug tracking-[-0.01em] sm:text-[1.75rem]">
            {industry.about}
          </p>
        </Container>
      </section>

      <section aria-labelledby="risks-heading">
        <Container className="grid gap-12 py-20 sm:py-24 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Typical risks" id="risks-heading">
              What goes wrong on site.
            </SectionHeading>
            <ul className="mt-10 border-t border-ink">
              {industry.risks.map((r, i) => (
                <li key={r} className="grid grid-cols-[3rem_1fr] border-b border-ink/25 py-4">
                  <span className="font-mono text-sm text-muted">{index2(i)}</span>
                  <span className="text-lg">{r}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHeading eyebrow="How it runs">Three steps.</SectionHeading>
            <ol className="mt-10 grid gap-px border border-ink bg-ink">
              {industry.how.map((h, i) => (
                <li key={h} className="flex items-baseline gap-5 bg-paper p-5">
                  <span className="font-mono text-sm text-muted">{index2(i)}</span>
                  <span className="text-lg">{h}</span>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      <section aria-labelledby="solutions-heading" className="border-t border-ink/15 bg-paper-deep">
        <Container className="py-20 sm:py-24">
          <SectionHeading eyebrow="Solutions" id="solutions-heading">
            What Hexaeye watches for.
          </SectionHeading>
          <ul className="mt-12 grid border-l border-t border-ink/20 sm:grid-cols-2 lg:grid-cols-3">
            {solutions.map((s) => (
              <li key={s.slug} className="border-b border-r border-ink/20">
                <SolutionTile s={s} />
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="faq-heading">
        <Container className="grid gap-10 py-20 sm:py-24 lg:grid-cols-[1fr_2fr]">
          <SectionHeading eyebrow="Questions" id="faq-heading">
            Asked before every pilot.
          </SectionHeading>
          <Faq items={industry.faq} />
        </Container>
      </section>

      <Contact source={source} />
    </main>
  )
}
