import Image from "next/image"
import Link from "next/link"

import { cn, pad2 } from "@/lib/utils"
import wordmarkDark from "@/assets/brand/wordmark-dark.png"
import wordmarkLight from "@/assets/brand/wordmark-light.png"

/** The AXENZO wordmark, as supplied by AXENZO. `light` is the ink version for pale grounds. */
export function Logo({ className, tone = "light" }: { className?: string; tone?: "light" | "dark" }) {
  return (
    <Link
      href="/"
      aria-label="AXENZO, home"
      className={cn(
        "inline-flex items-center outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-solid",
        tone === "dark" ? "focus-visible:outline-dark-ink" : "focus-visible:outline-ink",
        className,
      )}
    >
      <Image
        src={tone === "dark" ? wordmarkDark : wordmarkLight}
        alt=""
        aria-hidden
        priority
        sizes="132px"
        className="h-[15px] w-auto"
      />
    </Link>
  )
}

/** Label B: a short ink rule and plain words above a page headline. */
export function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("mb-8 flex items-center gap-3 text-[14px] font-medium text-muted-ink", className)}>
      <span aria-hidden className="h-px w-8 bg-ink" />
      {children}
    </div>
  )
}

/** Header A: the section number and its name on an ink rule. */
export function SectionHeader({
  index,
  label,
  tone = "light",
  className,
}: {
  index: number
  label: string
  tone?: "light" | "dark"
  className?: string
}) {
  const dark = tone === "dark"
  return (
    <div
      className={cn(
        "flex items-baseline gap-4 border-t pt-4",
        dark ? "border-dark-ink text-dark-ink" : "border-ink text-ink",
        className,
      )}
    >
      <span className={cn("ax-label", dark ? "text-dark-muted" : "text-muted-ink")}>{pad2(index)}</span>
      <span className="text-[15px] font-medium">{label}</span>
    </div>
  )
}

/** The small lime status dot. */
export function StatusDot({ className }: { className?: string }) {
  return <span aria-hidden className={cn("inline-block size-2 shrink-0 rounded-full bg-lime", className)} />
}

/** A visibly marked gap where AXENZO's own copy has not arrived yet. */
export function Gap({
  note,
  className,
  inline,
  tone = "light",
}: {
  note: string
  className?: string
  inline?: boolean
  tone?: "light" | "dark"
}) {
  const Tag = inline ? "span" : "div"
  return (
    <Tag
      data-gap
      className={cn(
        "border border-dashed px-3 py-2 font-mono text-[12px] leading-snug tracking-[0.02em]",
        tone === "dark" ? "border-dark-muted text-dark-ink" : "border-ink text-ink",
        inline ? "inline-flex items-center gap-2" : "flex items-start gap-2",
        className,
      )}
    >
      <span className="font-medium">[gap]</span>
      <span className={tone === "dark" ? "text-dark-muted" : "text-muted-ink"}>{note}</span>
    </Tag>
  )
}
