"use client"

import { Player, type PlayerRef } from "@remotion/player"
import { Easing, interpolate } from "remotion"
import { useEffect, useLayoutEffect, useRef, useState, type ComponentType } from "react"

/** One slow ease for everything: no spring, no bounce. */
const ease = Easing.bezier(0.22, 0.61, 0.36, 1)

/**
 * Progress 0→1 between two frames. With no frame (the still page) it is 1,
 * so every composition's last frame matches the static render exactly.
 */
export function progress(frame: number | undefined, from: number, to: number) {
  if (frame === undefined) return 1
  return interpolate(frame, [from, to], [0, 1], { easing: ease, extrapolateLeft: "clamp", extrapolateRight: "clamp" })
}

export const mix = (a: number, b: number, t: number) => a + (b - a) * t

/** Fade and short rise, used by every interface screen. */
export function rise(frame: number | undefined, t: number, distance = 6) {
  if (frame === undefined) return undefined
  return { opacity: t, translate: `0 ${mix(distance, 0, t)}px` }
}

type State = "static" | "armed" | "playing"

/**
 * True once the first page load has finished. A block that mounts later (a
 * tab the visitor just clicked) may hide its still and play from the start;
 * blocks present at page load always show their finished still straight away,
 * so nothing is ever blank while the scripts arrive.
 */
let booted = false
if (typeof window !== "undefined") {
  const done = () => window.setTimeout(() => (booted = true), 1500)
  if (document.readyState === "complete") done()
  else window.addEventListener("load", done, { once: true })
}

/**
 * Shows the real, still component, and swaps in a Remotion Player that plays
 * once when the block scrolls into view. A block already mostly on screen at
 * load stays still unless `playOnLoad` is set. Reduced motion never plays.
 * With `loop` (ms) it replays after that pause while still on screen, and
 * again whenever it scrolls back into view.
 */
export function ScrollPlayer({
  component,
  durationInFrames,
  children,
  threshold = 0.45,
  playOnLoad = false,
  loop,
  className,
}: {
  component: ComponentType<Record<string, unknown>>
  durationInFrames: number
  children: React.ReactNode
  threshold?: number
  playOnLoad?: boolean
  loop?: number
  className?: string
}) {
  const wrap = useRef<HTMLDivElement>(null)
  const player = useRef<PlayerRef>(null)
  const [state, setState] = useState<State>("static")
  const [size, setSize] = useState<{ w: number; h: number } | null>(null)
  const [pending, setPending] = useState(false)
  useLayoutEffect(() => {
    if (playOnLoad && booted) setPending(true)
  }, [playOnLoad])
  const inView = useRef(false)
  const timer = useRef<number | undefined>(undefined)

  // Decide on first frame whether to play now, arm for scroll, or stay still.
  useEffect(() => {
    const el = wrap.current
    if (!el) return
    let io: IntersectionObserver | undefined
    const raf = requestAnimationFrame(() => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setPending(false)
      const r = el.getBoundingClientRect()
      const visible = Math.max(0, Math.min(r.bottom, window.innerHeight) - Math.max(r.top, 0))
      if (visible >= threshold * r.height) {
        if (playOnLoad && booted) setState("playing")
        else {
          setPending(false)
          if (loop) timer.current = window.setTimeout(() => inView.current && setState("playing"), loop)
        }
        return
      }
      setPending(false)
      setState("armed")
      io = new IntersectionObserver(
        ([e]) => {
          if (e.isIntersecting) {
            setState("playing")
            io?.disconnect()
          }
        },
        { threshold: Math.min(threshold, 0.3) },
      )
      io.observe(el)
    })
    return () => {
      cancelAnimationFrame(raf)
      io?.disconnect()
    }
  }, [threshold, playOnLoad, loop])

  // Looping blocks replay when they come back into view.
  useEffect(() => {
    const el = wrap.current
    if (!el || !loop || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const io = new IntersectionObserver(
      ([e]) => {
        const was = inView.current
        inView.current = e.isIntersecting
        if (e.isIntersecting && !was) setState((s) => (s === "static" ? "playing" : s))
        if (!e.isIntersecting) window.clearTimeout(timer.current)
      },
      { threshold: 0.35 },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      window.clearTimeout(timer.current)
    }
  }, [loop])

  // The Player renders at the still's exact size.
  useEffect(() => {
    const el = wrap.current
    if (!el || state === "static") return
    const ro = new ResizeObserver(() => setSize({ w: Math.round(el.offsetWidth), h: Math.round(el.offsetHeight) }))
    ro.observe(el)
    return () => ro.disconnect()
  }, [state])

  useEffect(() => {
    if (state !== "playing" || !size || !size.w || !size.h) return
    const p = player.current
    if (!p) return
    const onEnded = () => {
      setState("static")
      if (loop) timer.current = window.setTimeout(() => inView.current && setState("playing"), loop)
    }
    setPending(false)
    p.addEventListener("ended", onEnded)
    p.seekTo(0)
    p.play()
    return () => p.removeEventListener("ended", onEnded)
  }, [state, size, loop])

  // A block hidden at this breakpoint has no size; it stays a still.
  const showPlayer = state !== "static" && size && size.w > 0 && size.h > 0

  return (
    <div
      ref={wrap}
      className={`relative ${className ?? ""}`}
      data-motion={state}
      data-onload={pending ? "pending" : undefined}
    >
      <div data-still style={showPlayer ? { visibility: "hidden" } : undefined}>
        {children}
      </div>
      {showPlayer && (
        <div className="absolute inset-0">
          <Player
            ref={player}
            component={component}
            durationInFrames={durationInFrames}
            fps={30}
            compositionWidth={size.w}
            compositionHeight={size.h}
            style={{ width: size.w, height: size.h, overflow: "visible" }}
            controls={false}
            playbackRate={1.5}
            clickToPlay={false}
            doubleClickToFullscreen={false}
            spaceKeyToPlayOrPause={false}
            moveToBeginningWhenEnded={false}
            initiallyShowControls={false}
          />
        </div>
      )}
    </div>
  )
}
