import Link from "next/link"

import { INDUSTRIES } from "@/content/industries"
import { DEMO_LABEL } from "@/content/site"
import { GROUPS, SOLUTIONS } from "@/content/solutions"

import { Wordmark } from "./Logo"
import { MenuCloser } from "./MenuCloser"

// Header (docs/PLAN.md §5): logo · Solutions (mega menu by group) · Industries · Platform ·
// Partners · Company · Talk to us. Menus are <details>; MenuCloser shuts them.

const navLink = "text-sm font-medium text-ink/75 hover:text-ink"
const summary =
  "flex cursor-pointer list-none items-center gap-1.5 text-sm font-medium text-ink/75 hover:text-ink [&::-webkit-details-marker]:hidden"
const panel =
  "absolute left-0 right-0 top-full border-b border-ink bg-paper shadow-[0_12px_24px_-16px_rgb(16_19_17/0.35)]"

function Chevron() {
  return (
    <svg aria-hidden viewBox="0 0 10 6" className="size-2.5 transition-transform group-open:rotate-180">
      <path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-ink/15 bg-paper/95 backdrop-blur">
      <MenuCloser />
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-6 px-4 sm:px-8">
        <Link href="/" aria-label="Hexaeye home">
          <Wordmark />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          <details data-hx-menu className="group">
            <summary className={summary}>
              Solutions <Chevron />
            </summary>
            <div className={panel}>
              <div className="mx-auto grid max-w-6xl gap-8 px-8 py-8 lg:grid-cols-4">
                {GROUPS.map((g) => (
                  <div key={g.id}>
                    <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">{g.name}</p>
                    <ul className="mt-3 space-y-2.5">
                      {SOLUTIONS.filter((s) => s.group === g.id).map((s) => (
                        <li key={s.slug}>
                          <Link href={`/solutions/${s.slug}`} className="block leading-snug hover:underline">
                            {s.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <div className="border-t border-ink/15">
                <div className="mx-auto max-w-6xl px-8 py-3">
                  <Link href="/solutions" className="text-sm font-semibold hover:underline">
                    All solutions →
                  </Link>
                </div>
              </div>
            </div>
          </details>

          <details data-hx-menu className="group">
            <summary className={summary}>
              Industries <Chevron />
            </summary>
            <div className={panel}>
              <ul className="mx-auto grid max-w-6xl gap-x-8 gap-y-3 px-8 py-8 lg:grid-cols-4">
                {INDUSTRIES.map((i) => (
                  <li key={i.slug}>
                    <Link href={`/industries/${i.slug}`} className="hover:underline">
                      {i.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </details>

          <Link href="/platform" className={navLink}>
            Platform
          </Link>
          <Link href="/partners" className={navLink}>
            Partners
          </Link>
          <Link href="/company" className={navLink}>
            Company
          </Link>
        </nav>

        <div className="flex items-center gap-5">
          <a
            href="#contact"
            data-hx-contact
            className="hidden min-h-10 items-center border border-ink bg-vis px-4 text-sm font-semibold text-ink hover:bg-vis-hover sm:inline-flex"
          >
            {DEMO_LABEL}
          </a>

          {/* Phones and tablets: one menu with everything. */}
          <details data-hx-menu className="group lg:hidden">
            <summary
              aria-label="Menu"
              className="flex size-10 cursor-pointer list-none items-center justify-center border border-ink [&::-webkit-details-marker]:hidden"
            >
              <svg aria-hidden viewBox="0 0 16 12" className="size-4">
                <path d="M0 1h16M0 6h16M0 11h16" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </summary>
            <div className="absolute left-0 right-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-ink bg-paper">
              <div className="space-y-8 px-4 py-6 sm:px-8">
                {GROUPS.map((g) => (
                  <div key={g.id}>
                    <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">{g.name}</p>
                    <ul className="mt-2 space-y-2">
                      {SOLUTIONS.filter((s) => s.group === g.id).map((s) => (
                        <li key={s.slug}>
                          <Link href={`/solutions/${s.slug}`}>{s.name}</Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">Industries</p>
                  <ul className="mt-2 space-y-2">
                    {INDUSTRIES.map((i) => (
                      <li key={i.slug}>
                        <Link href={`/industries/${i.slug}`}>{i.name}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
                <ul className="space-y-2 border-t border-ink/20 pt-6 font-semibold">
                  <li>
                    <Link href="/platform">Platform</Link>
                  </li>
                  <li>
                    <Link href="/partners">Partners</Link>
                  </li>
                  <li>
                    <Link href="/company">Company</Link>
                  </li>
                </ul>
                <a
                  href="#contact"
                  data-hx-contact
                  className="flex min-h-12 items-center justify-center border border-ink bg-vis font-semibold text-ink"
                >
                  {DEMO_LABEL}
                </a>
              </div>
            </div>
          </details>
        </div>
      </div>
    </header>
  )
}
