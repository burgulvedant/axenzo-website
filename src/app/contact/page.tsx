import type { Metadata } from "next"
import { Eyebrow } from "@/components/brand"
import { ContactForm } from "@/components/contact-form"
import { contact } from "@/content/site"

export const metadata: Metadata = {
  title: "Contact",
  description: "Have a project in mind, need a custom solution, or want to explore how technology can improve your operations? Get in touch directly.",
}

export default function ContactPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden pb-16 lg:pb-20">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-[5] [mask-image:linear-gradient(to_bottom,black_0%,black_40%,transparent_100%)]" style={{ backgroundImage: "linear-gradient(var(--ax-hairline) 1px, transparent 1px), linear-gradient(90deg, var(--ax-hairline) 1px, transparent 1px)", backgroundSize: "56px 56px" }} />
        <div className="ax-container relative z-10 pt-16 lg:pt-24">
          <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:items-end">
            <div>
              <Eyebrow>Contact</Eyebrow>
              <h1 className="ax-display max-w-[14ch]">Tell us about the process you want gone.</h1>
            </div>
            <div className="flex flex-col gap-6">
              <div className="ax-body text-muted-ink">
                Have a project in mind, need a custom solution, or want to explore how technology can improve your operations? Get in touch directly.
              </div>
            </div>
          </div>
        </div>
      </section>
      <section aria-label="Get in touch" className="ax-container pb-[var(--ax-section)]">
        <div className="grid items-start gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <ContactForm />
          <div className="flex flex-col gap-12">
            <dl className="border-t border-ink">
              <div className="grid grid-cols-[6.5rem_1fr] gap-x-4 border-b border-hairline py-5">
                <dt className="ax-label pt-1.5 text-muted-ink">Call us</dt>
                <dd>
                  <a href="tel:+918668363694" className="text-[17px] font-medium text-ink underline decoration-hairline underline-offset-4 hover:decoration-ink outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-ink break-all">
                    +91 86683 63694
                  </a>
                  <p className="ax-small mt-1 text-muted-ink">Have a quick conversation about your requirements.</p>
                </dd>
              </div>
              <div className="grid grid-cols-[6.5rem_1fr] gap-x-4 border-b border-hairline py-5">
                <dt className="ax-label pt-1.5 text-muted-ink">Email us</dt>
                <dd>
                  <a href="mailto:business@axenzo.co.in" className="text-[17px] font-medium text-ink underline decoration-hairline underline-offset-4 hover:decoration-ink outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-ink break-all">
                    business@axenzo.co.in
                  </a>
                  <p className="ax-small mt-1 text-muted-ink">Share your project details or business requirements.</p>
                </dd>
              </div>
              <div className="grid grid-cols-[6.5rem_1fr] gap-x-4 border-b border-hairline py-5">
                <dt className="ax-label pt-1.5 text-muted-ink">Visit us</dt>
                <dd>
                  <address className="text-[17px] leading-snug font-medium text-ink not-italic">
                    {contact.address.map((l) => (
                      <span key={l} className="block">
                        {l}
                      </span>
                    ))}
                  </address>
                </dd>
              </div>
              <div className="grid grid-cols-[6.5rem_1fr] gap-x-4 border-b border-hairline py-5">
                <dt className="ax-label pt-1.5 text-muted-ink">Instagram</dt>
                <dd>
                  <a href="https://www.instagram.com/axenzo.official/" className="text-[17px] font-medium text-ink underline decoration-hairline underline-offset-4 hover:decoration-ink outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-ink break-all" target="_blank" rel="noopener noreferrer">
                    @axenzo.official
                  </a>
                </dd>
              </div>
              <div className="grid grid-cols-[6.5rem_1fr] gap-x-4 border-b border-hairline py-5">
                <dt className="ax-label pt-1.5 text-muted-ink">LinkedIn</dt>
                <dd>
                  <a href="https://www.linkedin.com/company/axenzo-tech/" className="text-[17px] font-medium text-ink underline decoration-hairline underline-offset-4 hover:decoration-ink outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-ink break-all" target="_blank" rel="noopener noreferrer">
                    axenzo-tech
                  </a>
                </dd>
              </div>
            </dl>
            <blockquote className="border-l border-ink pl-6">
              <p className="text-[clamp(22px,2.2vw,28px)] leading-[1.25] font-medium tracking-[-0.015em]">
                “AXENZO was built on a simple belief: technology should make running a business easier, not more complicated.”
              </p>
              <footer className="ax-label mt-5 text-muted-ink">Vedant Burgul · Founder, AXENZO</footer>
            </blockquote>
          </div>
        </div>
      </section>
    </>
  )
}
