"use client"

import { ArrowRightIcon, ArrowUpRightIcon } from "@phosphor-icons/react"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"

import { Logo } from "@/components/brand"
import { buttonVariants } from "@/components/ui/button"
import mistForest from "@/assets/photos/mist-forest.jpg"
import { contact, legal, nav } from "@/content/site"
import { cn, pad2 } from "@/lib/utils"

const linkClass =
  "text-[15px] text-ink underline-offset-4 outline-none hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink focus-visible:outline-solid"

const marks = ["Built around your business", "AI with human oversight", "Ready to scale"]

/** Pages that end without the lime closing band. */
const NO_BAND = ["/contact", "/stylesheet"]

function Column({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="ax-label mb-[18px] tracking-[0.12em] text-ink">{title}</h2>
      <ul className="flex flex-col gap-2.5">{children}</ul>
    </div>
  )
}

/**
 * Footer D, "Inset card on the forest" (after Clay and Bridge): the page
 * fades back into the misty forest under the hero's grid, and one inset card
 * holds the closing band, the link columns and the copyright row.
 */
export function SiteFooter() {
  const pathname = usePathname()
  const band = !NO_BAND.includes(pathname) && !pathname.startsWith("/legal")

  return (
    <footer className="relative isolate overflow-hidden bg-ground">
      <Image
        src={mistForest}
        alt=""
        placeholder="blur"
        sizes="100vw"
        className="absolute inset-0 -z-20 size-full object-cover object-[50%_70%] saturate-[.6]"
      />
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 -z-10 h-[38%] bg-gradient-to-b from-ground via-ground/60 to-ground/0"
      />
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 -z-10 h-[34%] bg-[linear-gradient(var(--ax-hairline)_1px,transparent_1px),linear-gradient(90deg,var(--ax-hairline)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:linear-gradient(to_bottom,black,transparent)]"
      />

      <div className="ax-container pt-[clamp(96px,12vw,192px)] pb-[clamp(40px,6vw,96px)]">
        <div className="overflow-hidden rounded-[2px] border border-hairline bg-ground shadow-lift">
          {band ? (
            <section aria-labelledby="band-title" className="bg-lime text-lime-ink">
              <div className="grid gap-10 p-[clamp(28px,4vw,56px)] lg:grid-cols-[1.5fr_1fr] lg:items-end">
                <div>
                  <h2 id="band-title" className="ax-h2 max-w-[16ch]">
                    Let&apos;s make your business work smarter.
                  </h2>
                  <p className="ax-lede mt-6 max-w-[52ch] !text-lime-ink">
                    Tell us about your business, your challenges and the processes you&apos;d like to improve.
                    We&apos;ll help you find the right solution.
                  </p>
                  <Link href="/contact" className={cn(buttonVariants({ variant: "dark" }), "mt-8")}>
                    Discuss a project <ArrowRightIcon data-icon="inline-end" />
                  </Link>
                </div>
                <ul className="flex flex-col border-t border-lime-ink">
                  {marks.map((m, i) => (
                    <li key={m} className="flex items-center gap-4 border-b border-lime-ink py-4">
                      <span className="ax-label">{pad2(i + 1)}</span>
                      <span className="text-[16px] font-medium">{m}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          ) : (
            <div className="grid gap-7 border-b border-hairline p-[clamp(28px,4vw,56px)] lg:grid-cols-[1.2fr_1fr] lg:items-end">
              <p className="ax-h2 max-w-[18ch]">Have a workflow in mind? Let’s build it together.</p>
              <a href={contact.phoneHref} className={cn(buttonVariants(), "self-start lg:self-end lg:justify-self-end")}>
                Call {contact.phone}
              </a>
            </div>
          )}

          <div className="grid gap-10 p-[clamp(28px,4vw,56px)] lg:grid-cols-[1.3fr_1fr_1.5fr_1fr_1fr]">
            <div className="flex max-w-[340px] flex-col gap-4">
              <Logo />
              <p className="ax-small text-muted-ink">
                We bring together AI, software and connected systems to transform the way businesses operate,
                helping teams eliminate repetitive tasks, streamline workflows and focus on what matters most.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-10 sm:grid-cols-4 lg:contents">
              <Column title="Company">
                {[...nav, { href: "/contact", label: "Contact" }].map((l) => (
                  <li key={l.href}>
                    <Link className={linkClass} href={l.href}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </Column>
              <Column title="Talk to us">
                <li>
                  <a className={linkClass} href={contact.phoneHref}>
                    {contact.phone}
                  </a>
                </li>
                <li>
                  <a className={cn(linkClass, "[overflow-wrap:anywhere]")} href={`mailto:${contact.email}`}>
                    {contact.email}
                  </a>
                </li>
                <li>
                  <address className="ax-small text-muted-ink not-italic">
                    {contact.address.map((l) => (
                      <span key={l} className="block">
                        {l}
                      </span>
                    ))}
                  </address>
                </li>
              </Column>
              <Column title="Elsewhere">
                {[
                  { href: contact.instagram, label: "Instagram" },
                  { href: contact.linkedin, label: "LinkedIn" },
                ].map((l) => (
                  <li key={l.href}>
                    <a
                      className={cn(linkClass, "inline-flex items-center gap-1.5")}
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {l.label} <ArrowUpRightIcon aria-hidden className="size-3.5" />
                    </a>
                  </li>
                ))}
              </Column>
              <Column title="Legal">
                {legal.map((l) => (
                  <li key={l.href}>
                    <Link className={linkClass} href={l.href}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </Column>
            </div>
          </div>

          <div className="flex flex-wrap justify-between gap-3 border-t border-hairline px-[clamp(28px,4vw,56px)] py-[18px] text-muted-ink">
            <span className="ax-label">© 2026 AXENZO. All rights reserved.</span>
            <span className="ax-label">Pune · India</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
