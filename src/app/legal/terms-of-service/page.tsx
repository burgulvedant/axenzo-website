import type { Metadata } from "next"
import { Eyebrow } from "@/components/brand"

export const metadata: Metadata = {
  title: "Terms of service",
  description: "We help businesses turn manual tasks and repetitive processes into smart, automated workflows.",
}

export default function LegalTermsOfServicePage() {
  return (
    <>
      <section className="relative isolate overflow-hidden pb-[var(--ax-section)]">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-[5] [mask-image:linear-gradient(to_bottom,black_0%,black_40%,transparent_100%)]" style={{ backgroundImage: "linear-gradient(var(--ax-hairline) 1px, transparent 1px), linear-gradient(90deg, var(--ax-hairline) 1px, transparent 1px)", backgroundSize: "56px 56px" }} />
        <div className="ax-container relative z-10 pt-16 lg:pt-24">
          <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:items-end">
            <div>
              <Eyebrow>Legal</Eyebrow>
              <h1 className="ax-display max-w-[14ch]">Terms of service</h1>
            </div>
          </div>
        </div>
      </section>
      <section className="ax-container pb-[var(--ax-section)]">
        <div data-gap="true" className="border border-dashed px-3 py-2 font-mono text-[12px] leading-snug tracking-[0.02em] border-ink text-ink flex items-start gap-2 max-w-[720px]">
          <span className="font-medium">[gap]</span>
          <span className="text-muted-ink">
            AXENZO's own legal text. The live page is a Framer template written for another company (“Monitor, Inc.”, monitor.io), so none of it is used here.
          </span>
        </div>
      </section>
    </>
  )
}
