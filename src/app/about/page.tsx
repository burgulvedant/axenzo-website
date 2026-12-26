import type { Metadata } from "next"
import Image from "next/image"
import { Eyebrow, Gap, SectionHeader } from "@/components/brand"
import founderVedant from "@/assets/photos/founder-vedant.jpg"
import { PrincipleMotion } from "@/components/motion/motions"
import clouds from "@/assets/photos/clouds.jpg"

export const metadata: Metadata = {
  title: "About",
  description: "We bring together software, AI, data and automation to help businesses simplify operations, connect their tools and work more efficiently.",
}

export default function AboutPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-[5] [mask-image:linear-gradient(to_bottom,black_0%,black_25%,transparent_60%)]" style={{ backgroundImage: "linear-gradient(var(--ax-hairline) 1px, transparent 1px), linear-gradient(90deg, var(--ax-hairline) 1px, transparent 1px)", backgroundSize: "56px 56px" }} />
        <div className="ax-container relative z-10 pt-16 lg:pt-24">
          <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:items-end">
            <div>
              <Eyebrow>About</Eyebrow>
              <h1 className="ax-display max-w-[14ch]">Building smarter systems for the way businesses work.</h1>
            </div>
            <div className="flex flex-col gap-6">
              <div className="ax-body text-muted-ink">
                We bring together software, AI, data and automation to help businesses simplify operations, connect their tools and work more efficiently.
              </div>
            </div>
          </div>
        </div>
        <div className="relative -z-10 -mt-4 h-[360px] md:-mt-12 md:h-[480px] lg:-mt-24 lg:h-[580px]">
          <Image src={clouds} alt="Mountain peaks above a sea of cloud at dusk" className="size-full object-cover saturate-[.7]" />
          <div aria-hidden className="absolute inset-x-0 top-0 h-[50%] bg-gradient-to-b from-ground via-ground/75 via-30% to-ground/0" />
          <div aria-hidden className="absolute inset-x-0 bottom-0 h-[40%] bg-gradient-to-t from-ground to-ground/0" />
        </div>
        <div className="ax-container relative z-10 -mt-[110px] md:-mt-[170px] lg:-mt-[210px]">
          <div className="border border-hairline bg-surface p-6 shadow-lift md:p-8 lg:p-10">
            <h2 className="ax-label mb-4 text-muted-ink">We focus on</h2>
            <ol className="grid border-t border-ink md:grid-cols-2 lg:grid-cols-4">
              <li className="flex flex-col gap-6 border-b border-hairline py-8 md:even:pl-6 lg:border-b-0 lg:border-l lg:px-6 lg:first:border-l-0 lg:first:pl-0">
                <span className="ax-label text-muted-ink">01</span>
                <span className="ax-h4">Simplifying repetitive business operations</span>
              </li>
              <li className="flex flex-col gap-6 border-b border-hairline py-8 md:even:pl-6 lg:border-b-0 lg:border-l lg:px-6 lg:first:border-l-0 lg:first:pl-0">
                <span className="ax-label text-muted-ink">02</span>
                <span className="ax-h4">Connecting tools, platforms and data</span>
              </li>
              <li className="flex flex-col gap-6 border-b border-hairline py-8 md:even:pl-6 lg:border-b-0 lg:border-l lg:px-6 lg:first:border-l-0 lg:first:pl-0">
                <span className="ax-label text-muted-ink">03</span>
                <span className="ax-h4">Building custom software around real workflows</span>
              </li>
              <li className="flex flex-col gap-6 border-b border-hairline py-8 md:even:pl-6 lg:border-b-0 lg:border-l lg:px-6 lg:first:border-l-0 lg:first:pl-0">
                <span className="ax-label text-muted-ink">04</span>
                <span className="ax-h4">Making business processes more efficient and scalable</span>
              </li>
            </ol>
          </div>
        </div>
      </section>
      <section aria-labelledby="mission-title" className="ax-container ax-section">
        <SectionHeader index={1} label="Our mission" />
        <h2 id="mission-title" className="ax-h2 mt-12 max-w-[22ch]">
          Making technology work for businesses, not the other way around.
        </h2>
        <div className="mt-12 grid gap-x-16 gap-y-5 border-t border-hairline pt-8 md:grid-cols-2">
          <p className="ax-body text-ink">
            We believe businesses deserve systems that simplify their work, eliminate unnecessary complexity and create room for growth.
          </p>
          <p className="ax-body text-ink">
            Our mission is to help businesses move beyond disconnected tools, repetitive tasks and manual processes by building technology around the way they actually operate.
          </p>
          <p className="ax-body text-ink">
            At AXENZO, we combine thoughtful engineering with practical AI and automation to create systems that solve real operational challenges.
          </p>
          <p className="ax-body text-ink">
            We don't believe in adding technology just for the sake of it. Every solution should have a purpose, deliver measurable value and make everyday work better.
          </p>
        </div>
        <p className="ax-h3 mt-12 flex items-center gap-4 border-y border-ink py-6">
          <span aria-hidden className="size-2 shrink-0 bg-lime" />
          Technology should create clarity, not complexity.
        </p>
      </section>
      <section aria-labelledby="principles-title" className="ax-container pb-[var(--ax-section)]">
        <SectionHeader index={2} label="Principles" />
        <h2 id="principles-title" className="ax-h2 mt-12 max-w-[24ch]">
          The thinking behind every solution we design, build and deliver.
        </h2>
        <ol className="mt-12 grid gap-4 lg:grid-cols-3">
          <li className="flex min-w-0 flex-col border border-hairline bg-surface">
            <div className="border-b border-hairline bg-ground bg-[linear-gradient(var(--ax-hairline)_1px,transparent_1px),linear-gradient(90deg,var(--ax-hairline)_1px,transparent_1px)] bg-[size:24px_24px] p-6 md:p-8">
              <div className="mx-auto max-w-[320px] border border-hairline bg-surface p-4">
                <PrincipleMotion kind={0} />
              </div>
            </div>
            <div className="flex flex-1 flex-col p-6 md:p-8">
              <span className="ax-label text-muted-ink">01</span>
              <h3 className="ax-h3 mt-4">Understand before building</h3>
              <p className="ax-body mt-3 text-muted-ink">
                Every business works differently. We take the time to understand its workflows, challenges and requirements before designing a solution that genuinely fits.
              </p>
            </div>
          </li>
          <li className="flex min-w-0 flex-col border border-hairline bg-surface">
            <div className="border-b border-hairline bg-ground bg-[linear-gradient(var(--ax-hairline)_1px,transparent_1px),linear-gradient(90deg,var(--ax-hairline)_1px,transparent_1px)] bg-[size:24px_24px] p-6 md:p-8">
              <div className="mx-auto max-w-[320px] border border-hairline bg-surface p-4">
                <PrincipleMotion kind={1} />
              </div>
            </div>
            <div className="flex flex-1 flex-col p-6 md:p-8">
              <span className="ax-label text-muted-ink">02</span>
              <h3 className="ax-h3 mt-4">Practical innovation</h3>
              <p className="ax-body mt-3 text-muted-ink">
                We believe technology should solve real problems. We apply AI, automation and software where they create meaningful value, not simply because they're new.
              </p>
            </div>
          </li>
          <li className="flex min-w-0 flex-col border border-hairline bg-surface">
            <div className="border-b border-hairline bg-ground bg-[linear-gradient(var(--ax-hairline)_1px,transparent_1px),linear-gradient(90deg,var(--ax-hairline)_1px,transparent_1px)] bg-[size:24px_24px] p-6 md:p-8">
              <div className="mx-auto max-w-[320px] border border-hairline bg-surface p-4">
                <PrincipleMotion kind={2} />
              </div>
            </div>
            <div className="flex flex-1 flex-col p-6 md:p-8">
              <span className="ax-label text-muted-ink">03</span>
              <h3 className="ax-h3 mt-4">Built to evolve</h3>
              <p className="ax-body mt-3 text-muted-ink">
                Businesses grow, and their needs change. We build adaptable systems that can evolve, scale and continue delivering value over time.
              </p>
            </div>
          </li>
        </ol>
      </section>
      <section aria-labelledby="founder-title" className="ax-container pb-[var(--ax-section)]">
        <SectionHeader index={3} label="The founder" />
        <div className="mt-12 border border-hairline bg-surface">
          <div className="relative aspect-[4/5] w-full overflow-hidden md:aspect-[16/8]">
            <Image
              src={founderVedant}
              alt="Vedant Burgul, founder of AXENZO, speaking at a lectern"
              fill
              quality={90}
              sizes="(min-width: 1280px) 1200px, 100vw"
              className="object-cover object-[50%_28%]"
            />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-dark/90 via-dark/40 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 md:p-10 lg:p-14">
              <span className="ax-label text-dark-muted">A note from the founder</span>
              <p className="mt-4 max-w-[26ch] text-[clamp(26px,3.4vw,48px)] leading-[1.1] font-medium tracking-[-0.025em] text-dark-ink">
                “AXENZO was built on a simple belief: technology should make running a business easier, not more complicated.”
              </p>
            </div>
          </div>
          <div className="grid gap-8 border-t border-hairline p-6 md:grid-cols-[1fr_1.4fr] md:p-10 lg:p-14">
            <div className="flex flex-col justify-between gap-8">
              <h2 id="founder-title" className="ax-h4 max-w-[28ch]">
                Building AXENZO with a vision to make business technology more practical.
              </h2>
              <div className="flex items-center gap-3">
                <span aria-hidden className="h-px w-10 bg-ink" />
                <span className="ax-label text-ink">Vedant Burgul · Founder, AXENZO</span>
              </div>
            </div>
            <div className="max-w-[62ch]">
              <p className="ax-body text-muted-ink">
                I'm Vedant, the founder of AXENZO. I started AXENZO with a simple belief: technology should make businesses work better, not make their operations more complicated. I'm passionate about building practical software, AI-powered systems and automations that solve real operational challenges. My focus is on understanding how businesses work, identifying where technology can make a difference, and turning those opportunities into solutions that create lasting value.
              </p>
              <p className="ax-body mt-3 text-ink">Let's build something meaningful.</p>
            </div>
          </div>
        </div>
      </section>
      <section aria-labelledby="cofounder-title" className="ax-container pb-[var(--ax-section)]">
        <SectionHeader index={4} label="The co-founder" />
        <div className="mt-12 grid border border-hairline bg-surface md:grid-cols-[1fr_minmax(0,340px)]">
          <div className="border-b border-hairline p-6 md:order-last md:border-b-0 md:border-l md:p-8">
            <div className="relative flex aspect-[4/5] w-full items-end border border-dashed border-ink bg-surface p-4 ">
              <div className="flex flex-col gap-1">
                <span className="ax-label text-ink">[portrait] 4:5</span>
                <span className="ax-small text-muted-ink">Pranav, co-founder. A real photograph, supplied by AXENZO.</span>
              </div>
            </div>
          </div>
          <div className="flex flex-col p-6 md:p-10 lg:p-14">
            <span className="ax-label text-muted-ink">A note from the co-founder</span>
            <blockquote className="mt-8">
              <p className="text-[clamp(26px,3vw,40px)] leading-[1.15] font-medium tracking-[-0.025em]">
                “Great technology is built by people who understand problems and work together to solve them.”
              </p>
            </blockquote>
            <div className="mt-10 max-w-[62ch] border-t border-hairline pt-6">
              <h2 id="cofounder-title" className="ax-h4">
                Building AXENZO through collaboration, engineering, and a shared vision.
              </h2>
              <p className="ax-body mt-3 text-muted-ink">
                I'm Pranav, Co-Founder of AXENZO. I believe meaningful technology starts with understanding real-world challenges and bringing the right people and ideas together to solve them. At AXENZO, I focus on turning ideas into practical solutions, collaborating with the team, and building systems that help businesses work more efficiently. My goal is to contribute to technology that is not only innovative but genuinely useful.
              </p>
              <p className="ax-body mt-3 text-ink">Building better systems, together.</p>
            </div>
            <div className="mt-auto flex flex-wrap items-center gap-3 pt-10">
              <span aria-hidden className="h-px w-10 bg-ink" />
              <span className="ax-label text-ink">Pranav</span>
              <Gap inline note="Pranav's surname" className="px-2 py-0.5" />
              <span className="ax-label text-ink">· Co-founder, AXENZO</span>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
