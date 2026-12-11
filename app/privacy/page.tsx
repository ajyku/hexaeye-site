import type { Metadata } from "next"
import Link from "next/link"

import { Breadcrumbs } from "@/components/JsonLd"
import { Container, Eyebrow } from "@/components/ui"
import { SITE } from "@/content/site"
import { pageMetadata } from "@/lib/seo"

// Privacy notice for the website's contact form only (docs/PLAN.md D14). Generic on purpose:
// it names no country or law (Ajay, Dec 12, 2026); the platform's own data handling is agreed
// during each engagement. Every statement must match what the code does:
// app/api/contact/route.ts, lib/rate-limit.ts and content/site.ts (FORM). Change them together.

const LAST_UPDATED = "12 December 2026" // set to the publish date at launch
const CONTACT = SITE.email

export const metadata: Metadata = pageMetadata({
  title: "Privacy notice | Hexaeye",
  shareTitle: "Hexaeye privacy notice",
  description: "How we handle the details you send through the contact form on hexaeye.com.",
  path: "/privacy",
})

function H2({ children }: { children: React.ReactNode }) {
  return <h2 className="mb-4 mt-12 font-display text-3xl leading-none tracking-[-0.02em]">{children}</h2>
}

function P({ children }: { children: React.ReactNode }) {
  return <p className="mb-4 leading-relaxed text-ink/75">{children}</p>
}

function Li({ children }: { children: React.ReactNode }) {
  return <li className="leading-relaxed text-ink/75">{children}</li>
}

const link = "underline underline-offset-4 hover:text-ink"

export default function PrivacyPage() {
  return (
    <main id="main">
      <Breadcrumbs items={[{ name: "Privacy", path: "/privacy" }]} />
      <section className="hx-grid border-b border-ink/15">
        <Container className="py-14 sm:py-20">
          <Eyebrow>Privacy</Eyebrow>
          <h1 className="mt-5 font-display text-[clamp(2.75rem,8vw,5rem)] leading-[0.95] tracking-[-0.03em]">
            Privacy notice
          </h1>
          <p className="mt-4 font-mono text-xs uppercase tracking-[0.16em] text-muted">Last updated {LAST_UPDATED}</p>
        </Container>
      </section>

      <Container className="py-12 sm:py-16">
        <article className="max-w-3xl">
          <P>
            This notice explains how {SITE.companyLegal} (&quot;we&quot;), which makes Hexaeye, handles the details you
            send through the contact form on this website. It covers this website only.
          </P>

          <H2>What we collect and why</H2>
          <ul className="mb-4 list-disc space-y-2 pl-5">
            <Li>
              <strong className="font-semibold text-ink">What you give us:</strong> your name, work email and
              organisation; and, if you choose, your role, phone number, what kind of organisation you are and your
              message. We also note which page you sent the form from.
            </Li>
            <Li>
              <strong className="font-semibold text-ink">Why:</strong> to reply to you and, if you ask, arrange a
              conversation, a demonstration or a pilot.
            </Li>
          </ul>
          <P>
            To stop abuse, our server also counts how many times the form is sent from one IP address. The counter is
            deleted automatically after one hour.
          </P>
          <P>This website sets no cookies and uses no analytics or advertising tools.</P>

          <H2>Who receives it</H2>
          <P>
            Your message is sent by email to our team; the website does not keep it in a database. Service providers
            help us deliver it: our email sending service, the service that holds the one-hour counters, our hosting
            provider and our email provider. They process it only on our behalf. We don&apos;t sell your details or add
            you to marketing lists.
          </P>

          <H2>How long we keep it</H2>
          <P>
            While we are in contact with you or your organisation, and no longer than 24 months after our last contact.
            IP counters: one hour.
          </P>

          <H2>Your choices</H2>
          <P>
            You can ask us what details we hold about you, ask us to correct or delete them, or withdraw your consent at
            any time, by writing to{" "}
            <a href={`mailto:${CONTACT}`} className={link}>
              {CONTACT}
            </a>
            . We will answer and act on your request as the law where you live requires.
          </P>

          <H2>Changes</H2>
          <P>If we change how we handle these details, we will update this page and the date above.</P>

          <H2>Contact</H2>
          <P>
            {SITE.companyLegal} ·{" "}
            <a href={`mailto:${CONTACT}`} className={link}>
              {CONTACT}
            </a>
          </P>
          <p className="mt-10">
            <Link href="/" className={`font-mono text-xs uppercase tracking-[0.16em] ${link}`}>
              ← Back to Hexaeye
            </Link>
          </p>
        </article>
      </Container>
    </main>
  )
}
