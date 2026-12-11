import Link from "next/link"

import { INDUSTRIES } from "@/content/industries"
import { SITE } from "@/content/site"
import { SOLUTIONS } from "@/content/solutions"

import { Wordmark } from "./Logo"

const link = "text-paper/70 hover:text-paper"
const head = "font-mono text-xs uppercase tracking-[0.14em] text-paper/45"

export function Footer() {
  return (
    <footer className="bg-night text-paper">
      <div className="mx-auto grid w-full max-w-6xl gap-12 px-4 py-16 sm:px-8 lg:grid-cols-[1.2fr_2fr_1fr_1fr]">
        <div>
          <Wordmark tone="light" line size={44} />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-paper/60">{SITE.line}</p>
        </div>
        <div>
          <p className={head}>Solutions</p>
          <ul className="mt-4 grid gap-x-8 gap-y-2 text-sm sm:grid-cols-2">
            {SOLUTIONS.map((s) => (
              <li key={s.slug}>
                <Link href={`/solutions/${s.slug}`} className={link}>
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className={head}>Industries</p>
          <ul className="mt-4 space-y-2 text-sm">
            {INDUSTRIES.map((i) => (
              <li key={i.slug}>
                <Link href={`/industries/${i.slug}`} className={link}>
                  {i.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className={head}>Hexaeye</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <Link href="/platform" className={link}>
                Platform
              </Link>
            </li>
            <li>
              <Link href="/partners" className={link}>
                Partners
              </Link>
            </li>
            <li>
              <Link href="/company" className={link}>
                Company
              </Link>
            </li>
            <li>
              <Link href="/contact" className={link}>
                Contact
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-paper/10">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap justify-between gap-4 px-4 py-5 font-mono text-xs uppercase tracking-[0.14em] text-paper/50 sm:px-8">
          <p>
            © {new Date().getFullYear()}{" "}
            <a href={SITE.companyUrl} className="underline-offset-4 hover:text-paper hover:underline">
              {SITE.company}
            </a>
          </p>
          <Link href={SITE.privacyUrl} className="hover:text-paper">
            Privacy
          </Link>
        </div>
      </div>
    </footer>
  )
}
