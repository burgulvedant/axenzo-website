import type { Metadata } from "next"
import Image from "next/image"
import { Eyebrow, SectionHeader } from "@/components/brand"
import port from "@/assets/photos/port.jpg"
import warehouse from "@/assets/photos/warehouse.jpg"

export const metadata: Metadata = {
  title: "Industries",
  description: "We work with product businesses. Common problems we solve: fragmented channels, manual order entry, inventory tracking headaches.",
}

export default function IndustriesPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-[5] [mask-image:linear-gradient(to_bottom,black_0%,black_25%,transparent_60%)]" style={{ backgroundImage: "linear-gradient(var(--ax-hairline) 1px, transparent 1px), linear-gradient(90deg, var(--ax-hairline) 1px, transparent 1px)", backgroundSize: "56px 56px" }} />
        <div className="ax-container relative z-10 pt-16 lg:pt-24">
          <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:items-end">
            <div>
              <Eyebrow>Industries</Eyebrow>
              <h1 className="ax-display max-w-[14ch]">Industries we serve.</h1>
            </div>
            <div className="flex flex-col gap-6">
              <div className="ax-body text-muted-ink">
                We work with product businesses. Common problems we solve: fragmented channels, manual order entry, inventory tracking headaches.
              </div>
            </div>
          </div>
        </div>
        <div className="relative -z-10 mt-6 h-[360px] md:mt-8 md:h-[480px] lg:mt-6 lg:h-[560px]">
          <Image src={port} alt="Container port seen from above, cranes and stacked containers" className="size-full object-cover saturate-[.7]" />
          <div aria-hidden className="absolute inset-x-0 top-0 h-[50%] bg-gradient-to-b from-ground via-ground/75 via-30% to-ground/0" />
          <div aria-hidden className="absolute inset-x-0 bottom-0 h-[40%] bg-gradient-to-t from-ground to-ground/0" />
        </div>
        <div className="ax-container relative z-10 -mt-[110px] md:-mt-[170px] lg:-mt-[210px]">
          <div className="border border-hairline bg-surface p-6 shadow-lift md:p-8 lg:p-10">
            <div>
              <div className="ax-label mb-4 text-muted-ink">Four industries</div>
              <ol className="grid border-t border-ink md:grid-cols-2 lg:grid-cols-4">
                <li className="border-b border-hairline md:[&:nth-child(odd)]:border-r lg:border-r lg:last:border-r-0 lg:[&:nth-child(odd)]:border-r">
                  <a href="#d-c-e-commerce-brands" className="group flex h-full flex-col gap-2 px-0 py-4 hover:bg-ground md:px-4 lg:py-5">
                    <span className="ax-label text-muted-ink">01</span>
                    <span className="ax-h4 underline decoration-transparent underline-offset-4 group-hover:decoration-ink">
                      D2C & e-commerce brands
                    </span>
                  </a>
                </li>
                <li className="border-b border-hairline md:[&:nth-child(odd)]:border-r lg:border-r lg:last:border-r-0 lg:[&:nth-child(odd)]:border-r">
                  <a href="#importers-distributors" className="group flex h-full flex-col gap-2 px-0 py-4 hover:bg-ground md:px-4 lg:py-5">
                    <span className="ax-label text-muted-ink">02</span>
                    <span className="ax-h4 underline decoration-transparent underline-offset-4 group-hover:decoration-ink">
                      Importers & distributors
                    </span>
                  </a>
                </li>
                <li className="border-b border-hairline md:[&:nth-child(odd)]:border-r lg:border-r lg:last:border-r-0 lg:[&:nth-child(odd)]:border-r">
                  <a href="#manufacturers" className="group flex h-full flex-col gap-2 px-0 py-4 hover:bg-ground md:px-4 lg:py-5">
                    <span className="ax-label text-muted-ink">03</span>
                    <span className="ax-h4 underline decoration-transparent underline-offset-4 group-hover:decoration-ink">
                      Manufacturers
                    </span>
                  </a>
                </li>
                <li className="border-b border-hairline md:[&:nth-child(odd)]:border-r lg:border-r lg:last:border-r-0 lg:[&:nth-child(odd)]:border-r">
                  <a href="#other-product-businesses" className="group flex h-full flex-col gap-2 px-0 py-4 hover:bg-ground md:px-4 lg:py-5">
                    <span className="ax-label text-muted-ink">04</span>
                    <span className="ax-h4 underline decoration-transparent underline-offset-4 group-hover:decoration-ink">
                      Other product businesses
                    </span>
                  </a>
                </li>
              </ol>
            </div>
          </div>
        </div>
      </section>
      <section aria-label="Industries" className="ax-container ax-section">
        <SectionHeader index={1} label="Who we work with" />
        <ol className="mt-12 grid gap-4 md:grid-cols-2">
          <li id="d-c-e-commerce-brands" className="flex min-w-0 scroll-mt-16 flex-col border border-hairline bg-surface p-6 md:p-8 lg:p-10">
            <div className="flex items-center justify-between border-b border-hairline pb-4">
              <span className="ax-label text-muted-ink">01</span>
              <span aria-hidden className="size-[7px] border border-ink" />
            </div>
            <h2 className="ax-h3 mt-8">D2C & e-commerce brands</h2>
            <p className="ax-body mt-4 max-w-[58ch] text-muted-ink">
              Selling direct to consumers online? You juggle multiple sales channels, shipping partners and customer queries. We automate order processing and fulfilment updates, integrate your online stores with accounting and CRM, and build customer-service bots, on WhatsApp for example, to answer common questions. This frees you from spreadsheets and chat-based tracking.
            </p>
          </li>
          <li id="importers-distributors" className="flex min-w-0 scroll-mt-16 flex-col border border-hairline bg-surface p-6 md:p-8 lg:p-10">
            <div className="flex items-center justify-between border-b border-hairline pb-4">
              <span className="ax-label text-muted-ink">02</span>
              <span aria-hidden className="size-[7px] border border-ink" />
            </div>
            <h2 className="ax-h3 mt-8">Importers & distributors</h2>
            <p className="ax-body mt-4 max-w-[58ch] text-muted-ink">
              Managing stock from abroad and shipping to retailers? We integrate your supplier orders, inventory system and distribution network, and automate tasks like purchase-order creation, customs document tracking and low-stock alerts. The result: fewer manual errors and real-time visibility across your supply chain.
            </p>
          </li>
          <li id="manufacturers" className="flex min-w-0 scroll-mt-16 flex-col border border-hairline bg-surface p-6 md:p-8 lg:p-10">
            <div className="flex items-center justify-between border-b border-hairline pb-4">
              <span className="ax-label text-muted-ink">03</span>
              <span aria-hidden className="size-[7px] border border-ink" />
            </div>
            <h2 className="ax-h3 mt-8">Manufacturers</h2>
            <p className="ax-body mt-4 max-w-[58ch] text-muted-ink">
              Running a factory or assembly line? Link your production schedules, ERP and sales channels. Automate lead-time calculations, dispatch scheduling and warranty or repair tracking. Custom dashboards help you spot production bottlenecks and align the shop floor with sales.
            </p>
          </li>
          <li id="other-product-businesses" className="flex min-w-0 scroll-mt-16 flex-col border border-hairline bg-surface p-6 md:p-8 lg:p-10">
            <div className="flex items-center justify-between border-b border-hairline pb-4">
              <span className="ax-label text-muted-ink">04</span>
              <span aria-hidden className="size-[7px] border border-ink" />
            </div>
            <h2 className="ax-h3 mt-8">Other product businesses</h2>
            <p className="ax-body mt-4 max-w-[58ch] text-muted-ink">
              Even if your niche isn't listed, if your team handles repetitive operations tasks like orders, dispatch and returns, we tailor our services to your specific context and goals.
            </p>
          </li>
        </ol>
      </section>
      <section aria-label="Visibility" className="relative isolate mb-[var(--ax-section)] overflow-hidden bg-dark">
        <Image src={warehouse} alt="Warehouse aisles with racked, boxed stock" className="absolute inset-0 -z-10 size-full object-cover saturate-[.7]" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-dark/90 via-dark/55 to-dark/20" />
        <div className="ax-container flex min-h-[480px] items-end py-[var(--ax-section)] lg:min-h-[600px]">
          <p className="ax-h2 max-w-[20ch] text-dark-ink">
            Fewer manual errors and real-time visibility across your supply chain.
          </p>
        </div>
      </section>
      <section aria-labelledby="local-title" className="ax-container pb-[var(--ax-section)]">
        <SectionHeader index={2} label="Where we work" />
        <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
          <h2 id="local-title" className="ax-h2">Pune roots.</h2>
          <div data-confirm="true" className="border-l border-dashed pl-4 border-ink">
            <p className="ax-h3 max-w-[34ch]">
              We start by helping businesses in Pune and Maharashtra. Working locally means we speak your business language.
            </p>
            <p className="mt-2 font-mono text-[12px] leading-snug tracking-[0.02em] text-muted-ink">
              <span className="font-medium text-ink">[confirm]</span>
              From the report. The site doesn't yet name Pune or Maharashtra as a focus. Confirm before it is said.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
