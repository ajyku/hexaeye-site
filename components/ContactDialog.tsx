"use client"

import { X } from "lucide-react"
import { usePathname } from "next/navigation"
import { useEffect, useRef, useState } from "react"

import { FORM } from "@/content/site"

import { ContactForm } from "./ContactForm"

// The contact form in a native <dialog>: Esc closes it, focus stays inside, and the page
// behind is inert. Every contact button is a link to #contact marked data-hx-contact; this
// component intercepts plain left-clicks on them and opens the dialog instead. The button's
// data-hx-source, or else the page path, becomes the request's source (docs/PLAN.md D13).
// Without JavaScript the link leads to the page's contact section.

export function ContactDialog() {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const pathname = usePathname()
  const [source, setSource] = useState("")
  const [startedAt, setStartedAt] = useState(0)
  // A new key on every opening gives a fresh form.
  const [openCount, setOpenCount] = useState(0)

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const target = e.target instanceof Element ? e.target : null
      const trigger = target?.closest<HTMLElement>("[data-hx-contact]")
      if (!trigger) return
      e.preventDefault()
      setSource(trigger.dataset.hxSource || `page:${pathname}`)
      setStartedAt(Date.now())
      setOpenCount((n) => n + 1)
      dialogRef.current?.showModal()
    }
    document.addEventListener("click", onClick)
    return () => document.removeEventListener("click", onClick)
  }, [pathname])

  useEffect(() => {
    if (openCount > 0) dialogRef.current?.querySelector<HTMLInputElement>("input[name='name']")?.focus()
  }, [openCount])

  const close = () => dialogRef.current?.close()

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="hx-contact-title"
      className="m-auto max-h-[calc(100dvh-2rem)] w-[min(40rem,calc(100vw-2rem))] overflow-y-auto border border-ink bg-paper p-0 text-ink backdrop:bg-night/80"
    >
      <div className="flex items-start justify-between gap-6 border-b border-ink px-5 py-5 sm:px-8">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted">{FORM.eyebrow}</p>
          {/* A <p>, not a heading: the page has its own contact heading; aria-labelledby names the dialog. */}
          <p id="hx-contact-title" className="mt-2 font-display text-3xl leading-none tracking-[-0.02em]">
            {FORM.heading}
          </p>
          <p className="mt-2 text-sm text-ink/65">{FORM.intro}</p>
        </div>
        <button
          type="button"
          onClick={close}
          className="-mr-2 -mt-1 p-2 text-ink/70 hover:text-ink"
          aria-label={FORM.close}
        >
          <X aria-hidden className="size-5" />
        </button>
      </div>
      <div className="px-5 py-6 sm:px-8">
        <ContactForm key={openCount} source={source} idPrefix="hx-d" onDone={close} startedAt={startedAt} />
      </div>
    </dialog>
  )
}
