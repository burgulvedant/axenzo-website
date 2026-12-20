import type { Metadata } from "next"
import Image from "next/image"
import { Eyebrow, SectionHeader } from "@/components/brand"
import { Faq } from "@/components/faq"
import { DeliveryMotion, MonitorMotion, ProcessMapMotion } from "@/components/motion/motions"
import heroValley from "@/assets/photos/hero-valley.jpg"

export const metadata: Metadata = {
  title: "How we work",
  description: "Three phases that keep you in control: Blueprint, Build, Run. Inside them, the four steps every project follows.",
}

export default function HowWeWorkPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-[5] [mask-image:linear-gradient(to_bottom,black_0%,black_25%,transparent_60%)]" style={{ backgroundImage: "linear-gradient(var(--ax-hairline) 1px, transparent 1px), linear-gradient(90deg, var(--ax-hairline) 1px, transparent 1px)", backgroundSize: "56px 56px" }} />
        <div className="ax-container relative z-10 pt-16 lg:pt-24">
          <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:items-end">
            <div>
              <Eyebrow>How we work</Eyebrow>
              <h1 className="ax-display max-w-[14ch]">From business challenge to working systems.</h1>
            </div>
            <div className="flex flex-col gap-6">
              <div className="ax-body text-muted-ink">
                Three phases that keep you in control: Blueprint, Build, Run. Inside them, the four steps every project follows.
              </div>
            </div>
          </div>
        </div>
        <div className="relative -z-10 -mt-4 h-[360px] md:-mt-12 md:h-[480px] lg:-mt-24 lg:h-[580px]">
          <Image src={heroValley} alt="A road winding through a green valley under low cloud" className="size-full object-cover saturate-[.7]" />
          <div aria-hidden className="absolute inset-x-0 top-0 h-[50%] bg-gradient-to-b from-ground via-ground/75 via-30% to-ground/0" />
          <div aria-hidden className="absolute inset-x-0 bottom-0 h-[40%] bg-gradient-to-t from-ground to-ground/0" />
        </div>
        <div className="ax-container relative z-10 -mt-[110px] md:-mt-[170px] lg:-mt-[210px]">
          <div className="border border-hairline bg-surface p-6 shadow-lift md:p-8 lg:p-10">
            <h2 className="sr-only">The four steps</h2>
            <div className="hidden grid-cols-4 gap-x-6 lg:grid">
              <span className="ax-label col-span-2 border-b border-ink pb-2">Blueprint</span>
              <span className="ax-label border-b border-ink pb-2">Build</span>
              <span className="ax-label border-b border-ink pb-2">Run</span>
            </div>
            <ol className="grid gap-x-6 md:grid-cols-2 lg:grid-cols-4">
              <li className="flex flex-col gap-2 border-b border-hairline py-6 lg:border-b-0">
                <span className="ax-label text-muted-ink">01</span>
                <h3 className="ax-h4">Understand</h3>
                <p className="ax-small text-muted-ink">
                  We study your workflows, challenges and business requirements.
                </p>
              </li>
              <li className="flex flex-col gap-2 border-b border-hairline py-6 lg:border-b-0">
                <span className="ax-label text-muted-ink">02</span>
                <h3 className="ax-h4">Design</h3>
                <p className="ax-small text-muted-ink">
                  We identify opportunities and design the right system for your needs.
                </p>
              </li>
              <li className="flex flex-col gap-2 border-b border-hairline py-6 lg:border-b-0">
                <span className="ax-label text-muted-ink">03</span>
                <h3 className="ax-h4">Build & integrate</h3>
                <p className="ax-small text-muted-ink">
                  We build custom software, AI-powered workflows and connected tools.
                </p>
              </li>
              <li className="flex flex-col gap-2 border-b border-hairline py-6 lg:border-b-0">
                <span className="ax-label text-muted-ink">04</span>
                <h3 className="ax-h4">Improve</h3>
                <p className="ax-small text-muted-ink">
                  We monitor performance, refine workflows and help systems scale.
                </p>
              </li>
            </ol>
          </div>
        </div>
      </section>
      <section aria-label="The three phases" className="ax-container ax-section">
        <SectionHeader index={1} label="Three phases" />
        <div className="mt-12 flex flex-col gap-4">
          <article aria-labelledby="phase-0" className="grid min-w-0 border border-hairline bg-surface lg:grid-cols-2">
            <div className="flex min-w-0 flex-col p-6 md:p-10 lg:p-12 ">
              <div className="flex items-center justify-between gap-4 border-b border-hairline pb-4">
                <span className="ax-label text-ink">Phase 01 · Blueprint</span>
                <span className="ax-label text-muted-ink">Understand · Design</span>
              </div>
              <h2 id="phase-0" className="ax-h2 mt-8">Map & plan.</h2>
              <p className="ax-body mt-5 max-w-[52ch] text-muted-ink">
                We map your end-to-end process and uncover bottlenecks, then give you a plan for implementation before any work begins.
              </p>
              <dl className="mt-8 grid border-t border-hairline md:grid-cols-2">
                <div className="border-b border-hairline py-4 md:odd:pr-6">
                  <dt className="ax-label text-muted-ink">Deliverables</dt>
                  <dd className="mt-1.5 text-[15px]">Process diagram, prioritised solution plan, quote.</dd>
                </div>
                <div className="border-b border-hairline py-4 md:odd:pr-6">
                  <dt className="ax-label text-muted-ink">From you</dt>
                  <dd className="mt-1.5 text-[15px]">Access to your team for interviews, sample data.</dd>
                </div>
              </dl>
              <div data-confirm="true" className="border-l border-dashed pl-4 border-ink mt-8">
                <p className="mt-2 font-mono text-[12px] leading-snug tracking-[0.02em] text-muted-ink">
                  <span className="font-medium text-ink">[confirm]</span>
                  The report calls the Blueprint a short paid phase (1–2 weeks) ending in a fixed-price quote. Confirm before it is said.
                </p>
              </div>
            </div>
            <div className="flex min-w-0 items-center border-t border-hairline bg-ground bg-[linear-gradient(var(--ax-hairline)_1px,transparent_1px),linear-gradient(90deg,var(--ax-hairline)_1px,transparent_1px)] bg-[size:24px_24px] p-4 md:p-10 lg:border-t-0 lg:border-l">
              <ProcessMapMotion className="w-full" />
            </div>
          </article>
          <article aria-labelledby="phase-1" className="grid min-w-0 border border-hairline bg-surface lg:grid-cols-2">
            <div className="flex min-w-0 flex-col p-6 md:p-10 lg:p-12 lg:order-2">
              <div className="flex items-center justify-between gap-4 border-b border-hairline pb-4">
                <span className="ax-label text-ink">Phase 02 · Build</span>
                <span className="ax-label text-muted-ink">Build & integrate</span>
              </div>
              <h2 id="phase-1" className="ax-h2 mt-8">Iterative delivery.</h2>
              <p className="ax-body mt-5 max-w-[52ch] text-muted-ink">
                We implement your solution in short sprints. You review and approve each phase, and working modules are delivered incrementally: automated workflows, integrations, dashboards.
              </p>
              <dl className="mt-8 grid border-t border-hairline md:grid-cols-2">
                <div className="border-b border-hairline py-4 md:odd:pr-6">
                  <dt className="ax-label text-muted-ink">Deliverables</dt>
                  <dd className="mt-1.5 text-[15px]">Working modules, delivered in stages.</dd>
                </div>
                <div className="border-b border-hairline py-4 md:odd:pr-6">
                  <dt className="ax-label text-muted-ink">From you</dt>
                  <dd className="mt-1.5 text-[15px]">Review and approval at each phase.</dd>
                </div>
              </dl>
              <div data-confirm="true" className="border-l border-dashed pl-4 border-ink mt-8">
                <p className="mt-2 font-mono text-[12px] leading-snug tracking-[0.02em] text-muted-ink">
                  <span className="font-medium text-ink">[confirm]</span>
                  The report promises the first piece live “in weeks, not months”. Confirm before it is said.
                </p>
              </div>
            </div>
            <div className="flex min-w-0 items-center border-t border-hairline bg-ground bg-[linear-gradient(var(--ax-hairline)_1px,transparent_1px),linear-gradient(90deg,var(--ax-hairline)_1px,transparent_1px)] bg-[size:24px_24px] p-4 md:p-10 lg:border-t-0 lg:order-1 lg:border-r">
              <DeliveryMotion className="w-full" />
            </div>
          </article>
          <article aria-labelledby="phase-2" className="grid min-w-0 border border-hairline bg-surface lg:grid-cols-2">
            <div className="flex min-w-0 flex-col p-6 md:p-10 lg:p-12 ">
              <div className="flex items-center justify-between gap-4 border-b border-hairline pb-4">
                <span className="ax-label text-ink">Phase 03 · Run</span>
                <span className="ax-label text-muted-ink">Improve</span>
              </div>
              <h2 id="phase-2" className="ax-h2 mt-8">Support & improve.</h2>
              <p className="ax-body mt-5 max-w-[52ch] text-muted-ink">
                Once live, we continuously improve the solution, add features and resolve any issues as your business grows.
              </p>
              <dl className="mt-8 grid border-t border-hairline md:grid-cols-2">
                <div className="border-b border-hairline py-4 md:odd:pr-6">
                  <dt className="ax-label text-muted-ink">Deliverables</dt>
                  <dd className="mt-1.5 text-[15px]">Ongoing improvements and support.</dd>
                </div>
                <div className="border-b border-hairline py-4 md:odd:pr-6">
                  <dt className="ax-label text-muted-ink">From you</dt>
                  <dd className="mt-1.5 text-[15px]">Feedback and new requirements as the business evolves.</dd>
                </div>
              </dl>
              <div data-confirm="true" className="border-l border-dashed pl-4 border-ink mt-8">
                <p className="mt-2 font-mono text-[12px] leading-snug tracking-[0.02em] text-muted-ink">
                  <span className="font-medium text-ink">[confirm]</span>
                  The report has AXENZO hosting and monitoring client systems (or self-hosting) on a retainer. Confirm before it is said.
                </p>
              </div>
            </div>
            <div className="flex min-w-0 items-center border-t border-hairline bg-ground bg-[linear-gradient(var(--ax-hairline)_1px,transparent_1px),linear-gradient(90deg,var(--ax-hairline)_1px,transparent_1px)] bg-[size:24px_24px] p-4 md:p-10 lg:border-t-0 lg:border-l">
              <MonitorMotion className="w-full" />
            </div>
          </article>
        </div>
      </section>
      <section aria-labelledby="faq-title" className="ax-container pb-[var(--ax-section)]">
        <SectionHeader index={2} label="Questions" />
        <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
          <h2 id="faq-title" className="ax-h2">Frequently asked questions.</h2>
          <Faq
            items={[
              { q: "What does AXENZO actually do?", a: "AXENZO builds custom software, AI-powered solutions and business automations that simplify everyday operations. We help businesses reduce repetitive work, connect disconnected tools and build systems around their specific workflows." },
              { q: "What kind of businesses can work with AXENZO?", a: "" },
              { q: "Can AXENZO automate our existing business processes?", a: "" },
              { q: "How do we get started with AXENZO?", a: "" },
              { q: "What services does AXENZO provide?", a: "" },
              { q: "Can you integrate the tools and software we already use?", a: "" },
            ]}
          />
        </div>
      </section>
    </>
  )
}
