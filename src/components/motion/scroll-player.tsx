"use client"

import { Easing, interpolate } from "remotion"
import { useEffect, useRef, useState, type ReactNode } from "react"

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

/** Frames per second of every composition, and the speed they play at. */
const FPS = 30
const RATE = 1.5

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches
const STEPS = Array.from({ length: 21 }, (_, i) => i / 20)

/**
 * Shows the real, still component, and plays an animated copy of it once when
 * the block scrolls into view (or straight away if it is already in view when
 * the page becomes interactive). Reduced motion never plays. With `loop` (ms)
 * it replays after that pause while still on screen, and again whenever it
 * scrolls back into view.
 *
 * The animation is driven by its own clock: each frame is worked out from the
 * time since it started, so it always moves forward and always finishes, even
 * if the browser drops frames. The still is hidden only once the animation has
 * actually advanced, and comes back when it ends. A watchdog returns to the
 * still if the animation has not finished within its length plus one second.
 *
 * "In view" means `threshold` of the block is visible, or half the viewport is
 * filled by it, whichever is less, so tall blocks on phones still trigger.
 * The still is never hidden before the animation is moving, so `playOnLoad`
 * no longer hides anything; a block in view when the page becomes interactive
 * simply plays straight away.
 */
export function ScrollPlayer({
  render,
  durationInFrames,
  children,
  threshold = 0.45,
  loop,
  className,
}: {
  render: (frame: number) => ReactNode
  durationInFrames: number
  children: ReactNode
  threshold?: number
  playOnLoad?: boolean
  loop?: number
  className?: string
}) {
  const wrap = useRef<HTMLDivElement>(null)
  const [state, setState] = useState<State>("static")
  const [frame, setFrame] = useState(-1)
  const inView = useRef(false)
  const played = useRef(false)
  const stateRef = useRef<State>("static")
  const timer = useRef<number | undefined>(undefined)
  useEffect(() => {
    stateRef.current = state
  }, [state])

  // Watch the block for its whole life: layout that settles late (fonts,
  // images) and scrolling that happened before hydration are both covered.
  useEffect(() => {
    const el = wrap.current
    if (!el) return
    if (reducedMotion()) return
    const arm = requestAnimationFrame(() => setState((s) => (s === "static" ? "armed" : s)))
    const io = new IntersectionObserver(
      ([e]) => {
        const h = el.offsetHeight
        const need = Math.min(threshold * h, window.innerHeight * 0.5)
        const on = h > 0 && e.isIntersecting && e.intersectionRect.height >= need - 1
        const was = inView.current
        inView.current = on
        if (!e.isIntersecting) window.clearTimeout(timer.current)
        if (on && !was) {
          if (!played.current || (loop && stateRef.current !== "playing")) {
            played.current = true
            window.clearTimeout(timer.current)
            setState("playing")
          }
        }
      },
      { threshold: STEPS },
    )
    io.observe(el)
    return () => {
      cancelAnimationFrame(arm)
      io.disconnect()
      window.clearTimeout(timer.current)
    }
  }, [threshold, loop])

  // Play: one clock, started once per play, always ends in the still.
  useEffect(() => {
    if (state !== "playing") return
    const last = durationInFrames - 1
    const lengthMs = (last / (FPS * RATE)) * 1000
    const t0 = performance.now()
    let raf = 0
    let done = false
    const finish = () => {
      if (done) return
      done = true
      cancelAnimationFrame(raf)
      window.clearTimeout(watchdog)
      setFrame(-1)
      setState("static")
      if (loop) timer.current = window.setTimeout(() => inView.current && setState("playing"), loop)
    }
    const step = () => {
      const f = Math.min(last, Math.floor(((performance.now() - t0) / 1000) * FPS * RATE))
      setFrame(f)
      if (f >= last) return finish()
      raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    const watchdog = window.setTimeout(finish, lengthMs + 1000)
    return () => {
      done = true
      cancelAnimationFrame(raf)
      window.clearTimeout(watchdog)
      setFrame(-1)
    }
  }, [state, durationInFrames, loop])

  // The animated copy replaces the still only while it is really advancing.
  const animating = state === "playing" && frame >= 1

  return (
    <div
      ref={wrap}
      className={`relative ${className ?? ""}`}
      data-motion={state}
      data-frame={animating ? frame : undefined}
    >
      <div data-still style={animating ? { visibility: "hidden" } : undefined}>
        {children}
      </div>
      {animating && (
        <div className="absolute inset-0" aria-hidden>
          {render(frame)}
        </div>
      )}
    </div>
  )
}
