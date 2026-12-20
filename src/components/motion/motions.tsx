"use client"

import { useCurrentFrame } from "remotion"
import type { ComponentType } from "react"

import { ScrollPlayer } from "@/components/motion/scroll-player"
import {
  DashboardScreen,
  DeliveryScreen,
  IntakeScreen,
  IntegrationsScreen,
  Ledger,
  MonitorScreen,
  PortalScreen,
  PrincipleArt,
  ProcessMapScreen,
  Rail,
  RecordingFrame,
  ScopeScreen,
  WorkflowScreen,
  type FrameProps,
} from "@/components/motion/screens"
import { railSteps } from "@/content/site"

/**
 * Remotion compositions wrap the very same components the page renders, so
 * the last frame of every animation is the still page.
 */
const Full = ({ children }: { children: React.ReactNode }) => <div className="w-full">{children}</div>

const LedgerComp = () => (
  <Full>
    <Ledger frame={useCurrentFrame()} />
  </Full>
)
const RailComp = () => (
  <Full>
    <Rail steps={railSteps} frame={useCurrentFrame()} />
  </Full>
)
const FrameComp = () => (
  <Full>
    <RecordingFrame frame={useCurrentFrame()} />
  </Full>
)
const principleComps = [0, 1, 2].map((kind) => {
  const Comp = () => (
    <Full>
      <PrincipleArt kind={kind} frame={useCurrentFrame()} />
    </Full>
  )
  Comp.displayName = `Principle${kind}`
  return Comp
})

type MotionProps = { className?: string; playOnLoad?: boolean }

/** Turn an interface screen into a block that plays once on scroll. */
function screenMotion(Screen: ComponentType<FrameProps>, durationInFrames: number) {
  const Comp = () => (
    <Full>
      <Screen className="w-full" frame={useCurrentFrame()} />
    </Full>
  )
  Comp.displayName = `${Screen.name}Composition`
  function Motion({ className, playOnLoad }: MotionProps) {
    return (
      <ScrollPlayer
        component={Comp}
        durationInFrames={durationInFrames}
        threshold={0.5}
        className={className}
        playOnLoad={playOnLoad}
      >
        <Screen className="w-full" />
      </ScrollPlayer>
    )
  }
  return Motion
}

export const IntakeMotion = screenMotion(IntakeScreen, 96)
export const WorkflowMotion = screenMotion(WorkflowScreen, 96)
export const IntegrationsMotion = screenMotion(IntegrationsScreen, 90)
export const DashboardMotion = screenMotion(DashboardScreen, 96)
export const PortalMotion = screenMotion(PortalScreen, 96)
export const ProcessMapMotion = screenMotion(ProcessMapScreen, 96)
export const DeliveryMotion = screenMotion(DeliveryScreen, 96)
export const MonitorMotion = screenMotion(MonitorScreen, 96)
export const ScopeMotion = screenMotion(ScopeScreen, 96)

/** Hero ledger: plays on load, then replays every 6 seconds while on screen. */
export function LedgerMotion({ playOnLoad = false, className }: MotionProps) {
  return (
    <ScrollPlayer component={LedgerComp} durationInFrames={120} playOnLoad={playOnLoad} loop={6000} className={className}>
      <Ledger />
    </ScrollPlayer>
  )
}

export function RailMotion({ className }: MotionProps) {
  return (
    <ScrollPlayer component={RailComp} durationInFrames={90} threshold={0.6} className={className}>
      <Rail steps={railSteps} />
    </ScrollPlayer>
  )
}

export function FrameMotion({ className }: MotionProps) {
  return (
    <ScrollPlayer component={FrameComp} durationInFrames={66} threshold={0.5} className={className}>
      <RecordingFrame />
    </ScrollPlayer>
  )
}

export function PrincipleMotion({ kind, className }: MotionProps & { kind: number }) {
  return (
    <ScrollPlayer component={principleComps[kind]} durationInFrames={90} threshold={0.6} className={className}>
      <PrincipleArt kind={kind} />
    </ScrollPlayer>
  )
}
