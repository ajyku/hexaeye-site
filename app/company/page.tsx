import type { Metadata } from "next"

import { Breadcrumbs } from "@/components/JsonLd"
import { Contact } from "@/components/Contact"
import { CompoundEye } from "@/components/figures/CompoundEye"
import { HexAperture } from "@/components/Logo"
import { Container, Eyebrow, Figure, NumberedRows, PageTitle, SectionHeading } from "@/components/ui"
import { COMPANY, PLATFORM } from "@/content/pages"
import { SITE } from "@/content/site"
import { pageMetadata } from "@/lib/seo"

export const metadata: Metadata = pageMetadata({
  title: "Company | Hexaeye",
  shareTitle: "About Hexaeye",
  description: "Hexaeye is a Physical AI platform for industrial sites, made by Infergent Labs.",
  path: "/company",
})

export default function CompanyPage() {
  return (
    <main id="main">
      <Breadcrumbs items={[{ name: "Company", path: "/company" }]} />
      <section aria-labelledby="hero-heading" className="hx-grid border-b border-ink/15">
        <Container className="grid gap-10 py-14 sm:py-20 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <Eyebrow>{COMPANY.eyebrow}</Eyebrow>
            <div className="mt-6">
              <PageTitle parts={COMPANY.title} id="hero-heading" size="md" />
            </div>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink/80">
              Hexaeye is a Physical AI platform for industrial sites, made by{" "}
              <a href={SITE.companyUrl} className="underline underline-offset-4">
                {SITE.company}
              </a>
              .
            </p>
          </div>
          {/* The display logo: the line version, only at large sizes (docs/PLAN.md §4.3). */}
          <div className="hidden lg:block">
            <HexAperture size={200} variant="line" accent title="Hexaeye logo" />
          </div>
        </Container>
      </section>

      <section aria-labelledby="name-heading">
        <Container className="grid gap-12 py-20 sm:py-28 lg:grid-cols-[5fr_7fr] lg:items-center">
          <div>
            <SectionHeading eyebrow={COMPANY.name.eyebrow} id="name-heading">
              {COMPANY.name.heading}
            </SectionHeading>
            <p className="mt-6 text-lg leading-relaxed text-ink/80">{COMPANY.name.text}</p>
          </div>
          <Figure caption="Fig. 01 — One eye, many facets">
            <CompoundEye title="Drawing of a site seen through a honeycomb of hexagonal facets." />
          </Figure>
        </Container>
      </section>

      <section aria-labelledby="principles-heading" className="hx-grid border-t border-ink/15">
        <Container className="grid gap-12 py-20 sm:py-28 lg:grid-cols-[1fr_2fr]">
          <SectionHeading eyebrow={PLATFORM.principles.eyebrow} id="principles-heading">
            {PLATFORM.principles.heading}
          </SectionHeading>
          <NumberedRows items={PLATFORM.principles.items} />
        </Container>
      </section>

      <Contact source="page:/company" />
    </main>
  )
}
