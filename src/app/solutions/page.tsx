import type { Metadata } from "next"
import Image from "next/image"
import { Eyebrow, SectionHeader } from "@/components/brand"
import { DashboardMotion, IntakeMotion, IntegrationsMotion, PortalMotion } from "@/components/motion/motions"
import pastelClouds from "@/assets/photos/pastel-clouds.jpg"

export const metadata: Metadata = {
  title: "Solutions",
  description: "Automation, integration and custom software to streamline your operations.",
}

export default function SolutionsPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-[5] [mask-image:linear-gradient(to_bottom,black_0%,black_25%,transparent_60%)]" style={{ backgroundImage: "linear-gradient(var(--ax-hairline) 1px, transparent 1px), linear-gradient(90deg, var(--ax-hairline) 1px, transparent 1px)", backgroundSize: "56px 56px" }} />
        <div className="ax-container relative z-10 pt-16 lg:pt-24">
          <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:items-end">
            <div>
              <Eyebrow>Solutions</Eyebrow>
              <h1 className="ax-display max-w-[14ch]">Technology built around the way your business works.</h1>
            </div>
            <div className="flex flex-col gap-6">
              <div className="ax-body text-muted-ink">
                Automation, integration and custom software to streamline your operations.
              </div>
            </div>
          </div>
        </div>
        <div className="relative -z-10 -mt-4 h-[360px] md:-mt-12 md:h-[480px] lg:-mt-24 lg:h-[580px]">
          <Image src={pastelClouds} alt="Soft clouds in a pale sky" className="size-full object-cover saturate-[.7]" />
          <div aria-hidden className="absolute inset-x-0 top-0 h-[50%] bg-gradient-to-b from-ground via-ground/75 via-30% to-ground/0" />
          <div aria-hidden className="absolute inset-x-0 bottom-0 h-[40%] bg-gradient-to-t from-ground to-ground/0" />
        </div>
        <div className="ax-container relative z-10 -mt-[110px] md:-mt-[170px] lg:-mt-[210px]">
          <div className="border border-hairline bg-surface p-6 shadow-lift md:p-8 lg:p-10">
            <div>
              <div className="ax-label mb-4 text-muted-ink">Four things we do</div>
              <ol className="grid border-t border-ink md:grid-cols-2 lg:grid-cols-4">
                <li className="border-b border-hairline md:[&:nth-child(odd)]:border-r lg:border-r lg:last:border-r-0 lg:[&:nth-child(odd)]:border-r">
                  <a href="#reduce-manual-work" className="group flex h-full flex-col gap-2 px-0 py-4 hover:bg-ground md:px-4 lg:py-5">
                    <span className="ax-label text-muted-ink">01</span>
                    <span className="ax-h4 underline decoration-transparent underline-offset-4 group-hover:decoration-ink">
                      Reduce manual work
                    </span>
                    <span className="ax-small text-muted-ink">AI agents · Workflow automation · Customer operations</span>
                  </a>
                </li>
                <li className="border-b border-hairline md:[&:nth-child(odd)]:border-r lg:border-r lg:last:border-r-0 lg:[&:nth-child(odd)]:border-r">
                  <a href="#connect-your-systems" className="group flex h-full flex-col gap-2 px-0 py-4 hover:bg-ground md:px-4 lg:py-5">
                    <span className="ax-label text-muted-ink">02</span>
                    <span className="ax-h4 underline decoration-transparent underline-offset-4 group-hover:decoration-ink">
                      Connect your systems
                    </span>
                    <span className="ax-small text-muted-ink">System integrations · Data management</span>
                  </a>
                </li>
                <li className="border-b border-hairline md:[&:nth-child(odd)]:border-r lg:border-r lg:last:border-r-0 lg:[&:nth-child(odd)]:border-r">
                  <a href="#build-what-you-can-t-buy" className="group flex h-full flex-col gap-2 px-0 py-4 hover:bg-ground md:px-4 lg:py-5">
                    <span className="ax-label text-muted-ink">03</span>
                    <span className="ax-h4 underline decoration-transparent underline-offset-4 group-hover:decoration-ink">
                      Build what you can't buy
                    </span>
                    <span className="ax-small text-muted-ink">Custom business software</span>
                  </a>
                </li>
                <li className="border-b border-hairline md:[&:nth-child(odd)]:border-r lg:border-r lg:last:border-r-0 lg:[&:nth-child(odd)]:border-r">
                  <a href="#see-your-business-clearly" className="group flex h-full flex-col gap-2 px-0 py-4 hover:bg-ground md:px-4 lg:py-5">
                    <span className="ax-label text-muted-ink">04</span>
                    <span className="ax-h4 underline decoration-transparent underline-offset-4 group-hover:decoration-ink">
                      See your business clearly
                    </span>
                    <span className="ax-small text-muted-ink">Operational dashboards · Decision support</span>
                  </a>
                </li>
              </ol>
            </div>
          </div>
        </div>
      </section>
      <section aria-label="What we do" className="ax-container ax-section">
        <SectionHeader index={1} label="What we do" />
        <div className="mt-12 flex flex-col gap-4">
          <article id="reduce-manual-work" className="grid min-w-0 scroll-mt-16 border border-hairline bg-surface lg:grid-cols-2">
            <div className="flex min-w-0 flex-col p-6 md:p-10 lg:p-12 ">
              <span className="ax-label text-muted-ink">01</span>
              <h2 className="ax-h2 mt-6">Reduce manual work</h2>
              <p className="ax-body mt-5 max-w-[52ch] text-muted-ink">
                We design AI assistants and rule-based bots to handle repetitive tasks. Your team gets notified only for exceptions or approvals. Start with data entry, invoice processing and customer queries: the tasks you'd rather not do manually.
              </p>
              <ul className="mt-auto flex flex-col border-t border-hairline pt-0 lg:mt-10">
                <li className="flex items-center gap-3 border-b border-hairline py-2.5">
                  <span aria-hidden className="size-[7px] border border-ink" />
                  <span className="text-[15px]">AI agents</span>
                </li>
                <li className="flex items-center gap-3 border-b border-hairline py-2.5">
                  <span aria-hidden className="size-[7px] border border-ink" />
                  <span className="text-[15px]">Workflow automation</span>
                </li>
                <li className="flex items-center gap-3 border-b border-hairline py-2.5">
                  <span aria-hidden className="size-[7px] border border-ink" />
                  <span className="text-[15px]">Customer operations</span>
                </li>
              </ul>
            </div>
            <div className="flex min-w-0 items-center border-t border-hairline bg-ground bg-[linear-gradient(var(--ax-hairline)_1px,transparent_1px),linear-gradient(90deg,var(--ax-hairline)_1px,transparent_1px)] bg-[size:24px_24px] p-4 md:p-10 lg:border-t-0 lg:border-l">
              <IntakeMotion className="w-full" />
            </div>
          </article>
          <article id="connect-your-systems" className="grid min-w-0 scroll-mt-16 border border-hairline bg-surface lg:grid-cols-2">
            <div className="flex min-w-0 flex-col p-6 md:p-10 lg:p-12 lg:order-2">
              <span className="ax-label text-muted-ink">02</span>
              <h2 className="ax-h2 mt-6">Connect your systems</h2>
              <p className="ax-body mt-5 max-w-[52ch] text-muted-ink">
                We connect your tools and data sources so they work as one: marketplaces, shipping partners, CRM, WhatsApp business chats and accounting software. No more copy-pasting between apps; data flows automatically.
              </p>
              <ul className="mt-auto flex flex-col border-t border-hairline pt-0 lg:mt-10">
                <li className="flex items-center gap-3 border-b border-hairline py-2.5">
                  <span aria-hidden className="size-[7px] border border-ink" />
                  <span className="text-[15px]">System integrations</span>
                </li>
                <li className="flex items-center gap-3 border-b border-hairline py-2.5">
                  <span aria-hidden className="size-[7px] border border-ink" />
                  <span className="text-[15px]">Data management</span>
                </li>
              </ul>
            </div>
            <div className="flex min-w-0 items-center border-t border-hairline bg-ground bg-[linear-gradient(var(--ax-hairline)_1px,transparent_1px),linear-gradient(90deg,var(--ax-hairline)_1px,transparent_1px)] bg-[size:24px_24px] p-4 md:p-10 lg:border-t-0 lg:order-1 lg:border-r">
              <IntegrationsMotion className="w-full" />
            </div>
          </article>
          <article id="build-what-you-can-t-buy" className="grid min-w-0 scroll-mt-16 border border-hairline bg-surface lg:grid-cols-2">
            <div className="flex min-w-0 flex-col p-6 md:p-10 lg:p-12 ">
              <span className="ax-label text-muted-ink">03</span>
              <h2 className="ax-h2 mt-6">Build what you can't buy</h2>
              <p className="ax-body mt-5 max-w-[52ch] text-muted-ink">
                For processes with no off-the-shelf solution, we build bespoke platforms: internal dashboards or portals for orders, dispatch, returns, repairs and warranty management. We work with you to design the exact software your team needs.
              </p>
              <ul className="mt-auto flex flex-col border-t border-hairline pt-0 lg:mt-10">
                <li className="flex items-center gap-3 border-b border-hairline py-2.5">
                  <span aria-hidden className="size-[7px] border border-ink" />
                  <span className="text-[15px]">Custom business software</span>
                </li>
              </ul>
            </div>
            <div className="flex min-w-0 items-center border-t border-hairline bg-ground bg-[linear-gradient(var(--ax-hairline)_1px,transparent_1px),linear-gradient(90deg,var(--ax-hairline)_1px,transparent_1px)] bg-[size:24px_24px] p-4 md:p-10 lg:border-t-0 lg:border-l">
              <PortalMotion className="w-full" />
            </div>
          </article>
          <article id="see-your-business-clearly" className="grid min-w-0 scroll-mt-16 border border-hairline bg-surface lg:grid-cols-2">
            <div className="flex min-w-0 flex-col p-6 md:p-10 lg:p-12 lg:order-2">
              <span className="ax-label text-muted-ink">04</span>
              <h2 className="ax-h2 mt-6">See your business clearly</h2>
              <p className="ax-body mt-5 max-w-[52ch] text-muted-ink">
                Reports and live dashboards give you clarity: key metrics like sales, inventory and fulfilment status at a glance, with exception alerts for stockouts or overdue orders. Spot bottlenecks quickly and decide with data.
              </p>
              <ul className="mt-auto flex flex-col border-t border-hairline pt-0 lg:mt-10">
                <li className="flex items-center gap-3 border-b border-hairline py-2.5">
                  <span aria-hidden className="size-[7px] border border-ink" />
                  <span className="text-[15px]">Operational dashboards</span>
                </li>
                <li className="flex items-center gap-3 border-b border-hairline py-2.5">
                  <span aria-hidden className="size-[7px] border border-ink" />
                  <span className="text-[15px]">Decision support</span>
                </li>
              </ul>
            </div>
            <div className="flex min-w-0 items-center border-t border-hairline bg-ground bg-[linear-gradient(var(--ax-hairline)_1px,transparent_1px),linear-gradient(90deg,var(--ax-hairline)_1px,transparent_1px)] bg-[size:24px_24px] p-4 md:p-10 lg:border-t-0 lg:order-1 lg:border-r">
              <DashboardMotion className="w-full" />
            </div>
          </article>
        </div>
      </section>
      <section aria-labelledby="index-title" className="ax-container pb-[var(--ax-section)]">
        <SectionHeader index={2} label="The eight capabilities" />
        <div className="mt-12 flex flex-col gap-10">
          <h2 id="index-title" className="ax-h2 max-w-[22ch]">
            Whether it's AI, integration or custom apps, we start with your actual process.
          </h2>
          <p className="ax-lede max-w-[62ch] text-muted-ink">
            We won't shoehorn your team into software; we adapt technology to how you work, then design the solution around that work.
          </p>
          <ol className="grid gap-px border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-4">
              <li className="group relative flex min-h-[220px] flex-col justify-between gap-10 bg-surface p-6 transition-colors hover:bg-lime-soft md:p-8">
                <span className="ax-label text-muted-ink">01</span>
                <div>
                  <h3 className="ax-h4">AI agents</h3>
                  <p className="ax-small mt-2 text-muted-ink">Intelligent assistants that handle customer queries, business tasks and routine operations.</p>
                </div>
              </li>
              <li className="group relative flex min-h-[220px] flex-col justify-between gap-10 bg-surface p-6 transition-colors hover:bg-lime-soft md:p-8">
                <span className="ax-label text-muted-ink">02</span>
                <div>
                  <h3 className="ax-h4">Workflow automation</h3>
                  <p className="ax-small mt-2 text-muted-ink">Automate repetitive processes and reduce manual work across your business.</p>
                </div>
              </li>
              <li className="group relative flex min-h-[220px] flex-col justify-between gap-10 bg-surface p-6 transition-colors hover:bg-lime-soft md:p-8">
                <span className="ax-label text-muted-ink">03</span>
                <div>
                  <h3 className="ax-h4">Custom business software</h3>
                  <p className="ax-small mt-2 text-muted-ink">Purpose-built platforms designed around your company's unique requirements.</p>
                </div>
              </li>
              <li className="group relative flex min-h-[220px] flex-col justify-between gap-10 bg-surface p-6 transition-colors hover:bg-lime-soft md:p-8">
                <span className="ax-label text-muted-ink">04</span>
                <div>
                  <h3 className="ax-h4">Operational dashboards</h3>
                  <p className="ax-small mt-2 text-muted-ink">Bring business data, performance metrics and daily operations into one view.</p>
                </div>
              </li>
              <li className="group relative flex min-h-[220px] flex-col justify-between gap-10 bg-surface p-6 transition-colors hover:bg-lime-soft md:p-8">
                <span className="ax-label text-muted-ink">05</span>
                <div>
                  <h3 className="ax-h4">System integrations</h3>
                  <p className="ax-small mt-2 text-muted-ink">Connect your existing tools, platforms and business applications into a single platform.</p>
                </div>
              </li>
              <li className="group relative flex min-h-[220px] flex-col justify-between gap-10 bg-surface p-6 transition-colors hover:bg-lime-soft md:p-8">
                <span className="ax-label text-muted-ink">06</span>
                <div>
                  <h3 className="ax-h4">Data management</h3>
                  <p className="ax-small mt-2 text-muted-ink">Organise, process and structure business data for better visibility and control.</p>
                </div>
              </li>
              <li className="group relative flex min-h-[220px] flex-col justify-between gap-10 bg-surface p-6 transition-colors hover:bg-lime-soft md:p-8">
                <span className="ax-label text-muted-ink">07</span>
                <div>
                  <h3 className="ax-h4">Customer operations</h3>
                  <p className="ax-small mt-2 text-muted-ink">Streamline enquiries, support requests, follow-ups and service workflows.</p>
                </div>
              </li>
              <li className="group relative flex min-h-[220px] flex-col justify-between gap-10 bg-surface p-6 transition-colors hover:bg-lime-soft md:p-8">
                <span className="ax-label text-muted-ink">08</span>
                <div>
                  <h3 className="ax-h4">Decision support</h3>
                  <p className="ax-small mt-2 text-muted-ink">Turn business information and raw data into useful insights for smarter decisions.</p>
                </div>
              </li>
          </ol>
        </div>
      </section>
    </>
  )
}
