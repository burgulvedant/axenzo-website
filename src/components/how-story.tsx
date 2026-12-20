"use client"

import { useEffect, useRef, useState } from "react"

import { DeliveryMotion, MonitorMotion, ProcessMapMotion } from "@/components/motion/motions"
import { phases } from "@/content/site"
import { cn, pad2 } from "@/lib/utils"

const screens = [ProcessMapMotion, DeliveryMotion, MonitorMotion]
const grid =
  "bg-[linear-gradient(var(--ax-hairline)_1px,transparent_1px),linear-gradient(90deg,var(--ax-hairline)_1px,transparent_1px)] bg-[size:24px_24px]"

/**
 * How we work, told as you scroll: on desktop the phase's screen stays put on
 * the left and switches as each phase passes the middle of the window.
 */
export function HowStory() {
  const [active, setActive] = useState(0)
  const refs = useRef<(HTMLLIElement | null)[]>([])
  const stepOffsets = phases.map((_, i) => phases.slice(0, i).reduce((n, p) => n + p.steps.length, 0))

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.phase))
      },
      { rootMargin: "-45% 0px -45% 0px" },
    )
    refs.current.forEach((el) => el && io.observe(el))
    return () => io.disconnect()
  }, [])

  const Screen = screens[active]

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16 [&>*]:min-w-0">
      <div className="hidden lg:block">
        <div className="sticky top-24 border border-hairline bg-surface">
          <ol className="grid grid-cols-3 border-b border-hairline" aria-label="Phases">
            {phases.map((p, i) => (
              <li
                key={p.name}
                aria-current={i === active ? "step" : undefined}
                className={cn("relative px-5 py-4", i > 0 && "border-l border-hairline")}
              >
                <span
                  aria-hidden
                  className={cn("absolute inset-x-0 -top-px h-0.5", i === active ? "bg-ink" : "bg-transparent")}
                />
                <span className={cn("ax-label", i === active ? "text-ink" : "text-muted-ink")}>
                  {pad2(i + 1)} · {p.name}
                </span>
              </li>
            ))}
          </ol>
          <div className={cn("flex min-h-[420px] items-center p-8", grid)}>
            <Screen key={active} className="w-full" playOnLoad />
          </div>
          <div className="flex items-center justify-between border-t border-hairline px-5 py-3">
            <span className="ax-label text-muted-ink">Illustrative</span>
            <span className="ax-label text-muted-ink">
              {pad2(active + 1)}/{pad2(phases.length)}
            </span>
          </div>
        </div>
      </div>
      <ol className="flex flex-col">
        {phases.map((p, i) => {
          const PhaseScreen = screens[i]
          return (
            <li
              key={p.name}
              data-phase={i}
              ref={(el) => {
                refs.current[i] = el
              }}
              className={cn(
                "flex flex-col border-t border-ink py-10 lg:min-h-[62vh] lg:justify-center lg:py-14",
                i === phases.length - 1 && "border-b border-b-hairline lg:min-h-0",
              )}
            >
              <span className="ax-label text-muted-ink">Phase {pad2(i + 1)}</span>
              <h3 className="ax-h2 mt-4">{p.name}</h3>
              <p className="ax-lede mt-2 text-muted-ink">{p.title}</p>
              <p className="ax-body mt-6 max-w-[52ch] text-ink">{p.body}</p>
              <div className={cn("mt-8 border border-hairline p-4 md:p-6 lg:hidden", grid)}>
                <PhaseScreen className="w-full" />
              </div>
              <ul className="mt-8 flex flex-col border-t border-hairline">
                {p.steps.map((s, j) => (
                  <li key={s.title} className="grid grid-cols-[2.5rem_1fr] gap-x-3 border-b border-hairline py-5">
                    <span className="ax-label pt-1 text-muted-ink">{pad2(stepOffsets[i] + j + 1)}</span>
                    <div>
                      <div className="ax-h4">{s.title}</div>
                      <p className="ax-body mt-1 max-w-[46ch] text-muted-ink">{s.body}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
