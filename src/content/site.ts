/**
 * Copy shared by more than one page or component.
 * Every claim here comes from AXENZO's own site or web report.
 */

export const contact = {
  phone: "+91 86683 63694",
  phoneHref: "tel:+918668363694",
  email: "axenzo.business@gmail.com",
  instagram: "https://www.instagram.com/axenzo.official/",
  linkedin: "https://www.linkedin.com/company/axenzo-tech/",
  place: "Pune, India",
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

/** Tools named in the brief. */
export const tools = ["Email", "Forms", "WhatsApp", "CRM", "Spreadsheets", "Slack"]

export type Phase = {
  name: string
  title: string
  steps: { title: string; body: string }[]
  body: string
  deliverables: string
  inputs: string
  confirm: string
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
    confirm:
      "The report calls the Blueprint a short paid phase (1–2 weeks) ending in a fixed-price quote. Confirm before it is said.",
  },
  {
    name: "Build",
    title: "Iterative delivery",
    steps: [{ title: "Build & integrate", body: "We build custom software, AI-powered workflows and connected tools." }],
    body: "We implement your solution in short sprints. You review and approve each phase, and working modules are delivered incrementally: automated workflows, integrations, dashboards.",
    deliverables: "Working modules, delivered in stages.",
    inputs: "Review and approval at each phase.",
    confirm: "The report promises the first piece live “in weeks, not months”. Confirm before it is said.",
  },
  {
    name: "Run",
    title: "Support & improve",
    steps: [{ title: "Improve", body: "We monitor performance, refine workflows and help systems scale." }],
    body: "Once live, we continuously improve the solution, add features and resolve any issues as your business grows.",
    deliverables: "Ongoing improvements and support.",
    inputs: "Feedback and new requirements as the business evolves.",
    confirm:
      "The report has AXENZO hosting and monitoring client systems (or self-hosting) on a retainer. Confirm before it is said.",
  },
]

export type Testimonial = { quote: string; name: string; role: string; context?: string }

/**
 * SAMPLE testimonials. `placeholder: true` marks every card "Sample", and a
 * launch build (npm run build:launch) refuses to run until real quotes replace them.
 */
export const testimonials: { placeholder: boolean; items: Testimonial[]; short: Testimonial[] } = {
  placeholder: true,
  items: [
    {
      quote:
        "Sample testimonial. A client describes the process that used to take their team hours, and what changed once it ran on its own.",
      name: "[Client name]",
      role: "[Role, company]",
      context: "[Industry · project type]",
    },
    {
      quote:
        "Sample testimonial. A client explains how their tools now talk to each other, and what that means for their week.",
      name: "[Client name]",
      role: "[Role, company]",
      context: "[Industry · project type]",
    },
    {
      quote:
        "Sample testimonial. A client talks about working with AXENZO: how the problem was understood before anything was built.",
      name: "[Client name]",
      role: "[Role, company]",
      context: "[Industry · project type]",
    },
  ],
  short: [
    { quote: "Sample. One line on what the team stopped doing by hand.", name: "[Client name]", role: "[Role, company]" },
    { quote: "Sample. One line on seeing the whole operation in one place.", name: "[Client name]", role: "[Role, company]" },
    { quote: "Sample. One line on how the project was run.", name: "[Client name]", role: "[Role, company]" },
  ],
}
