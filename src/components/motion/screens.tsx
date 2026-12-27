import { Gap, StatusDot } from "@/components/brand"
import { progress, mix, rise } from "@/components/motion/scroll-player"
import { railLines, railSteps, tools } from "@/content/site"
import { cn } from "@/lib/utils"

/**
 * The still pieces behind every animation: the hero ledger, the workflow rail,
 * the recording frame, the "Illustrative" interface screens and the About line
 * drawings. Each takes an optional `frame`; with none it renders the finished
 * still, which is what the page shows and what the last frame of motion matches.
 */

export type FrameProps = { frame?: number; className?: string }

function LedgerColumn({
  label,
  footer,
  variant,
  children,
  className,
  spine = 1,
}: {
  label: string
  footer: string
  variant: "today" | "system"
  children: React.ReactNode
  className?: string
  spine?: number
}) {
  return (
    <div data-ledger={variant} className={cn("flex min-w-0 flex-col", className)}>
      <div className="ax-label flex items-center gap-2 pb-3 text-ink">
        {"system" === variant && <span aria-hidden className="size-2 bg-lime" />}
        {label}
      </div>
      <ol
        className={cn(
          "relative flex flex-col",
          "today" === variant ? "border-t border-dashed border-muted-ink" : "border-t border-ink",
        )}
      >
        {"system" === variant && (
          <span
            aria-hidden
            className="absolute top-0 bottom-0 left-[15px] z-[1] w-px origin-top bg-ink"
            style={
              spine < 1
                ? {
                    scale: `1 ${spine}`,
                  }
                : undefined
            }
          />
        )}
        {children}
      </ol>
      <div className="ax-label mt-3 text-muted-ink">{footer}</div>
    </div>
  )
}
function LedgerRow({
  index,
  variant,
  offset = 0,
  selected,
  children,
  motion,
}: {
  index: number
  variant: "today" | "system"
  offset?: number
  selected?: boolean
  children: React.ReactNode
  motion?: { x: number; opacity: number; node: number; selected: number }
}) {
  const h = String(index).padStart(2, "0")
  return "today" === variant ? (
    <li className="flex min-h-12 items-center gap-4 border-b border-dashed border-muted-ink py-3">
      <span className="ax-label w-6 shrink-0 text-muted-ink">{h}</span>
      <span
        className="flex min-w-0 flex-1 text-[15px] text-ink md:pl-[var(--drift)]"
        style={{
          "--drift": `${offset}px`,
        } as React.CSSProperties}
      >
        {children}
      </span>
    </li>
  ) : (
    <li
      aria-current={selected || undefined}
      className={cn(
        "relative flex min-h-12 items-center gap-4 border-b border-hairline py-3 pr-3",
        selected && !motion && "bg-lime-soft",
      )}
    >
      {selected && motion && (
        <span
          aria-hidden
          className="absolute inset-0 bg-lime-soft"
          style={{
            opacity: motion.selected,
          }}
        />
      )}
      <span
        aria-hidden
        className="relative z-10 ml-[11px] size-[9px] shrink-0 border border-ink bg-surface"
        style={
          motion
            ? {
                opacity: motion.node,
              }
            : undefined
        }
      />
      <span
        className="relative flex min-w-0 flex-1 items-center gap-4"
        style={
          motion
            ? {
                translate: `${motion.x}px 0`,
                opacity: motion.opacity,
              }
            : undefined
        }
      >
        <span className="ax-label w-6 shrink-0 text-muted-ink">{h}</span>
        <span className="flex min-w-0 flex-1 text-[15px] text-ink">{children}</span>
      </span>
    </li>
  )
}
function LedgerArrow({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center justify-center", className)} aria-hidden>
      <span className="flex size-10 items-center justify-center bg-lime text-lime-ink">
        <svg viewBox="0 0 16 16" className="size-4 rotate-90 lg:rotate-0" fill="none">
          <path d="M2 8h11M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
        </svg>
      </span>
    </div>
  )
}
const todayTools = tools.slice(0, 5),
  todayDrift = [0, 18, 6, 26, 10],
  systemDrift = [22, 8, 30, 14, 24]
function RowTag({ children, opacity }: { children: React.ReactNode; opacity?: number }) {
  return (
    <span
      className="ax-label ml-auto shrink-0 pl-3 text-[10px] text-muted-ink"
      style={{
        opacity: opacity,
      }}
    >
      {children}
    </span>
  )
}
export function Ledger({ frame }: FrameProps) {
  const c = progress(frame, 0, 60),
    d = progress(frame, 80, 104)
  return (
    <div className="grid items-start gap-6 lg:grid-cols-[1fr_auto_1fr] lg:gap-10">
      <LedgerColumn variant="today" label="Today" footer="5 tools · copied by hand">
        {todayTools.map((c, d) => {
          const e =
            frame === undefined
              ? 1
              : mix(1, 0.35, progress(frame, 4 + 7 * d, 10 + 7 * d) - progress(frame, 12 + 7 * d, 20 + 7 * d))
          return (
            <LedgerRow key={c} index={d + 1} variant="today" offset={todayDrift[d]}>
              <span
                className="flex w-full items-center"
                style={{
                  opacity: e,
                }}
              >
                {c}
                <RowTag>manual</RowTag>
              </span>
            </LedgerRow>
          )
        })}
      </LedgerColumn>
      <LedgerArrow className="lg:pt-32" />
      <LedgerColumn variant="system" label="With a system" footer="1 system · every step logged" spine={c}>
        {railSteps.map((c, e) => {
          const f = progress(frame, 8 + 10 * e, 44 + 10 * e),
            g = frame === undefined ? 1 : progress(frame, 50 + 8 * e, 62 + 8 * e)
          return (
            <LedgerRow
              key={c}
              index={e + 1}
              variant="system"
              selected={0 === e}
              motion={
                frame === undefined
                  ? undefined
                  : {
                      x: mix(systemDrift[e], 0, f),
                      opacity: mix(0.25, 1, f),
                      node: progress(frame, 10 + 12 * e, 22 + 12 * e),
                      selected: d,
                    }
              }
            >
              <span className="flex w-full items-center">
                {c}
                {0 === e ? (
                  <span
                    className="ml-auto flex items-center gap-2 pl-3"
                    style={{
                      opacity: g,
                    }}
                  >
                    <StatusDot />
                    <span className="ax-label text-[10px] text-ink">live</span>
                  </span>
                ) : (
                  <RowTag opacity={g}>auto</RowTag>
                )}
              </span>
            </LedgerRow>
          )
        })}
      </LedgerColumn>
    </div>
  )
}
export function Rail({ steps, frame }: FrameProps & { steps: string[] }) {
  const d = progress(frame, 0, 64)
  return (
    <ol className="relative grid grid-cols-1 gap-x-6 md:grid-cols-2 lg:grid-cols-5">
      <span
        aria-hidden
        className="absolute top-0 right-0 left-0 hidden h-px origin-left bg-dark-muted lg:block"
        style={
          frame === undefined
            ? undefined
            : {
                scale: `${d} 1`,
              }
        }
      />
      {steps.map((a, d) => {
        const e = progress(frame, 6 + 12 * d, 30 + 12 * d)
        return (
          <li key={a} className="relative flex flex-col gap-3 pt-6 pb-8">
            <span
              aria-hidden
              className="absolute top-0 right-0 left-0 h-px origin-left bg-dark-muted lg:hidden"
              style={
                frame === undefined
                  ? undefined
                  : {
                      scale: `${e} 1`,
                    }
              }
            />
            <span
              aria-hidden
              className={`absolute -top-[4px] left-0 size-[9px] border ${0 === d ? "border-lime bg-lime" : "border-dark-ink bg-dark"}`}
              style={
                frame === undefined
                  ? undefined
                  : {
                      opacity: e,
                    }
              }
            />
            <div
              className="flex flex-col gap-3"
              style={
                frame === undefined
                  ? undefined
                  : {
                      opacity: e,
                      translate: `0 ${mix(6, 0, e)}px`,
                    }
              }
            >
              <span className="ax-label text-dark-muted">{String(d + 1).padStart(2, "0")}</span>
              <span className="ax-h4 text-dark-ink">{a}</span>
              <span className="ax-small max-w-[22ch] text-dark-muted">{railLines[d]}</span>
            </div>
          </li>
        )
      })}
    </ol>
  )
}
const frameCorners = [
  "top-0 left-0 border-t border-l origin-top-left",
  "top-0 right-0 border-t border-r origin-top-right",
  "bottom-0 left-0 border-b border-l origin-bottom-left",
  "bottom-0 right-0 border-b border-r origin-bottom-right",
]
export function RecordingFrame({ frame, src }: FrameProps & { src?: string }) {
  const d = progress(frame, 0, 24),
    e = progress(frame, 6, 36),
    f = progress(frame, 24, 60),
    g = frame === undefined
  return (
    <figure className="flex flex-col gap-3">
      <div className="relative flex aspect-video w-full items-center justify-center">
        <span
          aria-hidden
          className="absolute inset-0 border border-dashed border-dark-muted"
          style={
            g
              ? undefined
              : {
                  opacity: e,
                }
          }
        />
        {frameCorners.map((a) => (
          <span
            key={a}
            aria-hidden
            className={`absolute size-4 border-dark-ink ${a}`}
            style={
              g
                ? undefined
                : {
                    scale: d,
                  }
            }
          />
        ))}
        {src ? (
          <video
            className="absolute inset-0 size-full object-cover"
            src={src}
            muted={true}
            loop={true}
            playsInline={true}
            autoPlay={g}
            style={
              g
                ? undefined
                : {
                    opacity: f,
                  }
            }
          />
        ) : (
          <div
            className="flex flex-col items-center gap-2 px-6 text-center"
            style={
              g
                ? undefined
                : {
                    opacity: f,
                  }
            }
          >
            <span className="ax-label text-dark-ink">[recording] 16:9 · 8 seconds · loop</span>
            <span className="ax-small max-w-[40ch] text-dark-muted">
              AXENZO’s own screen recording of one workflow goes here. Nothing is shown until it arrives.
            </span>
          </div>
        )}
      </div>
    </figure>
  )
}
function Screen({
  title,
  children,
  className,
  bodyClassName,
}: {
  title: string
  children: React.ReactNode
  className?: string
  bodyClassName?: string
}) {
  return (
    <div className={cn("overflow-hidden rounded-[2px] border border-hairline bg-surface shadow-lift", className)}>
      <div className="flex h-9 items-center gap-3 border-b border-hairline bg-ground px-3">
        <span aria-hidden className="flex gap-1.5">
          {[0, 1, 2].map((a) => (
            <span key={a} className="size-2 border border-muted-ink/60" />
          ))}
        </span>
        <span className="ax-label truncate text-[11px] text-ink">{title}</span>
        <span className="ax-label ml-auto shrink-0 text-[10px] text-muted-ink">Illustrative</span>
      </div>
      <div className={cn("p-4", bodyClassName)}>{children}</div>
    </div>
  )
}
const intakeFields = [
  ["Customer", "Returning · matched"],
  ["Item", "Steel bracket"],
  ["Quantity", "40"],
  ["Needed by", "Friday"],
  ["Channel", "WhatsApp"],
]
export function IntakeScreen({ className, frame }: FrameProps) {
  return (
    <Screen
      title="Enquiries · WhatsApp → CRM"
      className={className}
      bodyClassName="grid gap-3 p-4 sm:grid-cols-[1fr_1fr]"
    >
      <div className="flex flex-col gap-2.5 border border-hairline bg-ground p-3">
        <span className="ax-label text-[10px] text-muted-ink">WhatsApp · 09:41</span>
        <p
          className="max-w-[90%] self-start border border-hairline bg-surface px-3 py-2 text-[12.5px] leading-snug text-ink"
          style={rise(frame, progress(frame, 0, 16), 8)}
        >
          Hi, we need 40 units of the steel brackets by Friday. Same address as last time.
        </p>
        <p
          className="max-w-[90%] self-end bg-ink px-3 py-2 text-[12.5px] leading-snug text-dark-ink"
          style={rise(frame, progress(frame, 58, 74), 8)}
        >
          Thanks! 40 × steel brackets, delivery Friday. We’ll confirm shortly.
        </p>
        <span className="ax-label self-end text-[10px] text-muted-ink" style={rise(frame, progress(frame, 66, 80), 0)}>
          Drafted by assistant · sent after approval
        </span>
      </div>
      <div className="flex flex-col border border-hairline">
        <div
          className="flex items-center gap-2 border-b border-hairline px-3 py-2.5"
          style={rise(frame, progress(frame, 12, 24), 0)}
        >
          <StatusDot />
          <span className="text-[12.5px] font-medium text-ink">New order request</span>
        </div>
        <dl className="flex-1 px-3 py-1">
          {intakeFields.map(([a, d], e) => (
            <div key={a} className="flex justify-between gap-3 border-b border-hairline py-2 last:border-b-0">
              <dt className="ax-label text-[10px] text-muted-ink">{a}</dt>
              <dd className="text-[12px] text-ink" style={rise(frame, progress(frame, 20 + 7 * e, 32 + 7 * e), 0)}>
                {d}
              </dd>
            </div>
          ))}
        </dl>
        <div
          className="flex items-center gap-2 border-t border-hairline p-2.5"
          style={rise(frame, progress(frame, 78, 92), 4)}
        >
          <span className="flex h-8 items-center bg-lime px-3 text-[12px] font-medium text-lime-ink">Approve</span>
          <span className="flex h-8 items-center border border-hairline px-3 text-[12px] text-ink">Edit</span>
        </div>
      </div>
    </Screen>
  )
}
const workflowSteps = [
  {
    t: "Form submitted",
    m: "Website · enquiry form",
    time: "09:02:14",
  },
  {
    t: "Checked and enriched",
    m: "Duplicate check · company lookup",
    time: "09:02:15",
  },
  {
    t: "Record created",
    m: "CRM · new lead",
    time: "09:02:16",
  },
  {
    t: "Team notified",
    m: "Slack · #sales",
    time: "09:02:16",
  },
  {
    t: "Added to weekly report",
    m: "Spreadsheet · pipeline",
    time: "Fri 18:00",
  },
]
export function WorkflowScreen({ className, frame }: FrameProps) {
  const d = progress(frame, 4, 76)
  return (
    <Screen title="Workflow · New enquiry" className={className}>
      <ol className="relative">
        <span
          aria-hidden
          className="absolute top-3 bottom-3 left-[7px] w-px origin-top bg-ink"
          style={
            frame === undefined
              ? undefined
              : {
                  scale: `1 ${d}`,
                }
          }
        />
        {workflowSteps.map((a, d) => {
          const e = progress(frame, 4 + 15 * d, 18 + 15 * d),
            f = d === workflowSteps.length - 1
          return (
            <li key={a.t} className="relative flex items-start gap-3 py-2">
              <span
                aria-hidden
                className={`relative z-10 mt-1 size-[15px] shrink-0 border border-ink ${f ? "bg-surface" : "bg-ink"}`}
                style={
                  frame === undefined || f
                    ? undefined
                    : {
                        backgroundColor: e < 0.5 ? "var(--ax-surface)" : undefined,
                      }
                }
              >
                {!f && (
                  <svg
                    viewBox="0 0 16 16"
                    className="size-full text-dark-ink"
                    fill="none"
                    style={
                      frame === undefined
                        ? undefined
                        : {
                            opacity: e < 0.5 ? 0 : 1,
                          }
                    }
                  >
                    <path d="M4 8.5l2.5 2.5L12 5.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" />
                  </svg>
                )}
              </span>
              <span className="min-w-0 flex-1" style={rise(frame, e, 4)}>
                <span className="block text-[13px] text-ink">{a.t}</span>
                <span className="block font-mono text-[10.5px] text-muted-ink">{a.m}</span>
              </span>
              <span className="font-mono text-[10.5px] text-muted-ink" style={rise(frame, e, 0)}>
                {a.time}
              </span>
            </li>
          )
        })}
      </ol>
      <div
        className="mt-2 flex items-center justify-between border-t border-hairline pt-3"
        style={rise(frame, progress(frame, 80, 94), 0)}
      >
        <span className="ax-label text-[10px] text-muted-ink">Handoffs by hand</span>
        <span className="font-mono text-[13px] text-ink">0</span>
      </div>
    </Screen>
  )
}
const integrationTools = ["Email", "Forms", "WhatsApp", "CRM", "Spreadsheets", "Slack", "Accounting", "Inventory"]
export function IntegrationsScreen({ className, frame }: FrameProps) {
  const d = integrationTools.length,
    e = progress(frame, 0, 14)
  return (
    <Screen title="Integrations · One system" className={className} bodyClassName="p-0">
      <div className="relative aspect-[4/3] w-full">
        <svg aria-hidden viewBox="0 0 400 300" className="absolute inset-0 size-full">
          {integrationTools.map((a, e) => {
            const f = (e / d) * Math.PI * 2 - Math.PI / 2,
              g = progress(frame, 12 + 7 * e, 32 + 7 * e),
              h = 200 + 150 * Math.cos(f) * g,
              i = 150 + 108 * Math.sin(f) * g
            return (
              <line
                key={e}
                x1="200"
                y1="150"
                x2={h}
                y2={i}
                stroke="var(--ax-ink)"
                strokeWidth="1"
                strokeDasharray={e % 3 == 2 ? "3 3" : undefined}
              />
            )
          })}
        </svg>
        {integrationTools.map((a, e) => {
          const f = (e / d) * Math.PI * 2 - Math.PI / 2,
            g = progress(frame, 26 + 7 * e, 38 + 7 * e)
          return (
            <span
              key={a}
              className="absolute -translate-x-1/2 -translate-y-1/2 border border-hairline bg-surface px-2 py-1 font-mono text-[10.5px] whitespace-nowrap text-ink"
              style={{
                left: `${50 + 37.5 * Math.cos(f)}%`,
                top: `${50 + 36 * Math.sin(f)}%`,
                ...(frame === undefined
                  ? {}
                  : {
                      opacity: g,
                    }),
              }}
            >
              {a}
            </span>
          )
        })}
        <span
          className="absolute top-1/2 left-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 bg-ink px-3 py-2 text-[12px] font-medium text-dark-ink"
          style={
            frame === undefined
              ? undefined
              : {
                  opacity: e,
                }
          }
        >
          <span aria-hidden className="size-2 bg-lime" />
          Your system
        </span>
      </div>
    </Screen>
  )
}
const dashboardStats = [
    {
      k: "Open enquiries",
      v: "24",
      d: "+6 today",
    },
    {
      k: "To dispatch",
      v: "61",
      d: "12 due today",
    },
    {
      k: "Exceptions",
      v: "3",
      d: "need a person",
    },
  ],
  dashboardBars = [42, 58, 51, 66, 73, 61, 80],
  weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
  dashboardExceptions = [
    {
      t: "Stock below reorder level",
      m: "SKU 1042 · Warehouse B",
      sel: true,
    },
    {
      t: "Invoice unpaid after 14 days",
      m: "Account 0381",
    },
    {
      t: "Order missing a delivery slot",
      m: "Order 7719",
    },
  ]
export function DashboardScreen({ className, frame }: FrameProps) {
  const d = progress(frame, 4, 40)
  return (
    <Screen title="Operations · Today" className={className}>
      <div className="grid grid-cols-3 gap-2">
        {dashboardStats.map((a) => (
          <div key={a.k} className="border border-hairline p-3">
            <div className="ax-label text-[10px] text-muted-ink">{a.k}</div>
            <div className="mt-2 font-mono text-[26px] leading-none text-ink">
              {frame === undefined ? a.v : String(Math.round(Number(a.v) * d))}
            </div>
            <div className="mt-1.5 text-[11px] text-muted-ink">{a.d}</div>
          </div>
        ))}
      </div>
      <div className="mt-3 border border-hairline p-3">
        <div className="flex items-center justify-between">
          <span className="ax-label text-[10px] text-muted-ink">Orders processed · 7 days</span>
          <span className="ax-label text-[10px] text-muted-ink">Auto · Manual</span>
        </div>
        <div className="mt-3 flex h-24 items-end gap-2">
          {dashboardBars.map((a, d) => (
            <div key={d} className="flex flex-1 flex-col items-center gap-1.5">
              <div
                className="flex w-full max-w-[22px] origin-bottom flex-col justify-end"
                style={{
                  height: `${a}px`,
                  ...(frame === undefined
                    ? {}
                    : {
                        scale: `1 ${progress(frame, 18 + 5 * d, 40 + 5 * d)}`,
                      }),
                }}
              >
                <div
                  className="w-full border border-b-0 border-ink bg-ground"
                  style={{
                    height: "22%",
                  }}
                />
                <div
                  className="w-full bg-ink"
                  style={{
                    height: "78%",
                  }}
                />
              </div>
              <span className="font-mono text-[9px] text-muted-ink">{weekDays[d]}</span>
            </div>
          ))}
        </div>
      </div>
      <ul className="mt-3 border-t border-hairline">
        {dashboardExceptions.map((a, d) => (
          <li
            key={a.t}
            style={rise(frame, progress(frame, 58 + 9 * d, 72 + 9 * d), 4)}
            className={`flex items-center gap-3 border-b border-hairline px-2 py-2.5 ${a.sel ? "bg-lime-soft" : ""}`}
          >
            {a.sel ? <StatusDot /> : <span aria-hidden className="size-2 border border-muted-ink" />}
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[12.5px] text-ink">{a.t}</span>
              <span className="block truncate font-mono text-[10px] text-muted-ink">{a.m}</span>
            </span>
            <span className="ax-label shrink-0 text-[10px] text-ink">Review</span>
          </li>
        ))}
      </ul>
    </Screen>
  )
}
const portalStages = ["Received", "Inspected", "Approved", "Closed"],
  portalTickets = [
    {
      id: "RT-2041",
      item: "Water purifier · 7L",
      stage: 1,
      sel: true,
    },
    {
      id: "RT-2040",
      item: "Ceiling fan · 1200mm",
      stage: 2,
    },
    {
      id: "RT-2038",
      item: "Mixer grinder · 750W",
      stage: 3,
    },
    {
      id: "RT-2035",
      item: "Air cooler · 40L",
      stage: 0,
    },
  ]
export function PortalScreen({ className, frame }: FrameProps) {
  return (
    <Screen title="Returns & warranty · Portal" className={className}>
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 gap-1">
          {["All", "Open", "Waiting on us"].map((a, c) => (
            <span
              key={a}
              className={`ax-label shrink-0 border px-2 py-1 text-[10px] ${2 === c ? "border-ink bg-ink text-dark-ink" : "border-hairline text-muted-ink"}`}
            >
              {a}
            </span>
          ))}
        </div>
        <span className="ax-label shrink-0 text-[10px] text-muted-ink">4 of 4</span>
      </div>
      <div className="mt-3 border-t border-ink">
        <div className="grid grid-cols-[4.5rem_1fr_auto] gap-3 border-b border-hairline px-2 py-2 font-mono text-[9.5px] tracking-[0.06em] text-muted-ink uppercase">
          <span>Ticket</span>
          <span>Item</span>
          <span>Stage</span>
        </div>
        {portalTickets.map((a, d) => (
          <div
            key={a.id}
            style={rise(frame, progress(frame, 4 + 8 * d, 18 + 8 * d), 4)}
            className={`grid grid-cols-[4.5rem_1fr_auto] items-center gap-3 border-b border-hairline px-2 py-2.5 ${a.sel ? "bg-lime-soft" : ""}`}
          >
            <span className="flex items-center gap-2 font-mono text-[11px] text-ink">
              {a.sel && <StatusDot />}
              {a.id}
            </span>
            <span className="truncate text-[12.5px] text-ink">{a.item}</span>
            <span className="flex items-center gap-1" role="img" aria-label={portalStages[a.stage]}>
              {portalStages.map((e, f) => (
                <span
                  key={e}
                  className={`h-1.5 w-4 ${f <= a.stage && (frame === undefined || progress(frame, 30 + 6 * d + 6 * f, 36 + 6 * d + 6 * f) >= 1) ? "bg-ink" : "border border-hairline"}`}
                />
              ))}
            </span>
          </div>
        ))}
      </div>
      <div
        className="mt-3 grid grid-cols-[1fr_auto] items-center gap-3 border border-hairline p-3"
        style={rise(frame, progress(frame, 74, 90), 6)}
      >
        <div className="min-w-0">
          <div className="ax-label text-[10px] text-muted-ink">RT-2041 · Next step</div>
          <div className="mt-1 truncate text-[12.5px] text-ink">Inspection photos received · approve replacement?</div>
        </div>
        <span className="ax-label border border-ink px-2 py-1 text-[10px] text-ink">Approve</span>
      </div>
    </Screen>
  )
}
const processSteps = [
    {
      t: "Enquiry",
      m: "WhatsApp · email",
    },
    {
      t: "Quote",
      m: "Spreadsheet",
    },
    {
      t: "Order entry",
      m: "Typed twice",
      flag: true,
    },
    {
      t: "Stock check",
      m: "Phone call",
    },
    {
      t: "Dispatch",
      m: "Courier portal",
    },
    {
      t: "Invoice",
      m: "Accounting",
    },
  ],
  processPlan = ["Automate order entry", "Connect stock to accounting", "One weekly report"]
export function ProcessMapScreen({ className, frame }: FrameProps) {
  return (
    <Screen title="Blueprint · Order to dispatch" className={className}>
      <ol className="grid grid-cols-2 gap-x-5 gap-y-4 sm:grid-cols-3">
        {processSteps.map((a, d) => {
          const e = progress(frame, 2 + 8 * d, 16 + 8 * d),
            f = a.flag && (frame === undefined || frame >= 62)
          return (
            <li
              key={a.t}
              className={`relative border p-2.5 ${f ? "border-ink bg-lime-soft" : "border-hairline bg-surface"}`}
              style={rise(frame, e, 6)}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] text-muted-ink">{String(d + 1).padStart(2, "0")}</span>
                {f ? <StatusDot /> : <span aria-hidden className="size-2 border border-muted-ink" />}
              </div>
              <div className="mt-2 text-[12.5px] text-ink">{a.t}</div>
              <div className="font-mono text-[10px] text-muted-ink">{a.m}</div>
            </li>
          )
        })}
      </ol>
      <div
        className="mt-3 flex items-center justify-between border-y border-hairline py-2"
        style={rise(frame, progress(frame, 62, 72), 0)}
      >
        <span className="ax-label text-[10px] text-ink">Bottleneck · order entry</span>
        <span className="font-mono text-[10px] text-muted-ink">same order typed into 2 tools</span>
      </div>
      <div className="mt-3">
        <div className="ax-label text-[10px] text-muted-ink">Plan, in order</div>
        <ol className="mt-1.5">
          {processPlan.map((a, d) => (
            <li
              key={a}
              className="flex items-center gap-3 border-b border-hairline py-1.5 last:border-b-0"
              style={rise(frame, progress(frame, 70 + 7 * d, 82 + 7 * d), 4)}
            >
              <span className="font-mono text-[10px] text-muted-ink">{String(d + 1).padStart(2, "0")}</span>
              <span className="text-[12px] text-ink">{a}</span>
            </li>
          ))}
        </ol>
      </div>
    </Screen>
  )
}
const deliveryModules = [
  {
    t: "Order intake automation",
    m: "WhatsApp → order record",
    s: "Live",
  },
  {
    t: "Stock sync with accounting",
    m: "Inventory ↔ accounting",
    s: "Your review",
    sel: true,
  },
  {
    t: "Dispatch dashboard",
    m: "Today's orders by courier",
    s: "Next",
  },
]
export function DeliveryScreen({ className, frame }: FrameProps) {
  return (
    <Screen title="Build · Stage 2 of 3" className={className}>
      <div className="grid grid-cols-3 gap-1.5">
        {["Stage 1", "Stage 2", "Stage 3"].map((a, d) => {
          const e = progress(frame, 4 + 10 * d, 22 + 10 * d)
          return (
            <div key={a}>
              <div className="h-1.5 w-full border border-ink">
                <div
                  className={`h-full origin-left ${0 === d ? "bg-ink" : 1 === d ? "bg-ink/40" : ""}`}
                  style={
                    frame === undefined
                      ? undefined
                      : {
                          scale: `${e} 1`,
                        }
                  }
                />
              </div>
              <div className="mt-1.5 font-mono text-[10px] text-muted-ink">{a}</div>
            </div>
          )
        })}
      </div>
      <ul className="mt-4 border-t border-ink">
        {deliveryModules.map((a, d) => (
          <li
            key={a.t}
            className={`flex items-center gap-3 border-b border-hairline px-2 py-3 ${a.sel ? "bg-lime-soft" : ""}`}
            style={rise(frame, progress(frame, 30 + 10 * d, 44 + 10 * d), 4)}
          >
            {a.sel ? (
              <StatusDot />
            ) : (
              <span aria-hidden className={`size-2 border border-ink ${"Live" === a.s ? "bg-ink" : ""}`} />
            )}
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[12.5px] text-ink">{a.t}</span>
              <span className="block truncate font-mono text-[10px] text-muted-ink">{a.m}</span>
            </span>
            <span className="ax-label shrink-0 text-[10px] text-ink">{a.s}</span>
          </li>
        ))}
      </ul>
      <div
        className="mt-3 grid grid-cols-[1fr_auto] items-center gap-3 border border-hairline p-3"
        style={rise(frame, progress(frame, 70, 86), 6)}
      >
        <div className="min-w-0">
          <div className="ax-label text-[10px] text-muted-ink">Waiting on you</div>
          <div className="mt-1 truncate text-[12.5px] text-ink">Review stock sync before it goes live</div>
        </div>
        <span className="flex h-8 items-center bg-lime px-3 text-[12px] font-medium text-lime-ink">Approve</span>
      </div>
    </Screen>
  )
}
const monitorRows = [
  {
    t: "Order intake",
    bars: [5, 7, 6, 8, 9, 7, 10],
    ok: true,
  },
  {
    t: "Stock sync",
    bars: [6, 6, 7, 6, 8, 8, 9],
    ok: true,
  },
  {
    t: "Weekly report",
    bars: [0, 0, 0, 0, 10, 0, 0],
    ok: true,
  },
  {
    t: "Invoice reminders",
    bars: [3, 4, 2, 5, 4, 3, 1],
    ok: false,
  },
]
export function MonitorScreen({ className, frame }: FrameProps) {
  return (
    <Screen title="Run · This week" className={className}>
      <div className="grid grid-cols-[1fr_auto_auto] items-center gap-x-4 border-b border-ink pb-2 font-mono text-[9.5px] tracking-[0.06em] text-muted-ink uppercase">
        <span>Automation</span>
        <span>Mon–Sun</span>
        <span>Status</span>
      </div>
      <ul>
        {monitorRows.map((a, d) => {
          const e = progress(frame, 6 + 10 * d, 30 + 10 * d),
            f = !a.ok && (frame === undefined || frame >= 56)
          return (
            <li
              key={a.t}
              className={`grid grid-cols-[1fr_auto_auto] items-center gap-x-4 border-b border-hairline px-2 py-2.5 ${f ? "bg-lime-soft" : ""}`}
            >
              <span className="truncate text-[12.5px] text-ink" style={rise(frame, e, 0)}>
                {a.t}
              </span>
              <span className="flex h-5 items-end gap-[3px]">
                {a.bars.map((a, d) => (
                  <span
                    key={d}
                    className={`w-[5px] origin-bottom ${a ? "bg-ink" : "border-b border-hairline"}`}
                    style={{
                      height: a ? `${2 * a}px` : "1px",
                      ...(frame === undefined
                        ? {}
                        : {
                            scale: `1 ${e}`,
                          }),
                    }}
                  />
                ))}
              </span>
              <span className="flex w-16 items-center justify-end gap-2">
                {f ? <StatusDot /> : <span aria-hidden className="size-2 border border-ink bg-ink" />}
                <span className="ax-label text-[10px] text-ink">{f ? "Check" : "OK"}</span>
              </span>
            </li>
          )
        })}
      </ul>
      <div className="mt-3 border border-hairline p-3" style={rise(frame, progress(frame, 66, 84), 6)}>
        <div className="ax-label text-[10px] text-muted-ink">Improvement queued</div>
        <div className="mt-1 text-[12.5px] text-ink">Add returns to the weekly report</div>
      </div>
    </Screen>
  )
}
export function PrincipleArt({ kind, frame }: FrameProps & { kind: number }) {
  return (
    <svg aria-hidden viewBox="0 0 240 160" className="block h-auto w-full">
      {0 === kind && <PrincipleGrid frame={frame} />}
      {1 === kind && <PrincipleNetwork frame={frame} />}
      {2 === kind && <PrincipleStack frame={frame} />}
    </svg>
  )
}
const INK = "var(--ax-ink)",
  HAIRLINE = "var(--ax-hairline)",
  LIME = "var(--ax-accent)"
function PrincipleGrid({ frame }: FrameProps) {
  const c = progress(frame, 4, 64),
    d = progress(frame, 60, 76)
  return (
    <g>
      {Array.from(
        {
          length: 40,
        },
        (e, f) => {
          const g = f % 8,
            h = Math.floor(f / 8),
            i = frame === undefined || (8 * h + g) / 40 <= c
          return (
            <rect
              key={f}
              x={24 + 25 * g}
              y={18 + 25 * h}
              width="17"
              height="17"
              fill={2 === h && 5 === g && (frame === undefined || d > 0.5) ? LIME : "none"}
              stroke={i ? INK : HAIRLINE}
              strokeWidth="1"
            />
          )
        },
      )}
      <line
        x1={20}
        x2={220}
        y1={18 + 125 * c}
        y2={18 + 125 * c}
        stroke={INK}
        strokeWidth="1"
        strokeDasharray="2 3"
        opacity={frame === undefined ? 0 : 1 - d}
      />
    </g>
  )
}
function PrincipleNetwork({ frame }: FrameProps) {
  const c = [
      [30, 80],
      [90, 36],
      [90, 124],
      [150, 60],
      [150, 112],
      [210, 80],
    ],
    d = [
      [0, 2],
      [2, 3],
      [3, 5],
    ],
    e = progress(frame, 30, 76)
  return (
    <g>
      {[
        [0, 1],
        [0, 2],
        [1, 3],
        [2, 4],
        [1, 4],
        [2, 3],
        [3, 5],
        [4, 5],
      ].map(([f, g], h) => {
        const i = d.some(([a, b]) => a === f && b === g),
          j = i
            ? Math.min(1, Math.max(0, 3 * e - d.findIndex(([a, b]) => a === f && b === g)))
            : progress(frame, 3 * h, 20 + 3 * h),
          [k, l] = c[f],
          [m, n] = c[g]
        return (
          <line
            key={h}
            x1={k}
            y1={l}
            x2={k + (m - k) * j}
            y2={l + (n - l) * j}
            stroke={i ? INK : HAIRLINE}
            strokeWidth={i ? 1.5 : 1}
            strokeDasharray={i ? undefined : "3 3"}
          />
        )
      })}
      {c.map(([c, d], f) => (
        <rect
          key={f}
          x={c - 5}
          y={d - 5}
          width="10"
          height="10"
          fill={5 === f && (frame === undefined || e >= 1) ? LIME : "var(--ax-surface)"}
          stroke={INK}
          strokeWidth="1"
        />
      ))}
    </g>
  )
}
function PrincipleStack({ frame }: FrameProps) {
  const c = [1, 2, 3, 4]
  return (
    <g>
      <line x1="20" x2="220" y1="140" y2="140" stroke={INK} strokeWidth="1" />
      {c.map((d, e) => {
        const f = progress(frame, 6 + 16 * e, 26 + 16 * e)
        return Array.from(
          {
            length: d,
          },
          (g, h) => {
            const i = frame === undefined || f * d > h,
              j = e === c.length - 1 && h === d - 1
            return (
              <rect
                key={`${e}-${h}`}
                x={34 + 48 * e}
                y={140 - (h + 1) * 28}
                width="34"
                height="24"
                fill={j && (frame === undefined || f >= 1) ? LIME : "none"}
                stroke={i ? INK : "none"}
                strokeWidth="1"
              />
            )
          },
        )
      })}
    </g>
  )
}
const scopeDrivers = [
  {
    k: "Scope & requirements",
    v: "3 modules",
    score: 2,
  },
  {
    k: "Workflows & automations",
    v: "5 workflows, 2 with approvals",
    score: 3,
  },
  {
    k: "Integrations & APIs",
    v: "WhatsApp, accounting, courier",
    score: 2,
  },
  {
    k: "Deployment & support",
    v: "Handover and support after launch",
    score: 1,
  },
]
export function ScopeScreen({ className, frame }: FrameProps) {
  return (
    <Screen title="Scope summary · Example project" className={className}>
      <div className="grid grid-cols-[1fr_auto] gap-x-4 border-b border-ink pb-2 font-mono text-[9.5px] tracking-[0.06em] text-muted-ink uppercase">
        <span>Cost driver</span>
        <span>Weight</span>
      </div>
      <ul>
        {scopeDrivers.map((a, d) => {
          const e = progress(frame, 4 + 12 * d, 20 + 12 * d)
          return (
            <li
              key={a.k}
              className="grid grid-cols-[1fr_auto] items-center gap-x-4 border-b border-hairline py-2.5"
              style={rise(frame, e, 4)}
            >
              <span className="min-w-0">
                <span className="block truncate text-[12.5px] text-ink">{a.k}</span>
                <span className="block truncate font-mono text-[10px] text-muted-ink">{a.v}</span>
              </span>
              <span className="flex gap-1" role="img" aria-label={`Weight ${a.score} of 3`}>
                {[0, 1, 2].map((e) => (
                  <span
                    key={e}
                    className={`size-2.5 border border-ink ${e < a.score && (frame === undefined || progress(frame, 12 + 12 * d + 4 * e, 16 + 12 * d + 4 * e) >= 1) ? "bg-ink" : ""}`}
                  />
                ))}
              </span>
            </li>
          )
        })}
      </ul>
      <div className="mt-3 grid gap-2 sm:grid-cols-2" style={rise(frame, progress(frame, 60, 74), 6)}>
        <div className="border border-hairline p-3">
          <div className="ax-label text-[10px] text-muted-ink">Not included</div>
          <div className="mt-1 text-[12.5px] text-ink">Features you don’t need</div>
        </div>
        <div className="flex items-center gap-3 border border-ink bg-lime-soft p-3">
          <StatusDot />
          <div className="min-w-0">
            <div className="ax-label text-[10px] text-muted-ink">Next</div>
            <div className="mt-1 truncate text-[12.5px] text-ink">Quote, from this scope</div>
          </div>
        </div>
      </div>
    </Screen>
  )
}
