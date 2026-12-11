import Link from "next/link"

import { Scene } from "@/components/scenes/signature"
import type { Industry } from "@/content/industries"
import { GROUPS, type Solution } from "@/content/solutions"

const GROUP_NAME = Object.fromEntries(GROUPS.map((g) => [g.id, g.name])) as Record<Solution["group"], string>

// Tiles for the solutions and industries grids: a drawn scene, a name, one line.

export function SolutionTile({ s, showGroup = false }: { s: Solution; showGroup?: boolean }) {
  return (
    <Link href={`/solutions/${s.slug}`} className="group flex h-full flex-col bg-paper hover:bg-[#f7f6f1]">
      <div className="aspect-[16/9] overflow-hidden bg-ground">
        <Scene id={s.scene} title={`Drawing: ${s.name}`} tile />
      </div>
      <div className="flex flex-1 flex-col p-5">
        {showGroup ? (
          <p className="mb-2 font-mono text-xs uppercase tracking-[0.16em] text-muted">{GROUP_NAME[s.group]}</p>
        ) : null}
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-2xl leading-tight tracking-[-0.01em]">{s.name}</h3>
        </div>
        <p className="mt-2 flex-1 leading-relaxed text-ink/75">{s.line}</p>
        <div className="mt-5 flex items-center justify-end gap-3">
          <span className="sr-only">Read more</span>
          <span aria-hidden className="text-lg transition-transform group-hover:translate-x-1">
            →
          </span>
        </div>
      </div>
    </Link>
  )
}

export function IndustryRow({ industry, i }: { industry: Industry; i: number }) {
  return (
    <Link
      href={`/industries/${industry.slug}`}
      className="group grid items-baseline gap-2 border-b border-ink/25 py-5 sm:grid-cols-[3rem_18rem_1fr_auto] sm:gap-6"
    >
      <span className="font-mono text-sm text-muted">{String(i + 1).padStart(2, "0")}</span>
      <span className="font-display text-2xl leading-tight tracking-[-0.01em] group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4">
        {industry.name}
      </span>
      <span className="leading-relaxed text-ink/75">{industry.line}</span>
      <span aria-hidden className="hidden text-lg transition-transform group-hover:translate-x-1 sm:block">
        →
      </span>
    </Link>
  )
}
