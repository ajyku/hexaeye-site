import type { Metadata } from "next"
import Link from "next/link"

import { Breadcrumbs } from "@/components/JsonLd"
import { Contact } from "@/components/Contact"
import { Scene } from "@/components/scenes/signature"
import { Container, Eyebrow, PageTitle } from "@/components/ui"
import { INDUSTRIES } from "@/content/industries"
import { pageMetadata } from "@/lib/seo"

export const metadata: Metadata = pageMetadata({
  title: "Industries | Hexaeye",
  shareTitle: "Hexaeye for heavy, busy sites",
  description:
    "Hexaeye for steel, power, oil and gas, mining, construction, ports, railways and public events: vision AI from drones and fixed cameras.",
  path: "/industries",
})

export default function IndustriesPage() {
  return (
    <main id="main">
      <Breadcrumbs items={[{ name: "Industries", path: "/industries" }]} />
      <section aria-labelledby="industries-heading" className="hx-grid border-b border-ink/15">
        <Container className="py-14 sm:py-20">
          <Eyebrow>Industries</Eyebrow>
          <div className="mt-6">
            <PageTitle parts={["Built for", "heavy, busy sites."]} id="industries-heading" size="md" />
          </div>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink/80">
            Large areas, big machines, many people. Places a person can&apos;t watch alone.
          </p>
        </Container>
      </section>

      <Container className="py-16 sm:py-20">
        <ul className="grid gap-px border border-ink bg-ink sm:grid-cols-2">
          {INDUSTRIES.map((i) => (
            <li key={i.slug}>
              <Link href={`/industries/${i.slug}`} className="group flex h-full flex-col bg-paper hover:bg-[#f7f6f1]">
                <div className="aspect-[2/1] overflow-hidden bg-ground">
                  <Scene id={i.scene} title={`Drawing for ${i.name}`} />
                </div>
                <div className="flex flex-1 items-start justify-between gap-6 p-6">
                  <div>
                    <h2 className="font-display text-3xl leading-tight tracking-[-0.02em]">{i.name}</h2>
                    <p className="mt-2 leading-relaxed text-ink/75">{i.line}</p>
                  </div>
                  <span aria-hidden className="text-xl transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </Container>

      <Contact source="page:/industries" />
    </main>
  )
}
