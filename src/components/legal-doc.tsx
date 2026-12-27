import { Eyebrow } from "@/components/brand"

export type LegalSection = { title: string; body: string[] }

export function LegalDoc({ title, updated, intro, sections }: { title: string; updated: string; intro: string; sections: LegalSection[] }) {
  return (
    <>
      <section className="relative isolate overflow-hidden pb-[var(--ax-section)]">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-[5] [mask-image:linear-gradient(to_bottom,black_0%,black_40%,transparent_100%)]" style={{ backgroundImage: "linear-gradient(var(--ax-hairline) 1px, transparent 1px), linear-gradient(90deg, var(--ax-hairline) 1px, transparent 1px)", backgroundSize: "56px 56px" }} />
        <div className="ax-container relative z-10 pt-16 lg:pt-24">
          <Eyebrow>Legal</Eyebrow>
          <h1 className="ax-display max-w-[14ch]">{title}</h1>
          <p className="ax-label mt-6 text-muted-ink">Last updated {updated}</p>
        </div>
      </section>
      <section className="ax-container pb-[var(--ax-section)]">
        <div className="max-w-[720px]">
          <p className="ax-lede text-muted-ink">{intro}</p>
          <ol className="mt-12 flex flex-col">
            {sections.map((s, i) => (
              <li key={s.title} className="border-t border-hairline py-8">
                <h2 className="ax-h4">
                  <span className="ax-label mr-3 text-muted-ink">{String(i + 1).padStart(2, "0")}</span>
                  {s.title}
                </h2>
                <div className="mt-4 flex flex-col gap-3 text-[15px] leading-relaxed text-muted-ink">
                  {s.body.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  )
}
