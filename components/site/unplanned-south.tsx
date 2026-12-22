"use client"

import Image from "next/image"
import { useCallback, useEffect, useRef, useState } from "react"

export type TripChapter = {
  number: string
  title: string
  intro: string
  image: string
  alt: string
  caption: string
  body: string
}

export type TripLeg = {
  id: string
  number: string
  label: string
  title: string
  places: string
  plan: string
}

export type TripMemory = {
  slug: string
  title: string
  leg: string
  day: number
  place: string
  description: string
  date: string
  caption: string
  image: string
  html: string
}

const sectionId = "unplanned-south"
const paneTitleId = "unplanned-south-pane-title"
const focusableSelector = ".trip-detail button:not([disabled]), .trip-detail a[href]"

export function UnplannedSouth({ chapter, legs, memories }: { chapter: TripChapter; legs: TripLeg[]; memories: TripMemory[] }) {
  const [isOpen, setIsOpen] = useState(false)
  const openButtonRef = useRef<HTMLButtonElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const coveredLegs = legs.filter((leg) => memories.some((memory) => memory.leg === leg.label)).length

  const closePane = useCallback(() => {
    setIsOpen(false)
    if (window.location.hash === `#${sectionId}`) {
      window.history.replaceState(null, "", `${window.location.pathname}${window.location.search}`)
    }
  }, [])

  const openPane = () => {
    setIsOpen(true)
    window.history.replaceState(null, "", `#${sectionId}`)
  }

  useEffect(() => {
    if (window.location.hash === `#${sectionId}`) setIsOpen(true)
  }, [])

  useEffect(() => {
    if (!isOpen) return
    const priorOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    closeButtonRef.current?.focus()
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closePane()
        return
      }
      if (event.key !== "Tab") return
      const focusable = document.querySelectorAll<HTMLElement>(focusableSelector)
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last?.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first?.focus()
      }
    }
    window.addEventListener("keydown", handleKey)
    return () => {
      window.removeEventListener("keydown", handleKey)
      document.body.style.overflow = priorOverflow
      openButtonRef.current?.focus()
    }
  }, [closePane, isOpen])

  return (
    <>
      <section className="story-chapter chapter-us" id={sectionId} aria-labelledby={`${sectionId}-heading`}>
        <div className="chapter-image">
          <Image src={chapter.image} alt={chapter.alt} fill sizes="(max-width: 699px) 100vw, 50vw" />
          <span className="chapter-us-badge" aria-hidden="true">Live road log</span>
        </div>
        <div className="chapter-copy">
          <p className="eyebrow">Chapter {chapter.number} <span aria-hidden="true">·</span> The ride ahead</p>
          <h2 id={`${sectionId}-heading`}>{chapter.title}</h2>
          <p className="chapter-intro">{chapter.intro}</p>
          <p>{chapter.body}</p>
          <p className="chapter-us-cta">Open the road map <span aria-hidden="true">↗</span></p>
          <figure className="chapter-caption"><span className="caption-rule" /><figcaption>{chapter.caption}</figcaption></figure>
        </div>
        <button
          type="button"
          className="chapter-us-hit"
          ref={openButtonRef}
          onClick={openPane}
          aria-haspopup="dialog"
          aria-label="Open Unplanned South: the road map and trip memories"
        />
      </section>

      {isOpen && (
        <div className="interest-overlay trip-overlay" role="dialog" aria-modal="true" aria-labelledby={paneTitleId}>
          <button className="interest-overlay-scrim" type="button" onClick={closePane} aria-label="Close the road map" />
          <article className="interest-detail trip-detail">
            <button type="button" className="detail-close" ref={closeButtonRef} onClick={closePane}>
              <span aria-hidden="true">←</span> Back to the story
            </button>
            <div className="trip-body">
              <header className="trip-head">
                <p className="eyebrow">Chapter {chapter.number} <span aria-hidden="true">·</span> Road log</p>
                <h2 id={paneTitleId}>{chapter.title}</h2>
                <p className="detail-dek">Cochin to Goa and home over the Western Ghats. No elaborate itinerary, no rush to get anywhere.</p>
                <dl className="trip-facts">
                  <div><dt>Route</dt><dd>Cochin → Goa → Ghats → Bangalore → Cochin</dd></div>
                  <div><dt>Days</dt><dd>14</dd></div>
                  <div><dt>Logged</dt><dd>{memories.length} {memories.length === 1 ? "memory" : "memories"} · {coveredLegs} of {legs.length} legs</dd></div>
                </dl>
              </header>

              <ol className="trip-roadmap" aria-label="Route and memories">
                {legs.map((leg) => {
                  const legMemories = memories.filter((memory) => memory.leg === leg.label)
                  return (
                    <li className={`trip-leg${legMemories.length > 0 ? " has-memories" : ""}`} key={leg.id}>
                      <span className="trip-leg-marker" aria-hidden="true">{leg.number}</span>
                      <div className="trip-leg-head">
                        <p className="eyebrow">Leg {leg.number} <span aria-hidden="true">·</span> {leg.places}</p>
                        <h3>{leg.title}</h3>
                        <p className="trip-leg-plan">{leg.plan}</p>
                      </div>
                      <div className="trip-leg-memories">
                        {legMemories.map((memory) => (
                          <article className="trip-memory" key={memory.slug}>
                            {memory.image && (
                              <div className="trip-memory-photo">
                                <Image src={memory.image} alt={memory.caption || memory.title} fill sizes="(max-width: 699px) 90vw, 560px" />
                              </div>
                            )}
                            <div className="trip-memory-copy">
                              <p className="eyebrow">Day {memory.day} <span aria-hidden="true">·</span> {memory.place}</p>
                              <h4>{memory.title}</h4>
                              {memory.description && <p className="trip-memory-dek">{memory.description}</p>}
                              {memory.html && <div className="trip-memory-body" dangerouslySetInnerHTML={{ __html: memory.html }} />}
                              {memory.caption && <p className="trip-memory-caption">{memory.caption}</p>}
                            </div>
                          </article>
                        ))}
                        {legMemories.length === 0 && (
                          <p className="trip-leg-empty">Nothing written on this stretch yet. The road will fill it in.</p>
                        )}
                      </div>
                    </li>
                  )
                })}
              </ol>

              <p className="trip-foot">This page grows with the ride. Photos and memories from each day are added to the map as they happen.</p>
            </div>
          </article>
        </div>
      )}
    </>
  )
}
