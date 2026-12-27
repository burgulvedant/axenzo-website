import type { StaticImageData } from "next/image"

import prasadWatpade from "@/assets/people/prasad-watpade.jpg"
import rahulBurgul from "@/assets/people/rahul-burgul.jpg"

/**
 * Copy shared by more than one page or component.
 * Every claim here comes from AXENZO's own site or web report.
 */

export const contact = {
  phone: "+91 86683 63694",
  phoneHref: "tel:+918668363694",
  email: "business@axenzo.co.in",
  website: "www.axenzo.co.in",
  instagram: "https://www.instagram.com/axenzo.official/",
  linkedin: "https://www.linkedin.com/company/axenzo-tech/",
  place: "Pune, India",
  address: ["Off No 2, Audi Arcade,", "Opp Lake Town,", "Bibwewadi, Pune - 411037"],
}

export const nav = [
  { href: "/solutions", label: "Solutions" },
  { href: "/industries", label: "Industries" },
  { href: "/how-we-work", label: "How we work" },
  { href: "/about", label: "About" },
  { href: "/pricing", label: "Pricing" },
]

export const legal = [
  { href: "/legal/privacy-policy", label: "Privacy policy" },
  { href: "/legal/terms-of-service", label: "Terms of service" },
  { href: "/legal/cookie-policy", label: "Cookie policy" },
]

/** The five-step workflow rail. */
export const railSteps = ["Intake", "Triage", "Record", "Route", "Report"]

/** One line under each rail step: an illustrative workflow, not a client case. */
export const railLines = [
  "Requests arrive from email, forms and WhatsApp.",
  "Each request is sorted and prioritised.",
  "The details are captured once, in one place.",
  "The right person or system picks it up.",
  "You see status and results in one view.",
]

/** Tools named in the brief. */
export const tools = ["Email", "Forms", "WhatsApp", "CRM", "Spreadsheets", "Slack"]

export type Phase = {
  name: string
  title: string
  steps: { title: string; body: string }[]
  body: string
  deliverables: string
  inputs: string
}

/** Blueprint → Build → Run, from the web report. */
export const phases: Phase[] = [
  {
    name: "Blueprint",
    title: "Map & plan",
    steps: [
      { title: "Understand", body: "We study your workflows, challenges and business requirements." },
      { title: "Design", body: "We identify opportunities and design the right system for your needs." },
    ],
    body: "We map your end-to-end process and uncover bottlenecks, then give you a plan for implementation before any work begins.",
    deliverables: "Process diagram, prioritised solution plan, quote.",
    inputs: "Access to your team for interviews, sample data.",
  },
  {
    name: "Build",
    title: "Iterative delivery",
    steps: [{ title: "Build & integrate", body: "We build custom software, AI-powered workflows and connected tools." }],
    body: "We implement your solution in short sprints. You review and approve each phase, and working modules are delivered incrementally: automated workflows, integrations, dashboards.",
    deliverables: "Working modules, delivered in stages.",
    inputs: "Review and approval at each phase.",
  },
  {
    name: "Run",
    title: "Support & improve",
    steps: [{ title: "Improve", body: "We monitor performance, refine workflows and help systems scale." }],
    body: "Once live, we continuously improve the solution, add features and resolve any issues as your business grows.",
    deliverables: "Ongoing improvements and support.",
    inputs: "Feedback and new requirements as the business evolves.",
  },
]

export type Testimonial = {
  quote: string
  name: string
  role: string
  /** The client's organisation. */
  context?: string
  photo?: StaticImageData
}

/**
 * Real testimonials, supplied by AXENZO (27 Dec 2026) with each client's photo.
 * Quotes are shown exactly as supplied. Flip the flag below to bring back the
 * "Sample" marks while drafting; a launch build refuses to run while it is true.
 */
export const testimonials: { placeholder: boolean; items: Testimonial[] } = {
  placeholder: false,
  items: [
    {
      quote:
        "Working with AXENZO was a great experience. The team understood my requirements, delivered a solution that met my expectations, and maintained clear communication throughout. I appreciate their professionalism and dedication, and I would confidently trust them with future projects.",
      name: "Rahul Burgul",
      role: "Founder & Principal Financial Advisor",
      context: "RB Smart Financial Solutions",
      photo: rahulBurgul,
    },
    {
      quote:
        "I had a really positive experience working with AXENZO. They quickly grasped what I was looking for, kept me updated at every step, and delivered results that hit the mark. Their reliability and attention to detail make them a team I’d gladly work with again.",
      name: "Prasad Watpade",
      role: "Data analyst",
      context: "Daleside mart, Nottingam, UK",
      photo: prasadWatpade,
    },
  ],
}
