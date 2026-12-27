"use client"

import { useRef, useState } from "react"
import { PlayIcon } from "@phosphor-icons/react"

import { cn } from "@/lib/utils"

/**
 * AXENZO's own workflow film. It has sound, so it never autoplays:
 * the poster waits for a press, then the native controls take over.
 */
export function WorkflowFilm({ className }: { className?: string }) {
  const ref = useRef<HTMLVideoElement>(null)
  const [started, setStarted] = useState(false)

  const start = () => {
    const v = ref.current
    if (!v) return
    setStarted(true)
    v.controls = true
    void v.play()
  }

  return (
    <figure className={cn("flex flex-col gap-3", className)}>
      <div className="relative aspect-video w-full overflow-hidden border border-dark-hairline bg-dark">
        <video
          ref={ref}
          className="size-full object-cover"
          src="/media/axenzo-workflow-film.mp4"
          poster="/media/axenzo-workflow-film-poster.jpg"
          preload="none"
          playsInline
          aria-label="AXENZO workflow film, 1 minute 15 seconds"
          onPause={(e) => e.currentTarget.ended && setStarted(false)}
          onEnded={() => setStarted(false)}
        />
        {!started && (
          <button
            type="button"
            onClick={start}
            className="group absolute inset-0 flex items-center justify-center bg-dark/25 p-5 outline-none focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-solid focus-visible:outline-lime md:p-8"
          >
            <span className="inline-flex items-center gap-3 bg-lime px-4 py-3 text-[14px] font-medium text-lime-ink transition-colors group-hover:bg-lime-hover">
              <PlayIcon weight="fill" aria-hidden className="size-4" />
              Watch the film
              <span className="ax-label opacity-70">1:15</span>
            </span>
          </button>
        )}
      </div>
    </figure>
  )
}
