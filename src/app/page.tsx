import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { Eyebrow, SectionHeader } from "@/components/brand"
import { Faq } from "@/components/faq"
import { HowStory } from "@/components/how-story"
import { DashboardMotion, FrameMotion, IntakeMotion, IntegrationsMotion, LedgerMotion, RailMotion, WorkflowMotion } from "@/components/motion/motions"
import { TestimonialsFeatured } from "@/components/testimonials"
import forestWater from "@/assets/photos/forest-water.jpg"
import mistForest from "@/assets/photos/mist-forest.jpg"

export const metadata: Metadata = {
  title: { absolute: "AXENZO · Less manual work. Smarter business systems." },
  description: "We help businesses turn manual tasks and repetitive processes into smart, automated workflows.",
}

export default function HomePage() {
  return (
    <>
      <section className="relative isolate overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-[5] [mask-image:linear-gradient(to_bottom,black_0%,black_25%,transparent_60%)]" style={{ backgroundImage: "linear-gradient(var(--ax-hairline) 1px, transparent 1px), linear-gradient(90deg, var(--ax-hairline) 1px, transparent 1px)", backgroundSize: "56px 56px" }} />
        <div className="ax-container relative z-10 pt-16 lg:pt-24">
          <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:items-end">
            <div>
              <Eyebrow>AI, automation and business systems</Eyebrow>
              <h1 className="ax-display max-w-[13ch]">
                <span className="block">Less manual work.</span>
                <span className="block">Smarter business systems.</span>
              </h1>
            </div>
            <div className="flex flex-col gap-6">
              <div className="ax-body text-muted-ink">
                We help businesses turn manual tasks and repetitive processes into smart, automated workflows. Through AI, custom software and integrations, we connect the tools they use and make everyday operations simpler and more efficient.
              </div>
              <div className="flex flex-wrap gap-3">
                <Link className={buttonVariants()} href="/contact">
                  Discuss a project
                  <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 256 256" data-icon="inline-end">
                    <path d="M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z" />
                  </svg>
                </Link>
                <a className={buttonVariants({ variant: "secondary" })} href="#what-we-build">What we build</a>
              </div>
            </div>
          </div>
        </div>
        <div className="relative -z-10 -mt-6 h-[440px] md:-mt-16 md:h-[600px] lg:-mt-28 lg:h-[700px]">
          <Image src={mistForest} alt="Pine forest rising out of morning fog" className="size-full object-cover saturate-[.7]" />
          <div aria-hidden className="absolute inset-x-0 top-0 h-[50%] bg-gradient-to-b from-ground via-ground/75 via-30% to-ground/0" />
          <div aria-hidden className="absolute inset-x-0 bottom-0 h-[40%] bg-gradient-to-t from-ground to-ground/0" />
        </div>
        <div className="ax-container relative z-10 -mt-[150px] md:-mt-[220px] lg:-mt-[260px]">
          <div className="border border-hairline bg-surface p-6 shadow-lift md:p-8 lg:p-10">
            <LedgerMotion playOnLoad />
          </div>
        </div>
      </section>
      <section aria-labelledby="workflow-title" className="mt-[calc(var(--ax-section)*0.75)] bg-dark text-dark-ink">
        <div className="ax-container ax-section">
          <SectionHeader index={1} label="The problem" tone="dark" />
          <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
            <div>
              <h2 id="workflow-title" className="ax-h2">One workflow, end to end.</h2>
              <p className="ax-body mt-6 max-w-[48ch] text-dark-muted">
                Business operations shouldn't slow your business down. Too much time is spent on repetitive tasks, disconnected tools and processes that still depend on manual work. We're here to change that.
              </p>
            </div>
            <ul className="flex flex-col border-t border-dark-hairline">
              <li className="flex items-baseline gap-5 border-b border-dark-hairline py-5">
                <span className="ax-label text-dark-muted">01</span>
                <span className="ax-h3">Repetitive work</span>
              </li>
              <li className="flex items-baseline gap-5 border-b border-dark-hairline py-5">
                <span className="ax-label text-dark-muted">02</span>
                <span className="ax-h3">Disconnected tools</span>
              </li>
              <li className="flex items-baseline gap-5 border-b border-dark-hairline py-5">
                <span className="ax-label text-dark-muted">03</span>
                <span className="ax-h3">Manual processes</span>
              </li>
              <li className="flex items-baseline gap-5 border-b border-dark-hairline py-5">
                <span className="ax-label text-dark-muted">04</span>
                <span className="ax-h3">Limited visibility</span>
              </li>
            </ul>
          </div>
          <div className="mt-20">
            <RailMotion />
          </div>
          <div className="mt-12 flex flex-col gap-4">
            <FrameMotion />
            <div className="flex flex-col gap-6">
              <p className="ax-small text-dark-muted">An example pattern, not a client case study.</p>
            </div>
          </div>
        </div>
      </section>
      <section id="what-we-build" aria-labelledby="build-title" className="ax-container ax-section scroll-mt-16">
        <SectionHeader index={2} label="What we build" />
        <div className="mt-12 flex flex-wrap items-end justify-between gap-6">
          <h2 id="build-title" className="ax-h2 max-w-[20ch]">
            Technology built around the way your business works.
          </h2>
          <Link className={buttonVariants({ variant: "secondary" })} href="/solutions">See solutions</Link>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-4 lg:grid-cols-12">
          <article className="flex min-w-0 flex-col border border-hairline bg-ground lg:col-span-7">
            <div className="flex flex-1 items-center bg-[linear-gradient(var(--ax-hairline)_1px,transparent_1px),linear-gradient(90deg,var(--ax-hairline)_1px,transparent_1px)] bg-[size:24px_24px] p-4 md:p-8">
              <IntakeMotion className="w-full" />
            </div>
            <div className="grid gap-2 border-t border-hairline bg-surface p-5 md:grid-cols-[1fr_auto] md:p-6">
              <div>
                <h3 className="ax-h4">AI agents</h3>
                <p className="ax-small mt-1 max-w-[52ch] text-muted-ink">
                  Intelligent assistants that handle customer queries, business tasks and routine operations.
                </p>
              </div>
              <span className="ax-label text-muted-ink md:text-right">01 · 07</span>
            </div>
          </article>
          <article className="flex min-w-0 flex-col border border-hairline bg-ground lg:col-span-5">
            <div className="flex flex-1 items-center bg-[linear-gradient(var(--ax-hairline)_1px,transparent_1px),linear-gradient(90deg,var(--ax-hairline)_1px,transparent_1px)] bg-[size:24px_24px] p-4 md:p-8">
              <WorkflowMotion className="w-full" />
            </div>
            <div className="grid gap-2 border-t border-hairline bg-surface p-5 md:grid-cols-[1fr_auto] md:p-6">
              <div>
                <h3 className="ax-h4">Workflow automation</h3>
                <p className="ax-small mt-1 max-w-[52ch] text-muted-ink">
                  Automate repetitive processes and reduce manual work across your business.
                </p>
              </div>
              <span className="ax-label text-muted-ink md:text-right">02</span>
            </div>
          </article>
          <article className="flex min-w-0 flex-col border border-hairline bg-ground lg:col-span-5">
            <div className="flex flex-1 items-center bg-[linear-gradient(var(--ax-hairline)_1px,transparent_1px),linear-gradient(90deg,var(--ax-hairline)_1px,transparent_1px)] bg-[size:24px_24px] p-4 md:p-8">
              <IntegrationsMotion className="w-full" />
            </div>
            <div className="grid gap-2 border-t border-hairline bg-surface p-5 md:grid-cols-[1fr_auto] md:p-6">
              <div>
                <h3 className="ax-h4">System integrations</h3>
                <p className="ax-small mt-1 max-w-[52ch] text-muted-ink">
                  Connect your existing tools, platforms and business applications into a single platform.
                </p>
              </div>
              <span className="ax-label text-muted-ink md:text-right">05 · 06</span>
            </div>
          </article>
          <article className="flex min-w-0 flex-col border border-hairline bg-ground lg:col-span-7">
            <div className="flex flex-1 items-center bg-[linear-gradient(var(--ax-hairline)_1px,transparent_1px),linear-gradient(90deg,var(--ax-hairline)_1px,transparent_1px)] bg-[size:24px_24px] p-4 md:p-8">
              <DashboardMotion className="w-full" />
            </div>
            <div className="grid gap-2 border-t border-hairline bg-surface p-5 md:grid-cols-[1fr_auto] md:p-6">
              <div>
                <h3 className="ax-h4">Operational dashboards</h3>
                <p className="ax-small mt-1 max-w-[52ch] text-muted-ink">
                  Bring business data, performance metrics and daily operations into one view.
                </p>
              </div>
              <span className="ax-label text-muted-ink md:text-right">04 · 08</span>
            </div>
          </article>
        </div>
        <ol className="mt-10 grid border-t border-ink md:grid-cols-2 lg:grid-cols-4">
          <li className="flex items-baseline gap-3 border-b border-hairline py-3.5 md:pr-6">
            <span className="ax-label text-muted-ink">01</span>
            <span className="text-[15px] text-ink">AI agents</span>
          </li>
          <li className="flex items-baseline gap-3 border-b border-hairline py-3.5 md:pr-6">
            <span className="ax-label text-muted-ink">02</span>
            <span className="text-[15px] text-ink">Workflow automation</span>
          </li>
          <li className="flex items-baseline gap-3 border-b border-hairline py-3.5 md:pr-6">
            <span className="ax-label text-muted-ink">03</span>
            <span className="text-[15px] text-ink">Custom business software</span>
          </li>
          <li className="flex items-baseline gap-3 border-b border-hairline py-3.5 md:pr-6">
            <span className="ax-label text-muted-ink">04</span>
            <span className="text-[15px] text-ink">Operational dashboards</span>
          </li>
          <li className="flex items-baseline gap-3 border-b border-hairline py-3.5 md:pr-6">
            <span className="ax-label text-muted-ink">05</span>
            <span className="text-[15px] text-ink">System integrations</span>
          </li>
          <li className="flex items-baseline gap-3 border-b border-hairline py-3.5 md:pr-6">
            <span className="ax-label text-muted-ink">06</span>
            <span className="text-[15px] text-ink">Data management</span>
          </li>
          <li className="flex items-baseline gap-3 border-b border-hairline py-3.5 md:pr-6">
            <span className="ax-label text-muted-ink">07</span>
            <span className="text-[15px] text-ink">Customer operations</span>
          </li>
          <li className="flex items-baseline gap-3 border-b border-hairline py-3.5 md:pr-6">
            <span className="ax-label text-muted-ink">08</span>
            <span className="text-[15px] text-ink">Decision support</span>
          </li>
        </ol>
      </section>
      <section aria-labelledby="clarity-title" className="relative isolate overflow-hidden bg-dark">
        <Image src={forestWater} alt="Aerial view of a forest meeting clear blue water" className="absolute inset-0 -z-10 size-full object-cover saturate-[.8]" />
        <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-[38%] bg-gradient-to-b from-ground via-ground/70 to-ground/0" />
        <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-[55%] bg-[linear-gradient(var(--ax-hairline)_1px,transparent_1px),linear-gradient(90deg,var(--ax-hairline)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:linear-gradient(to_bottom,black,transparent)]" />
        <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-[65%] bg-gradient-to-t from-dark/85 via-dark/40 to-dark/0" />
        <div className="ax-container flex min-h-[680px] flex-col justify-end pt-48 pb-[var(--ax-section)] lg:min-h-[820px]">
          <div className="grid items-end gap-10 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
            <div>
              <div className="ax-label flex items-center gap-3 text-dark-ink">
                <span aria-hidden className="h-px w-8 bg-dark-ink" />
                Why we build
              </div>
              <h2 id="clarity-title" className="ax-display mt-6 max-w-[14ch] text-dark-ink">
                Technology should create clarity, not complexity.
              </h2>
            </div>
            <div className="flex flex-col gap-6 border border-hairline bg-surface p-6 shadow-lift md:p-8">
              <p className="ax-body text-ink">
                Making technology work for businesses, not the other way around. We believe businesses deserve systems that simplify their work, eliminate unnecessary complexity and create room for growth.
              </p>
              <Link className="group flex items-center justify-between border-t border-hairline pt-5 text-[15px] font-medium text-ink outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-solid focus-visible:outline-ink" href="/about">
                About AXENZO
                <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 256 256" className="size-4">
                  <path d="M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>
      <section aria-labelledby="how-title" className="ax-container ax-section">
        <SectionHeader index={3} label="How we work" />
        <div className="mt-12 flex flex-wrap items-end justify-between gap-6">
          <h2 id="how-title" className="ax-h2 max-w-[20ch]">From business problems to connected systems.</h2>
          <Link className={buttonVariants({ variant: "secondary" })} href="/how-we-work">How we work</Link>
        </div>
        <div className="mt-12">
          <HowStory />
        </div>
      </section>
      <section aria-labelledby="testimonials-title" className="ax-container pb-[var(--ax-section)]">
        <SectionHeader index={4} label="Testimonials" />
        <div className="mt-12 flex flex-wrap items-end justify-between gap-6">
          <h2 id="testimonials-title" className="ax-h2">What clients say.</h2>
          <p className="max-w-[44ch] border border-dashed border-ink px-3 py-2 font-mono text-[12px] leading-snug tracking-[0.02em] text-ink">
            <span className="font-medium">[sample]</span>
            {" "}
            <span className="text-muted-ink">
              Placeholder quotes, not client words. Replaced with real, approved testimonials before launch.
            </span>
          </p>
        </div>
        <div className="mt-12">
          <div>
            <TestimonialsFeatured />
          </div>
        </div>
      </section>
      <section aria-labelledby="faq-title" className="ax-container pb-[var(--ax-section)]">
        <SectionHeader index={5} label="Questions" />
        <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
          <div className="flex flex-col gap-8">
            <h2 id="faq-title" className="ax-h2">Frequently asked questions.</h2>
            <div className="flex max-w-[420px] flex-col bg-dark text-dark-ink">
              <div className="flex items-center gap-3 border-b border-dark-hairline px-6 py-4 md:px-8">
                <span aria-hidden className="size-2 bg-lime" />
                <span className="ax-label">Talk to us</span>
              </div>
              <div className="flex flex-col gap-8 p-6 md:p-8">
                <p className="ax-h3">Have a workflow in mind? Let’s talk about what we can build together.</p>
                <ul className="flex flex-col border-t border-dark-hairline">
                  <li className="border-b border-dark-hairline">
                    <a href="tel:+918668363694" className="flex items-center gap-4 py-4 text-[15px] text-dark-ink outline-none hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-dark-ink">
                      <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 256 256" aria-hidden className="size-4 shrink-0 text-dark-muted">
                        <path d="M222.37,158.46l-47.11-21.11-.13-.06a16,16,0,0,0-15.17,1.4,8.12,8.12,0,0,0-.75.56L134.87,160c-15.42-7.49-31.34-23.29-38.83-38.51l20.78-24.71c.2-.25.39-.5.57-.77a16,16,0,0,0,1.32-15.06l0-.12L97.54,33.64a16,16,0,0,0-16.62-9.52A56.26,56.26,0,0,0,32,80c0,79.4,64.6,144,144,144a56.26,56.26,0,0,0,55.88-48.92A16,16,0,0,0,222.37,158.46ZM176,208A128.14,128.14,0,0,1,48,80,40.2,40.2,0,0,1,82.87,40a.61.61,0,0,0,0,.12l21,47L83.2,111.86a6.13,6.13,0,0,0-.57.77,16,16,0,0,0-1,15.7c9.06,18.53,27.73,37.06,46.46,46.11a16,16,0,0,0,15.75-1.14,8.44,8.44,0,0,0,.74-.56L168.89,152l47,21.05h0s.08,0,.11,0A40.21,40.21,0,0,1,176,208Z" />
                      </svg>
                      <span className="min-w-0 [overflow-wrap:anywhere]">+91 86683 63694</span>
                      <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 256 256" aria-hidden className="ml-auto size-4 shrink-0 text-dark-muted">
                        <path d="M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z" />
                      </svg>
                    </a>
                  </li>
                  <li className="border-b border-dark-hairline">
                    <a href="mailto:axenzo.business@gmail.com" className="flex items-center gap-4 py-4 text-[15px] text-dark-ink outline-none hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-dark-ink">
                      <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 256 256" aria-hidden className="size-4 shrink-0 text-dark-muted">
                        <path d="M224,48H32a8,8,0,0,0-8,8V192a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A8,8,0,0,0,224,48ZM203.43,64,128,133.15,52.57,64ZM216,192H40V74.19l82.59,75.71a8,8,0,0,0,10.82,0L216,74.19V192Z" />
                      </svg>
                      <span className="min-w-0 [overflow-wrap:anywhere]">axenzo.business@gmail.com</span>
                      <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 256 256" aria-hidden className="ml-auto size-4 shrink-0 text-dark-muted">
                        <path d="M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z" />
                      </svg>
                    </a>
                  </li>
                </ul>
                <Link className={cn(buttonVariants(), "self-start")} href="/contact">
                  Discuss a project
                  <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 256 256" data-icon="inline-end">
                    <path d="M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
          <Faq
            items={[
              { q: "What does AXENZO actually do?", a: "AXENZO builds custom software, AI-powered solutions and business automations that simplify everyday operations. We help businesses reduce repetitive work, connect disconnected tools and build systems around their specific workflows." },
              { q: "What kind of businesses can work with AXENZO?", a: "" },
              { q: "Can AXENZO automate our existing business processes?", a: "" },
              { q: "How do we get started with AXENZO?", a: "" },
            ]}
          />
        </div>
      </section>
    </>
  )
}
