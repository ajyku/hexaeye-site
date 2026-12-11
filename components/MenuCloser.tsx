"use client"

import { usePathname } from "next/navigation"
import { useEffect } from "react"

// The header's menus are plain <details data-hx-menu> elements, so they work without
// JavaScript. This closes them when the page changes, on a click outside, on Escape, and
// when another menu opens. It renders nothing.

function closeAll(except?: Element | null) {
  document.querySelectorAll<HTMLDetailsElement>("details[data-hx-menu][open]").forEach((d) => {
    if (d !== except) d.open = false
  })
}

export function MenuCloser() {
  const pathname = usePathname()

  useEffect(() => {
    closeAll()
  }, [pathname])

  useEffect(() => {
    function onClick(e: MouseEvent) {
      const target = e.target instanceof Element ? e.target : null
      const menu = target?.closest("details[data-hx-menu]") ?? null
      // A link inside a menu: close after following it (same-page links don't change the path).
      if (target?.closest("details[data-hx-menu] a")) {
        closeAll()
        return
      }
      closeAll(menu)
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") closeAll()
    }
    document.addEventListener("click", onClick)
    document.addEventListener("keydown", onKey)
    return () => {
      document.removeEventListener("click", onClick)
      document.removeEventListener("keydown", onKey)
    }
  }, [])

  return null
}
