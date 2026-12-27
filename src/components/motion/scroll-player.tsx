"use client"

import type { PlayerRef } from "@remotion/player"
import { Easing, interpolate } from "remotion"
import { useEffect, useRef, useState, type ComponentType } from "react"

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
type PlayerComponent = typeof import("@remotion/player").Player

/**
 * The Remotion Player is loaded on its own, after the page is interactive, so
 * it never delays hydration. It is warmed up when the browser is idle and
 * cached for every block on the page.
 */
let playerModule: Promise<PlayerComponent> | undefined
let loadedPlayer: PlayerComponent | undefined
function loadPlayer() {
  playerModule ??= import("@remotion/player").then((m) => (loadedPlayer = m.Player))
  return playerModule
}
function warmPlayer() {
  const idle = (window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }).requestIdleCallback
  if (idle) idle(() => void loadPlayer(), { timeout: 1500 })
  else window.setTimeout(() => void loadPlayer(), 300)
}

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches
const STEPS = Array.from({ length: 21 }, (_, i) => i / 20)

/**
 * Shows the real, still component, and swaps in a Remotion Player that plays
 * once when the block scrolls into view (or straight away if it is already in
 * view when the page becomes interactive). Reduced motion never plays. With
 * `loop` (ms) it replays after that pause while still on screen, and again
 * whenever it scrolls back into view. `playOnLoad` hides the still until the
 * first play starts, so the finished frame does not flash first; it is shown
 * anyway after 1.5 s if playback cannot start.
 *
 * "In view" means `threshold` of the block is visible, or half the viewport is
 * filled by it, whichever is less, so tall blocks on phones still trigger.
 * If the Player cannot start within a moment, the block falls back to its
 * still, so content is never blank.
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
  const [pending, setPending] = useState(playOnLoad)
  const [PlayerC, setPlayerC] = useState<PlayerComponent | undefined>(undefined)
  const inView = useRef(false)
  const played = useRef(false)
  const stateRef = useRef<State>("static")
  const timer = useRef<number | undefined>(undefined)
  stateRef.current = state

  // The still is never kept hidden for long, whatever happens.
  useEffect(() => {
    if (!playOnLoad) return
    const t = window.setTimeout(() => setPending(false), 1500)
    return () => window.clearTimeout(t)
  }, [playOnLoad])

  // Watch the block for its whole life: layout that settles late (fonts,
  // images) and scrolling that happened before hydration are both covered.
  useEffect(() => {
    const el = wrap.current
    if (!el) return
    if (reducedMotion()) {
      setPending(false)
      return
    }
    warmPlayer()
    setState((s) => (s === "static" ? "armed" : s))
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
        } else if (!on && !played.current) {
          setPending(false)
        }
      },
      { threshold: STEPS },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      window.clearTimeout(timer.current)
    }
  }, [threshold, loop])

  // The Player renders at the still's exact size.
  useEffect(() => {
    const el = wrap.current
    if (!el || state === "static") return
    const measure = () => setSize({ w: Math.round(el.offsetWidth), h: Math.round(el.offsetHeight) })
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [state])

  // Fetch the Player when a block is about to play (usually already warm).
  useEffect(() => {
    if (state !== "playing" || PlayerC) return
    if (loadedPlayer) return setPlayerC(() => loadedPlayer)
    let live = true
    loadPlayer()
      .then((P) => live && setPlayerC(() => P))
      .catch(() => {
        if (!live) return
        setState("static")
        setPending(false)
      })
    return () => {
      live = false
    }
  }, [state, PlayerC])

  const sized = !!size && size.w > 0 && size.h > 0
  const showPlayer = state === "playing" && !!PlayerC && sized

  useEffect(() => {
    if (!showPlayer) return
    let raf = 0
    let tries = 0
    let p: PlayerRef | null = null
    const onEnded = () => {
      setState("static")
      if (loop) timer.current = window.setTimeout(() => inView.current && setState("playing"), loop)
    }
    const start = () => {
      p = player.current
      if (!p) {
        if (tries++ < 60) raf = requestAnimationFrame(start)
        return
      }
      p.addEventListener("ended", onEnded)
      p.seekTo(0)
      p.play()
      setPending(false)
    }
    start()
    // Fallback: if playback has not begun, show the still instead.
    const guard = window.setTimeout(() => {
      if (!player.current?.isPlaying() && (player.current?.getCurrentFrame() ?? 0) === 0) {
        setState("static")
        setPending(false)
      }
    }, 1200)
    return () => {
      cancelAnimationFrame(raf)
      window.clearTimeout(guard)
      p?.removeEventListener("ended", onEnded)
    }
  }, [showPlayer, loop])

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
      {showPlayer && PlayerC && size && (
        <div className="absolute inset-0">
          <PlayerC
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
