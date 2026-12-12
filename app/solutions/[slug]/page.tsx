import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"

import { Contact } from "@/components/Contact"
import { Breadcrumbs, JsonLd } from "@/components/JsonLd"
import { Outputs } from "@/components/figures/Outputs"
import { Scene } from "@/components/scenes/signature"
import { SolutionTile } from "@/components/tiles"
import { Container, DemoButton, Eyebrow, Faq, Figure, SectionHeading, index2 } from "@/components/ui"
import { industryBySlug } from "@/content/industries"
import { GROUPS, SOLUTIONS, VANTAGE_LABEL, solutionBySlug } from "@/content/solutions"
import { faqJsonLd } from "@/lib/jsonld"
import { pageMetadata } from "@/lib/seo"

// One use case (docs/PLAN.md §5.2): hero with its scene, what it flags, how it sees, what
// you get, industries, FAQ, and a demo request tagged with the use case.

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return SOLUTIONS.map((s) => ({ slug: s.slug }))
}

export const dynamicParams = false

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = solutionBySlug((await params).slug)
  if (!s) return {}
  return pageMetadata({
    title: s.search.title,
    shareTitle: `${s.name} with Hexaeye`,
    description: s.search.description,
    path: `/solutions/${s.slug}`,
    ownCard: true,
  })
}

export default async function SolutionPage({ params }: Props) {
  const s = solutionBySlug((await params).slug)
  if (!s) notFound()
  const group = GROUPS.find((g) => g.id === s.group)!
  const industries = s.industries.map(industryBySlug).filter((i) => i !== undefined)
  const related = SOLUTIONS.filter((o) => o.group === s.group && o.slug !== s.slug).slice(0, 3)
  const source = `solution:${s.slug}`

  return (
    <main id="main">
      <JsonLd data={faqJsonLd(s.faq)} />
      <Breadcrumbs
        items={[
          { name: "Solutions", path: "/solutions" },
          { name: s.name, path: `/solutions/${s.slug}` },
        ]}
      />

      {/* Hero */}
      <section aria-labelledby="hero-heading" className="hx-grid border-b border-ink/15">
        <Container className="pb-14 pt-10 sm:pb-20 sm:pt-14">
          <nav aria-label="Breadcrumb" className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
            <Link href="/solutions" className="hover:text-ink">
              Solutions
            </Link>{" "}
            / {group.name}
          </nav>
          <div className="mt-8 grid gap-10 lg:grid-cols-[5fr_7fr] lg:items-end">
            <div>
              <h1
                id="hero-heading"
                className="text-balance font-display text-[clamp(2.6rem,6vw,4.75rem)] font-normal leading-[0.96] tracking-[-0.03em]"
              >
                {s.name}
              </h1>
              <p className="mt-5 text-lg leading-relaxed text-ink/80">{s.line}</p>
              <DemoButton source={source} className="mt-8" />
            </div>
            <Figure caption={`Fig. 01 — ${s.name}, drawn`}>
              <div className="aspect-[16/9] overflow-hidden bg-ground">
                <Scene id={s.scene} title={`Drawing: ${s.name}, with detections boxed.`} />
              </div>
            </Figure>
          </div>
        </Container>
      </section>

      {/* What it flags + how it sees */}
      <section aria-labelledby="flags-heading">
        <Container className="grid gap-12 py-20 sm:py-24 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="What it flags" id="flags-heading">
              Events, not footage.
            </SectionHeading>
            <ul className="mt-10 border-t border-ink">
              {s.flags.map((f, i) => (
                <li key={f} className="grid grid-cols-[3rem_1fr] border-b border-ink/25 py-4">
                  <span className="font-mono text-sm text-muted">{index2(i)}</span>
                  <span className="text-lg">{f}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHeading eyebrow="How it sees">{VANTAGE_LABEL[s.vantage]}.</SectionHeading>
            <dl className="mt-10 grid gap-px border border-ink bg-ink">
              <div className="bg-paper p-5">
                <dt className="font-mono text-xs uppercase tracking-[0.14em] text-muted">Needs</dt>
                <dd className="mt-2 leading-relaxed">{s.needs}</dd>
              </div>
              <div className="bg-paper p-5">
                <dt className="font-mono text-xs uppercase tracking-[0.14em] text-muted">Readiness</dt>
                <dd className="mt-2 leading-relaxed">
                  {s.readiness === "ready"
                    ? "Ready today from the air; fixed cameras on request."
                    : "Built for your site: trained on your footage and checked with you."}
                </dd>
              </div>
              <div className="bg-paper p-5">
                <dt className="font-mono text-xs uppercase tracking-[0.14em] text-muted">A person decides</dt>
                <dd className="mt-2 leading-relaxed">Every event is confirmed or dismissed by your team.</dd>
              </div>
            </dl>
          </div>
        </Container>
      </section>

      {/* What you get */}
      <section aria-labelledby="outputs-heading" className="border-t border-ink/15 bg-paper-deep">
        <Container className="py-20 sm:py-24">
          <SectionHeading eyebrow="What you get" id="outputs-heading">
            An alert, the evidence, a report.
          </SectionHeading>
          <div className="mt-12">
            <Outputs s={s} />
          </div>
        </Container>
      </section>

      {/* About: plain text for readers and search (docs/PLAN.md §9) */}
      <section aria-labelledby="about-heading">
        <Container className="grid items-start gap-10 pt-20 sm:pt-24 lg:grid-cols-[1fr_2fr]">
          <Eyebrow>About</Eyebrow>
          <div>
            <h2 id="about-heading" className="text-balance font-display text-3xl tracking-[-0.02em] sm:text-4xl">
              {s.about.heading}
            </h2>
            <div className="mt-6 max-w-3xl space-y-4 text-lg leading-relaxed text-ink/80">
              {s.about.text.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Industries + FAQ */}
      <section aria-labelledby="faq-heading">
        <Container className="grid gap-14 py-20 sm:py-24 lg:grid-cols-[1fr_2fr]">
          <div>
            <Eyebrow>Industries</Eyebrow>
            <ul className="mt-5 space-y-2">
              {industries.map((i) => (
                <li key={i.slug}>
                  <Link
                    href={`/industries/${i.slug}`}
                    className="font-display text-2xl underline decoration-ink/20 underline-offset-4 hover:decoration-ink"
                  >
                    {i.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHeading eyebrow="Questions" id="faq-heading">
              Asked before every pilot.
            </SectionHeading>
            <div className="mt-10">
              <Faq items={s.faq} />
            </div>
          </div>
        </Container>
      </section>

      {/* Related */}
      {related.length ? (
        <section aria-labelledby="related-heading" className="border-t border-ink/15">
          <Container className="py-20 sm:py-24">
            <h2 id="related-heading" className="font-mono text-sm uppercase tracking-[0.16em]">
              More in {group.name}
            </h2>
            <ul className="mt-6 grid border-l border-t border-ink/20 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((o) => (
                <li key={o.slug} className="border-b border-r border-ink/20">
                  <SolutionTile s={o} />
                </li>
              ))}
            </ul>
          </Container>
        </section>
      ) : null}

      <Contact source={source} label={`Talk to us about ${s.name.toLowerCase()}`} />
    </main>
  )
}
