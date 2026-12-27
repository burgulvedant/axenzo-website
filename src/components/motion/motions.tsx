"use client"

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
 * Each animation renders the very same component the page shows as a still,
 * driven frame by frame, so the last frame of every animation is the still.
 */
type MotionProps = { className?: string; playOnLoad?: boolean }

/** Turn an interface screen into a block that plays once on scroll. */
function screenMotion(Screen: ComponentType<FrameProps>, durationInFrames: number) {
  function Motion({ className, playOnLoad }: MotionProps) {
    return (
      <ScrollPlayer
        render={(frame) => <Screen className="w-full" frame={frame} />}
        durationInFrames={durationInFrames}
        threshold={0.5}
        className={className}
        playOnLoad={playOnLoad}
      >
        <Screen className="w-full" />
      </ScrollPlayer>
    )
  }
  Motion.displayName = `${Screen.name}Motion`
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
    <ScrollPlayer render={(frame) => <Ledger frame={frame} />} durationInFrames={120} playOnLoad={playOnLoad} loop={6000} className={className}>
      <Ledger />
    </ScrollPlayer>
  )
}

export function RailMotion({ className }: MotionProps) {
  return (
    <ScrollPlayer render={(frame) => <Rail steps={railSteps} frame={frame} />} durationInFrames={90} threshold={0.6} className={className}>
      <Rail steps={railSteps} />
    </ScrollPlayer>
  )
}

export function FrameMotion({ className }: MotionProps) {
  return (
    <ScrollPlayer render={(frame) => <RecordingFrame frame={frame} />} durationInFrames={66} threshold={0.5} className={className}>
      <RecordingFrame />
    </ScrollPlayer>
  )
}

export function PrincipleMotion({ kind, className }: MotionProps & { kind: number }) {
  return (
    <ScrollPlayer render={(frame) => <PrincipleArt kind={kind} frame={frame} />} durationInFrames={90} threshold={0.6} className={className}>
      <PrincipleArt kind={kind} />
    </ScrollPlayer>
  )
}
