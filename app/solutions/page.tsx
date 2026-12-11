import type { Metadata } from "next"

import { Breadcrumbs } from "@/components/JsonLd"
import { Contact } from "@/components/Contact"
import { SolutionTile } from "@/components/tiles"
import { Container, Eyebrow, PageTitle } from "@/components/ui"
import { GROUPS, SOLUTIONS } from "@/content/solutions"
import { pageMetadata } from "@/lib/seo"

export const metadata: Metadata = pageMetadata({
  title: "Solutions | Hexaeye",
  shareTitle: "Hexaeye solutions: safety, operations, security, environment",
  description:
    "Twelve ways Hexaeye watches an industrial site from the air and the ground: PPE, zones, person down, fire, crowds, vehicles, stockpiles, inspection and more.",
  path: "/solutions",
})

export default function SolutionsPage() {
  return (
    <main id="main">
      <Breadcrumbs items={[{ name: "Solutions", path: "/solutions" }]} />
      <section aria-labelledby="solutions-heading" className="hx-grid border-b border-ink/15">
        <Container className="py-14 sm:py-20">
          <Eyebrow>Solutions</Eyebrow>
          <div className="mt-6">
            <PageTitle parts={["Twelve ways", "to see a site."]} id="solutions-heading" size="md" />
          </div>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink/80">
            Ready today, or built for your site on your own footage.
          </p>
          <nav aria-label="Groups" className="mt-8 flex flex-wrap gap-2">
            {GROUPS.map((g) => (
              <a
                key={g.id}
                href={`#${g.id}`}
                className="border border-ink/40 px-3 py-1.5 font-mono text-xs uppercase tracking-[0.12em] hover:border-ink"
              >
                {g.name}
              </a>
            ))}
          </nav>
        </Container>
      </section>

      <Container className="pb-24">
        {GROUPS.map((g) => (
          <section key={g.id} id={g.id} aria-labelledby={`${g.id}-heading`} className="mt-16">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-ink pb-3">
              <h2 id={`${g.id}-heading`} className="font-display text-3xl tracking-[-0.02em]">
                {g.name}
              </h2>
              <p className="text-sm text-ink/65">{g.line}</p>
            </div>
            <ul className="mt-6 grid border-l border-t border-ink/20 sm:grid-cols-2 lg:grid-cols-3">
              {SOLUTIONS.filter((s) => s.group === g.id).map((s) => (
                <li key={s.slug} className="border-b border-r border-ink/20">
                  <SolutionTile s={s} />
                </li>
              ))}
            </ul>
          </section>
        ))}
      </Container>

      <Contact source="page:/solutions" />
    </main>
  )
}
