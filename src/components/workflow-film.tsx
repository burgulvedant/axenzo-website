"use client"

import { useEffect, useRef, useState } from "react"
import { PauseIcon, PlayIcon, SpeakerHighIcon, SpeakerSlashIcon } from "@phosphor-icons/react"

import { cn } from "@/lib/utils"

const control =
  "inline-flex size-10 items-center justify-center bg-dark/80 text-dark-ink backdrop-blur-sm outline-none transition-colors hover:bg-lime hover:text-lime-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-lime"

/**
 * AXENZO's own workflow film. It plays by itself, muted and on repeat, while it
 * is on screen, and stops when it scrolls away. Visitors can pause it and turn
 * the sound on. With reduced motion set, it waits for a press instead.
 */
export function WorkflowFilm({ className }: { className?: string }) {
  const ref = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(true)
  const [reduced, setReduced] = useState(false)
  const userPaused = useRef(false)

  useEffect(() => {
    const v = ref.current
    if (!v) return
    const rm = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    setReduced(rm)
    if (rm) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !userPaused.current) void v.play().catch(() => {})
        else v.pause()
      },
      { threshold: 0.35 },
    )
    io.observe(v)
    return () => io.disconnect()
  }, [])

  const toggle = () => {
    const v = ref.current
    if (!v) return
    if (v.paused) {
      userPaused.current = false
      void v.play().catch(() => {})
    } else {
      userPaused.current = true
      v.pause()
    }
  }

  const toggleSound = () => {
    const v = ref.current
    if (!v) return
    v.muted = !v.muted
    setMuted(v.muted)
  }

  return (
    <figure className={cn("flex flex-col gap-3", className)}>
      <div className="relative aspect-video w-full overflow-hidden border border-dark-hairline bg-dark">
        <video
          ref={ref}
          className="size-full object-cover"
          src="/media/axenzo-workflow-film.mp4"
          poster="/media/axenzo-workflow-film-poster.jpg"
          preload="metadata"
          muted
          loop
          playsInline
          aria-label="AXENZO workflow film, 1 minute 15 seconds, on repeat"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        />
        {reduced && !playing && (
          <button
            type="button"
            onClick={toggle}
            className="absolute inset-0 flex items-center justify-center bg-dark/25 outline-none focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-solid focus-visible:outline-lime"
          >
            <span className="inline-flex items-center gap-3 bg-lime px-4 py-3 text-[14px] font-medium text-lime-ink">
              <PlayIcon weight="fill" aria-hidden className="size-4" />
              Watch the film
              <span className="ax-label opacity-70">1:15</span>
            </span>
          </button>
        )}
        <div className="absolute bottom-3 left-3 flex gap-2 md:bottom-5 md:left-5">
          <button type="button" onClick={toggle} className={control} aria-label={playing ? "Pause the film" : "Play the film"}>
            {playing ? <PauseIcon weight="fill" aria-hidden className="size-4" /> : <PlayIcon weight="fill" aria-hidden className="size-4" />}
          </button>
          <button
            type="button"
            onClick={toggleSound}
            className={control}
            aria-label={muted ? "Turn the sound on" : "Turn the sound off"}
          >
            {muted ? <SpeakerSlashIcon aria-hidden className="size-4" /> : <SpeakerHighIcon aria-hidden className="size-4" />}
          </button>
        </div>
      </div>
    </figure>
  )
}
