import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { buttonVariants } from "@/components/ui/button"
import { Eyebrow, SectionHeader } from "@/components/brand"
import { Faq } from "@/components/faq"
import { ScopeMotion } from "@/components/motion/motions"
import field from "@/assets/photos/field.jpg"

export const metadata: Metadata = {
  title: "Pricing",
  description: "Every business has different needs. We scope each project around your requirements, complexity and goals, with transparent pricing tailored to the solution we build.",
}

export default function PricingPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-[5] [mask-image:linear-gradient(to_bottom,black_0%,black_25%,transparent_60%)]" style={{ backgroundImage: "linear-gradient(var(--ax-hairline) 1px, transparent 1px), linear-gradient(90deg, var(--ax-hairline) 1px, transparent 1px)", backgroundSize: "56px 56px" }} />
        <div className="ax-container relative z-10 pt-16 lg:pt-24">
          <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:items-end">
            <div>
              <Eyebrow>Pricing</Eyebrow>
              <h1 className="ax-display max-w-[14ch]">One solution. Built around your needs.</h1>
            </div>
            <div className="flex flex-col gap-6">
              <div className="ax-body text-muted-ink">
                <span className="text-ink">No fixed packages. No unnecessary features.</span>
                Every business has different needs. We scope each project around your requirements, complexity and goals, with transparent pricing tailored to the solution we build.
              </div>
            </div>
          </div>
        </div>
        <div className="relative -z-10 mt-6 h-[360px] md:mt-8 md:h-[480px] lg:mt-6 lg:h-[560px]">
          <Image src={field} alt="Wheat field under a low evening sun" className="size-full object-cover saturate-[.7]" />
          <div aria-hidden className="absolute inset-x-0 top-0 h-[50%] bg-gradient-to-b from-ground via-ground/75 via-30% to-ground/0" />
          <div aria-hidden className="absolute inset-x-0 bottom-0 h-[40%] bg-gradient-to-t from-ground to-ground/0" />
        </div>
        <div className="ax-container relative z-10 -mt-[110px] md:-mt-[170px] lg:-mt-[210px]">
          <div className="border border-hairline bg-surface p-6 shadow-lift md:p-8 lg:p-10">
            <h2 className="ax-label mb-2 text-muted-ink">What determines your project cost?</h2>
            <ol className="grid md:grid-cols-2 lg:grid-cols-4">
              <li className="flex flex-col gap-8 border-b border-hairline py-8 md:odd:pr-6 md:even:border-l md:even:pl-6 lg:border-b-0 lg:border-l lg:px-6 lg:first:border-l-0 lg:first:pl-0">
                <span className="ax-numeral text-ink">01</span>
                <span className="ax-h4 max-w-[18ch]">Project scope and requirements</span>
              </li>
              <li className="flex flex-col gap-8 border-b border-hairline py-8 md:odd:pr-6 md:even:border-l md:even:pl-6 lg:border-b-0 lg:border-l lg:px-6 lg:first:border-l-0 lg:first:pl-0">
                <span className="ax-numeral text-ink">02</span>
                <span className="ax-h4 max-w-[18ch]">Complexity of workflows and automations</span>
              </li>
              <li className="flex flex-col gap-8 border-b border-hairline py-8 md:odd:pr-6 md:even:border-l md:even:pl-6 lg:border-b-0 lg:border-l lg:px-6 lg:first:border-l-0 lg:first:pl-0">
                <span className="ax-numeral text-ink">03</span>
                <span className="ax-h4 max-w-[18ch]">Third-party integrations and APIs</span>
              </li>
              <li className="flex flex-col gap-8 border-b border-hairline py-8 md:odd:pr-6 md:even:border-l md:even:pl-6 lg:border-b-0 lg:border-l lg:px-6 lg:first:border-l-0 lg:first:pl-0">
                <span className="ax-numeral text-ink">04</span>
                <span className="ax-h4 max-w-[18ch]">Deployment, support and maintenance</span>
              </li>
            </ol>
          </div>
        </div>
      </section>
      <section aria-labelledby="scope-title" className="ax-container ax-section">
        <SectionHeader index={1} label="Scoping" />
        <div className="mt-12 flex flex-wrap items-end justify-between gap-6">
          <h2 id="scope-title" className="ax-h2 max-w-[20ch]">No number before the work is understood.</h2>
          <Link className={buttonVariants()} href="/contact">
            Discuss a project
            <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 256 256" data-icon="inline-end">
              <path d="M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z" />
            </svg>
          </Link>
        </div>
        <article className="mt-12 grid min-w-0 border border-hairline bg-surface lg:grid-cols-2">
          <div className="flex min-w-0 flex-col p-6 md:p-10 lg:p-12">
            <p className="ax-h4 max-w-[40ch]">
              We work with you to understand your business, identify opportunities for improvement and develop a solution that fits your workflow and budget.
            </p>
            <ol className="mt-8 border-t border-ink">
              <li className="grid grid-cols-[3rem_1fr] border-b border-hairline py-5">
                <span className="ax-label pt-1 text-muted-ink">01</span>
                <div>
                  <h3 className="ax-h4">Understand</h3>
                  <p className="ax-small mt-1.5 text-muted-ink">
                    We study your workflows, challenges and business requirements.
                  </p>
                </div>
              </li>
              <li className="grid grid-cols-[3rem_1fr] border-b border-hairline py-5">
                <span className="ax-label pt-1 text-muted-ink">02</span>
                <div>
                  <h3 className="ax-h4">Design</h3>
                  <p className="ax-small mt-1.5 text-muted-ink">
                    We identify opportunities and design the right system for your needs.
                  </p>
                </div>
              </li>
              <li className="grid grid-cols-[3rem_1fr] border-b border-hairline py-5">
                <span className="ax-label pt-1 text-muted-ink">03</span>
                <div>
                  <h3 className="ax-h4">Plan & quote</h3>
                  <p className="ax-small mt-1.5 text-muted-ink">
                    We map your end-to-end process and uncover bottlenecks, then give you a plan for implementation before any work begins.
                  </p>
                </div>
              </li>
            </ol>
            <div data-confirm="true" className="border-l border-dashed pl-4 border-ink mt-8">
              <p className="mt-2 font-mono text-[12px] leading-snug tracking-[0.02em] text-muted-ink">
                <span className="font-medium text-ink">[confirm]</span>
                The report calls the Blueprint a short paid phase (1–2 weeks) ending in a fixed-price quote. Confirm before it is said.
              </p>
            </div>
          </div>
          <div className="flex min-w-0 items-center border-t border-hairline bg-ground bg-[linear-gradient(var(--ax-hairline)_1px,transparent_1px),linear-gradient(90deg,var(--ax-hairline)_1px,transparent_1px)] bg-[size:24px_24px] p-4 md:p-10 lg:border-t-0 lg:border-l">
            <ScopeMotion className="w-full" />
          </div>
        </article>
      </section>
      <section aria-labelledby="faq-title" className="ax-container pb-[var(--ax-section)]">
        <SectionHeader index={2} label="Questions" />
        <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
          <h2 id="faq-title" className="ax-h2">Pricing questions.</h2>
          <div className="flex flex-col gap-6">
            <Faq
              items={[
                { q: "Do you have fixed packages?", a: "No fixed packages. No unnecessary features. We scope each project around your requirements, complexity and goals, with transparent pricing tailored to the solution we build." },
                { q: "How is a project paid for?", a: "" },
              ]}
            />
            <div data-confirm="true" className="border-l border-dashed pl-4 border-ink">
              <p className="mt-2 font-mono text-[12px] leading-snug tracking-[0.02em] text-muted-ink">
                <span className="font-medium text-ink">[confirm]</span>
                Answer 2 is from the web report (“Fixed for Blueprint; then milestone payments for Build”). The site doesn't say how projects are paid. Confirm before it is said.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
