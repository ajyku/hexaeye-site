import type { Metadata } from "next"

import { Breadcrumbs } from "@/components/JsonLd"
import { ContactForm } from "@/components/ContactForm"
import { Container, Eyebrow, PageTitle, index2 } from "@/components/ui"
import { CONTACT_PAGE } from "@/content/pages"
import { FORMS_OFF_FALLBACK } from "@/content/site"
import { formsEnabled } from "@/lib/forms"
import { pageMetadata } from "@/lib/seo"

export const metadata: Metadata = pageMetadata({
  title: "Contact | Hexaeye",
  shareTitle: "Talk to Hexaeye",
  description: "Tell us what you need to watch on your site. We reply within two working days.",
  path: "/contact",
})

export default function ContactPage() {
  return (
    <main id="main">
      <Breadcrumbs items={[{ name: "Contact", path: "/contact" }]} />
      <section aria-labelledby="hero-heading" className="hx-grid border-b border-ink/15">
        <Container className="py-14 sm:py-20">
          <Eyebrow>{CONTACT_PAGE.eyebrow}</Eyebrow>
          <div className="mt-6">
            <PageTitle parts={CONTACT_PAGE.title} id="hero-heading" size="md" />
          </div>
          <p className="mt-6 text-lg text-ink/80">{CONTACT_PAGE.lead}</p>
        </Container>
      </section>

      <Container className="grid gap-14 py-16 sm:py-20 lg:grid-cols-[3fr_2fr]">
        <div id="contact">
          {formsEnabled ? (
            <ContactForm source="page:/contact" idPrefix="hx-p" />
          ) : (
            <p className="leading-relaxed">
              {FORMS_OFF_FALLBACK.text}{" "}
              <a href={FORMS_OFF_FALLBACK.href} className="font-semibold underline underline-offset-4">
                {FORMS_OFF_FALLBACK.label}
              </a>
            </p>
          )}
        </div>
        <aside aria-labelledby="next-heading">
          <h2 id="next-heading" className="font-mono text-sm uppercase tracking-[0.16em]">
            {CONTACT_PAGE.next.heading}
          </h2>
          <ol className="mt-5 border-t border-ink">
            {CONTACT_PAGE.next.items.map((item, i) => (
              <li key={item.title} className="grid grid-cols-[3rem_1fr] border-b border-ink/25 py-5">
                <span className="font-mono text-sm text-muted">{index2(i)}</span>
                <div>
                  <h3 className="font-semibold">{item.title}</h3>
                  <p className="mt-1 leading-relaxed text-ink/75">{item.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </aside>
      </Container>
    </main>
  )
}
