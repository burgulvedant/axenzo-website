"use client"

import { Tabs } from "@base-ui/react/tabs"
import Image, { type StaticImageData } from "next/image"
import { useEffect, useRef, useState } from "react"

import { StatusDot } from "@/components/brand"
import { testimonials } from "@/content/site"
import { cn, pad2 } from "@/lib/utils"

const items = testimonials.items
const DWELL = 7000

function SampleTag({ className }: { className?: string }) {
  if (!testimonials.placeholder) return null
  return (
    <span
      className={cn(
        "ax-label inline-flex border border-dashed border-ink px-2 py-1 text-[10px] text-ink",
        className,
      )}
    >
      Sample
    </span>
  )
}

/** The client's photo, or an empty frame where it goes. */
function Avatar({ photo, name, className }: { photo?: StaticImageData; name: string; className?: string }) {
  if (!photo)
    return (
      <span
        aria-hidden
        className={cn("grid size-14 shrink-0 place-items-center border border-dashed border-ink font-mono text-[11px] text-muted-ink", className)}
      >
        [ ]
      </span>
    )
  return (
    <span className={cn("relative size-14 shrink-0 overflow-hidden border border-hairline bg-ground", className)}>
      <Image src={photo} alt={name ? `Portrait of ${name}` : ""} fill quality={90} sizes="80px" className="object-cover object-top" />
    </span>
  )
}

/**
 * Moves on to the next client every 7 seconds while the block is on screen,
 * with a thin line filling under the active name. Hover or focus pauses it;
 * choosing a name restarts the timer. Reduced motion turns autoplay off.
 */
function useAutoAdvance(count: number) {
  const [value, setValue] = useState(0)
  const bar = useRef<HTMLSpanElement>(null)
  const paused = useRef(false)
  const visible = useRef(false)
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = root.current
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const io = new IntersectionObserver(([e]) => (visible.current = e.isIntersecting), { threshold: 0.4 })
    io.observe(el)
    let raf = 0
    let last = performance.now()
    let elapsed = 0
    const tick = (now: number) => {
      const dt = now - last
      last = now
      if (!paused.current && visible.current) {
        elapsed += dt
        if (elapsed >= DWELL) {
          elapsed = 0
          setValue((v) => (v + 1) % count)
        }
        if (bar.current) bar.current.style.width = `${(elapsed / DWELL) * 100}%`
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    const reset = () => (elapsed = 0)
    el.addEventListener("ax-reset", reset)
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      el.removeEventListener("ax-reset", reset)
    }
  }, [count])

  return {
    value,
    bar,
    root,
    pause: (p: boolean) => (paused.current = p),
    choose: (v: number) => {
      setValue(v)
      if (bar.current) bar.current.style.width = "0%"
      root.current?.dispatchEvent(new Event("ax-reset"))
    },
  }
}

/** Testimonials, version A: a client list beside one large quote. */
export function TestimonialsFeatured() {
  const { value, bar, root, pause, choose } = useAutoAdvance(items.length)
  const quoteRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = quoteRef.current
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    el.animate(
      [
        { opacity: 0, transform: "translateY(12px)" },
        { opacity: 1, transform: "none" },
      ],
      { duration: 520, easing: "cubic-bezier(.2,.7,.2,1)" },
    )
  }, [value])

  return (
    <div
      ref={root}
      onMouseEnter={() => pause(true)}
      onMouseLeave={() => pause(false)}
      onFocus={() => pause(true)}
      onBlur={() => pause(false)}
    >
      <Tabs.Root
        value={value}
        onValueChange={(v) => choose(Number(v))}
        orientation="vertical"
        className="grid border border-hairline bg-surface lg:grid-cols-[1fr_2fr]"
      >
        <div className="flex flex-col border-b border-hairline lg:border-r lg:border-b-0">
          <Tabs.List aria-label="Choose a testimonial" className="flex w-full flex-col">
            {items.map((t, i) => (
              <Tabs.Tab
                key={i}
                value={i}
                className="group/trig relative flex w-full items-center justify-start gap-4 border-b border-hairline px-6 py-5 text-left text-ink outline-none hover:bg-ground focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ink focus-visible:outline-solid data-active:bg-lime-soft md:px-8"
              >
                <span className="ax-label w-6 shrink-0 text-muted-ink">{pad2(i + 1)}</span>
                {t.photo && <Avatar photo={t.photo} name="" className="size-11" />}
                <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                  <span className="text-[15px] font-medium">{t.name}</span>
                  <span className="ax-small text-muted-ink">{t.context}</span>
                </span>
                <span className="hidden shrink-0 group-data-[active]/trig:flex">
                  <StatusDot />
                </span>
                {i === value && (
                  <span ref={bar} aria-hidden className="absolute bottom-[-1px] left-0 h-0.5 w-0 bg-ink" />
                )}
              </Tabs.Tab>
            ))}
          </Tabs.List>
          <div className="mt-auto hidden items-center justify-between gap-4 border-t border-hairline px-6 py-5 md:px-8 lg:flex">
            <span className="ax-label text-muted-ink">{pad2(items.length)} clients</span>
            <SampleTag />
          </div>
        </div>
        {items.map((t, i) => (
          <Tabs.Panel key={i} value={i} className="flex min-h-[420px] flex-col p-6 outline-none md:p-10 lg:p-14">
            <div ref={i === value ? quoteRef : undefined} className="flex flex-1 flex-col">
              <div className="flex items-start justify-between gap-6">
                <span aria-hidden className="font-mono text-[56px] leading-[0.6] text-muted-ink">
                  “
                </span>
                <SampleTag />
              </div>
              <blockquote className="mt-8 flex-1">
                <p className="max-w-[26ch] text-[28px] leading-[1.2] font-normal tracking-[-0.02em] text-ink md:text-[36px] lg:text-[40px]">
                  {t.quote}
                </p>
              </blockquote>
              <div className="mt-10 flex items-center gap-4 border-t border-hairline pt-6">
                <Avatar photo={t.photo} name={t.name} className="size-16" />
                <div className="min-w-0">
                  <div className="text-[15px] font-medium text-ink">{t.name}</div>
                  <div className="ax-small text-muted-ink">{t.role}</div>
                </div>
                <span className="ax-label ml-auto hidden text-muted-ink md:block">{t.context}</span>
              </div>
            </div>
          </Tabs.Panel>
        ))}
      </Tabs.Root>
    </div>
  )
}
