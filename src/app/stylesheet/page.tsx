import type { Metadata } from "next";
import { SectionHeader } from "@/components/brand";
import { StylesheetShell, type DocGroup } from "@/components/stylesheet-shell";
import { Faq } from "@/components/faq";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  title: { absolute: "AXENZO · Stylesheet" },
  description:
    "AXENZO design system: colour, type, spacing and components, as used on the site.",
};

const groups: DocGroup[] = [
  {
    title: "Start here",
    items: [
      { id: "introduction", label: "Introduction" },
      { id: "rules", label: "The rules" },
    ],
  },
  {
    title: "Foundations",
    items: [
      { id: "colour", label: "Colour" },
      { id: "type", label: "Type" },
      { id: "space", label: "Space and shape" },
    ],
  },
  {
    title: "Elements",
    items: [
      { id: "buttons", label: "Buttons" },
      { id: "inputs", label: "Inputs" },
      { id: "cards", label: "Cards and marks" },
    ],
  },
  { title: "Patterns", items: [{ id: "structures", label: "Structures" }] },
];

const rules = [
  {
    title: "Lime is a fill, never a word",
    body: "#BDFF0E appears only as a background: the primary button, a status dot, a highlight. Text is never lime.",
  },
  {
    title: "Hairlines first",
    body: "Edges are 1px hairlines in #E1E3DF on white or porcelain. The only shadow is the one card lift; there are no gradients.",
  },
  {
    title: "Corners are 2px",
    body: "Every button, input, card and tag uses the same 2px radius.",
  },
  {
    title: "Sans for words, mono for labels",
    body: "Instrument Sans carries headings and copy. JetBrains Mono, set small and spaced, carries labels, numbers and metadata.",
  },
  {
    title: "One dark chapter",
    body: "A page has at most one dark section, for the story that matters most. Everything else sits on porcelain and white.",
  },
  {
    title: "Only what is true",
    body: "No invented clients, numbers or testimonials, and no stock or generated imagery. Where something is missing, show a marked gap.",
  },
];

export default function StylesheetPage() {
  return (
    <>
      <StylesheetShell groups={groups}>
        <section id="introduction" className="scroll-mt-24 pt-10 lg:pt-16">
          <p className="ax-label text-muted-ink">
            AXENZO <span aria-hidden>/</span> Stylesheet{" "}
            <span aria-hidden>·</span> Start here
          </p>
          <h1 className="ax-display mt-6">Stylesheet</h1>
          <p className="ax-lede mt-5 max-w-[46ch] text-muted-ink">
            What the AXENZO site is made of, and how to read this guide.
          </p>
          <div className="mt-10 flex max-w-[68ch] flex-col gap-4 border-t border-dashed border-hairline pt-10 text-[17px] leading-relaxed">
            <p>
              This is the reference for everything the site is built from: the
              colours, the type, the spacing, the controls and the patterns. It
              is for whoever designs or builds the next page, so that a new page
              looks as if it had always been there.
            </p>
            <p className="text-muted-ink">
              Every example below is the real component or the real class the
              site uses, rendered live. When the site changes, this page changes
              with it.
            </p>
          </div>
        </section>
        <section id="rules" className="scroll-mt-24 pt-20">
          <h2 className="ax-h2">The rules</h2>
          <p className="ax-lede mt-3 text-muted-ink">
            Everything else in this guide is one of these rules applied to a
            case.
          </p>
          <ol className="mt-10 grid gap-px border border-hairline bg-hairline sm:grid-cols-2">
            {rules.map((r, i) => (
              <li
                key={r.title}
                className="flex flex-col gap-6 bg-surface p-6 md:p-8"
              >
                <span className="ax-label text-muted-ink">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="ax-h4">{r.title}</h3>
                  <p className="ax-small mt-2 text-muted-ink">{r.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
        <section id="colour" className="scroll-mt-24 pt-20">
          <div>
            <SectionHeader index={1} label="Colour" />
            <h2 className="ax-h3 mt-8 mb-10">
              Porcelain, white and ink. Lime is a fill, never a word.
            </h2>
            <h3 className="ax-label mb-4 text-muted-ink">Core</h3>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              <div className="flex flex-col border border-hairline bg-surface">
                <div
                  className="flex h-24 items-end p-3"
                  style={{
                    backgroundColor: "#F4F5F3",
                    borderBottom: "1px solid var(--ax-hairline)",
                  }}
                >
                  <span className="ax-label text-ink">#F4F5F3</span>
                </div>
                <div className="flex flex-col gap-1 p-3">
                  <span className="font-mono text-[13px] text-ink">
                    --ground
                  </span>
                  <span className="text-[13px] leading-snug text-muted-ink">
                    The porcelain page
                  </span>
                  <span className="ax-label mt-1 text-ink">
                    ink 18.1 · muted 4.6
                  </span>
                </div>
              </div>
              <div className="flex flex-col border border-hairline bg-surface">
                <div
                  className="flex h-24 items-end p-3"
                  style={{
                    backgroundColor: "#FFFFFF",
                    borderBottom: "1px solid var(--ax-hairline)",
                  }}
                >
                  <span className="ax-label text-ink">#FFFFFF</span>
                </div>
                <div className="flex flex-col gap-1 p-3">
                  <span className="font-mono text-[13px] text-ink">
                    --surface
                  </span>
                  <span className="text-[13px] leading-snug text-muted-ink">
                    Cards, inputs, secondary buttons
                  </span>
                  <span className="ax-label mt-1 text-ink">
                    ink 19.8 · muted 5.0
                  </span>
                </div>
              </div>
              <div className="flex flex-col border border-hairline bg-surface">
                <div
                  className="flex h-24 items-end p-3"
                  style={{
                    backgroundColor: "#0A0A0A",
                    borderBottom: "1px solid var(--ax-hairline)",
                  }}
                >
                  <span className="ax-label text-dark-ink">#0A0A0A</span>
                </div>
                <div className="flex flex-col gap-1 p-3">
                  <span className="font-mono text-[13px] text-ink">--ink</span>
                  <span className="text-[13px] leading-snug text-muted-ink">
                    Text, focus ring, the system spine
                  </span>
                </div>
              </div>
              <div className="flex flex-col border border-hairline bg-surface">
                <div
                  className="flex h-24 items-end p-3"
                  style={{
                    backgroundColor: "#6B7071",
                    borderBottom: "1px solid var(--ax-hairline)",
                  }}
                >
                  <span className="ax-label text-ink">#6B7071</span>
                </div>
                <div className="flex flex-col gap-1 p-3">
                  <span className="font-mono text-[13px] text-ink">
                    --muted
                  </span>
                  <span className="text-[13px] leading-snug text-muted-ink">
                    Supporting text, dashed rules
                  </span>
                </div>
              </div>
              <div className="flex flex-col border border-hairline bg-surface">
                <div
                  className="flex h-24 items-end p-3"
                  style={{
                    backgroundColor: "#E1E3DF",
                    borderBottom: "1px solid var(--ax-hairline)",
                  }}
                >
                  <span className="ax-label text-ink">#E1E3DF</span>
                </div>
                <div className="flex flex-col gap-1 p-3">
                  <span className="font-mono text-[13px] text-ink">
                    --hairline
                  </span>
                  <span className="text-[13px] leading-snug text-muted-ink">
                    Every border and rule
                  </span>
                </div>
              </div>
              <div className="flex flex-col border border-hairline bg-surface">
                <div
                  className="flex h-24 items-end p-3"
                  style={{
                    backgroundColor: "#BDFF0E",
                    borderBottom: "1px solid var(--ax-hairline)",
                  }}
                >
                  <span className="ax-label text-ink">#BDFF0E</span>
                </div>
                <div className="flex flex-col gap-1 p-3">
                  <span className="font-mono text-[13px] text-ink">
                    --accent
                  </span>
                  <span className="text-[13px] leading-snug text-muted-ink">
                    Lime. A fill, never text
                  </span>
                  <span className="ax-label mt-1 text-ink">
                    accent-ink 16.5
                  </span>
                </div>
              </div>
              <div className="flex flex-col border border-hairline bg-surface">
                <div
                  className="flex h-24 items-end p-3"
                  style={{
                    backgroundColor: "#0A0A0A",
                    borderBottom: "1px solid var(--ax-hairline)",
                  }}
                >
                  <span className="ax-label text-dark-ink">#0A0A0A</span>
                </div>
                <div className="flex flex-col gap-1 p-3">
                  <span className="font-mono text-[13px] text-ink">
                    --accent-ink
                  </span>
                  <span className="text-[13px] leading-snug text-muted-ink">
                    Text on lime
                  </span>
                </div>
              </div>
              <div className="flex flex-col border border-hairline bg-surface">
                <div
                  className="flex h-24 items-end p-3"
                  style={{
                    backgroundColor: "#0B0B0C",
                    borderBottom: "1px solid var(--ax-hairline)",
                  }}
                >
                  <span className="ax-label text-dark-ink">#0B0B0C</span>
                </div>
                <div className="flex flex-col gap-1 p-3">
                  <span className="font-mono text-[13px] text-ink">--dark</span>
                  <span className="text-[13px] leading-snug text-muted-ink">
                    The one dark chapter
                  </span>
                  <span className="ax-label mt-1 text-ink">
                    dark-ink 18.0 · dark-muted 7.6
                  </span>
                </div>
              </div>
            </div>
            <h3 className="ax-label mt-10 mb-4 text-muted-ink">Derived</h3>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              <div className="flex flex-col border border-hairline bg-surface">
                <div
                  className="flex h-24 items-end p-3"
                  style={{
                    backgroundColor: "#A9EA00",
                    borderBottom: "1px solid var(--ax-hairline)",
                  }}
                >
                  <span className="ax-label text-ink">#A9EA00</span>
                </div>
                <div className="flex flex-col gap-1 p-3">
                  <span className="font-mono text-[13px] text-ink">
                    --accent-hover
                  </span>
                  <span className="text-[13px] leading-snug text-muted-ink">
                    Lime under the pointer, pressed
                  </span>
                  <span className="ax-label mt-1 text-ink">
                    accent-ink 13.6
                  </span>
                </div>
              </div>
              <div className="flex flex-col border border-hairline bg-surface">
                <div
                  className="flex h-24 items-end p-3"
                  style={{
                    backgroundColor: "#EDF9D2",
                    borderBottom: "1px solid var(--ax-hairline)",
                  }}
                >
                  <span className="ax-label text-ink">#EDF9D2</span>
                </div>
                <div className="flex flex-col gap-1 p-3">
                  <span className="font-mono text-[13px] text-ink">
                    --accent-soft
                  </span>
                  <span className="text-[13px] leading-snug text-muted-ink">
                    The one selected row
                  </span>
                  <span className="ax-label mt-1 text-ink">
                    ink 18.0 · muted 4.6
                  </span>
                </div>
              </div>
              <div className="flex flex-col border border-hairline bg-surface">
                <div
                  className="flex h-24 items-end p-3"
                  style={{
                    backgroundColor: "#F4F5F3",
                    borderBottom: "1px solid var(--ax-hairline)",
                  }}
                >
                  <span className="ax-label text-ink">#F4F5F3</span>
                </div>
                <div className="flex flex-col gap-1 p-3">
                  <span className="font-mono text-[13px] text-ink">
                    --dark-ink
                  </span>
                  <span className="text-[13px] leading-snug text-muted-ink">
                    Text on dark
                  </span>
                </div>
              </div>
              <div className="flex flex-col border border-hairline bg-surface">
                <div
                  className="flex h-24 items-end p-3"
                  style={{
                    backgroundColor: "#9EA2A3",
                    borderBottom: "1px solid var(--ax-hairline)",
                  }}
                >
                  <span className="ax-label text-ink">#9EA2A3</span>
                </div>
                <div className="flex flex-col gap-1 p-3">
                  <span className="font-mono text-[13px] text-ink">
                    --dark-muted
                  </span>
                  <span className="text-[13px] leading-snug text-muted-ink">
                    Supporting text on dark
                  </span>
                </div>
              </div>
            </div>
            <div className="mt-10 grid gap-6 lg:grid-cols-2">
              <div className="border border-hairline bg-surface p-6">
                <h3 className="ax-label mb-4 text-ink">
                  Where lime may appear
                </h3>
                <ol className="flex flex-col">
                  <li className="flex min-h-12 items-center gap-4 border-t border-hairline py-2">
                    <span className="ax-label w-6 text-muted-ink">01</span>
                    <span className="text-[15px]">Primary buttons</span>
                    <span className="ml-auto flex items-center">
                      <button
                        type="button"
                        tabIndex={-1}
                        data-slot="button"
                        className="group/button inline-flex shrink-0 items-center justify-center gap-2 rounded-[2px] border border-transparent font-sans font-medium whitespace-nowrap outline-none select-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-ink active:translate-y-px disabled:pointer-events-none disabled:bg-hairline disabled:text-muted-ink disabled:border-transparent [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 bg-lime text-lime-ink hover:bg-lime-hover active:bg-lime-hover active:border-ink/0 h-9 px-3.5 text-[14px]"
                      >
                        Discuss a project
                      </button>
                    </span>
                  </li>
                  <li className="flex min-h-12 items-center gap-4 border-t border-hairline py-2">
                    <span className="ax-label w-6 text-muted-ink">02</span>
                    <span className="text-[15px]">Small status dots</span>
                    <span className="ml-auto flex items-center">
                      <span
                        aria-hidden
                        className="inline-block size-2 shrink-0 rounded-full bg-lime"
                      />
                    </span>
                  </li>
                  <li className="flex min-h-12 items-center gap-4 border-t border-hairline py-2">
                    <span className="ax-label w-6 text-muted-ink">03</span>
                    <span className="text-[15px]">One selected row</span>
                    <span className="ml-auto flex items-center">
                      <span className="h-6 w-28 border border-hairline bg-lime-soft" />
                    </span>
                  </li>
                  <li className="flex min-h-12 items-center gap-4 border-t border-hairline py-2">
                    <span className="ax-label w-6 text-muted-ink">04</span>
                    <span className="text-[15px]">One full band</span>
                    <span className="ml-auto flex items-center">
                      <span className="h-6 w-28 bg-lime" />
                    </span>
                  </li>
                  <li className="flex min-h-12 items-center gap-4 border-t border-hairline py-2">
                    <span className="ax-label w-6 text-muted-ink">05</span>
                    <span className="text-[15px]">
                      Section-header square
                    </span>
                    <span className="ml-auto flex items-center">
                      <span className="size-2 bg-lime" />
                    </span>
                  </li>
                </ol>
              </div>
              <div className="border border-hairline bg-surface p-6">
                <h3 className="ax-label mb-4 text-ink">Never</h3>
                <div className="flex flex-col gap-4">
                  <div className="flex items-center gap-4 border-t border-hairline pt-4">
                    <span className="ax-label w-16 shrink-0 text-muted-ink">
                      1.1 : 1
                    </span>
                    <span
                      className="text-[17px] font-medium"
                      style={{ color: "#BDFF0E" }}
                    >
                      Lime as text on porcelain
                    </span>
                  </div>
                  <p className="ax-small text-muted-ink">
                    Lime on ground measures 1.1:1, so it is never a word, a link
                    or an icon on light surfaces. No drop shadows besides the
                    card lift; no gradients; no other hues. There is no red: an
                    error is said in words and marked in ink.
                  </p>
                  <div className="mt-2 border-t border-hairline pt-4">
                    <div className="ax-label mb-2 text-ink">
                      The one extra value
                    </div>
                    <div className="flex items-center gap-4 bg-dark p-4">
                      <span className="h-px flex-1 bg-dark-hairline" />
                      <span className="ax-label text-dark-muted">
                        --dark-hairline
                      </span>
                    </div>
                    <p className="ax-small mt-2 text-muted-ink">
                      Rules on the dark chapter use a line darker than
                      dark-muted: dark-muted mixed 26% into dark. It is a mix of
                      two existing tones, not a new hue.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section id="type" className="scroll-mt-24 pt-20">
          <div>
            <SectionHeader index={2} label="Type" />
            <h2 className="ax-h3 mt-8 mb-10">
              One typeface: Instrument Sans speaks, JetBrains Mono keeps the
              books.
            </h2>
            <div className="border border-hairline bg-surface p-6 md:p-10">
              <div className="ax-label mb-6 text-muted-ink">
                AI · Automation · Business systems
              </div>
              <h1 className="ax-display">
                <span className="block">Less manual work.</span>
                <span className="block">Smarter business systems.</span>
              </h1>
              <p className="ax-lede mt-6 max-w-[58ch]">
                We help businesses turn manual tasks and repetitive processes
                into smart, automated workflows. Through AI, custom software and
                integrations, we connect the tools they use and make everyday
                operations simpler and more efficient.
              </p>
            </div>
            <div className="mt-6 border border-hairline bg-surface">
              <div className="grid gap-3 border-b border-hairline p-6 last:border-b-0 lg:grid-cols-[220px_1fr] lg:gap-10">
                <div className="flex flex-col gap-1">
                  <span className="text-[13px] font-medium">Display</span>
                  <span className="font-mono text-[11px] leading-snug text-muted-ink">
                    Instrument Sans 600 · fluid 44 → 84 · 0.98 · −3%
                  </span>
                </div>
                <div className="min-w-0">
                  <span className="ax-display block">Less manual work.</span>
                </div>
              </div>
              <div className="grid gap-3 border-b border-hairline p-6 last:border-b-0 lg:grid-cols-[220px_1fr] lg:gap-10">
                <div className="flex flex-col gap-1">
                  <span className="text-[13px] font-medium">H2</span>
                  <span className="font-mono text-[11px] leading-snug text-muted-ink">
                    Instrument Sans 600 · fluid 32 → 52 · 1.04 · −2.5%
                  </span>
                </div>
                <div className="min-w-0">
                  <span className="ax-h2 block">One workflow, end to end.</span>
                </div>
              </div>
              <div className="grid gap-3 border-b border-hairline p-6 last:border-b-0 lg:grid-cols-[220px_1fr] lg:gap-10">
                <div className="flex flex-col gap-1">
                  <span className="text-[13px] font-medium">H3</span>
                  <span className="font-mono text-[11px] leading-snug text-muted-ink">
                    Instrument Sans 500 · 24 · 1.2
                  </span>
                </div>
                <div className="min-w-0">
                  <span className="ax-h3 block">
                    Technology built around the way your business works.
                  </span>
                </div>
              </div>
              <div className="grid gap-3 border-b border-hairline p-6 last:border-b-0 lg:grid-cols-[220px_1fr] lg:gap-10">
                <div className="flex flex-col gap-1">
                  <span className="text-[13px] font-medium">H4</span>
                  <span className="font-mono text-[11px] leading-snug text-muted-ink">
                    Instrument Sans 500 · 18 · 1.3
                  </span>
                </div>
                <div className="min-w-0">
                  <span className="ax-h4 block">Workflow Automation</span>
                </div>
              </div>
              <div className="grid gap-3 border-b border-hairline p-6 last:border-b-0 lg:grid-cols-[220px_1fr] lg:gap-10">
                <div className="flex flex-col gap-1">
                  <span className="text-[13px] font-medium">Lede</span>
                  <span className="font-mono text-[11px] leading-snug text-muted-ink">
                    Instrument Sans 400 · 21 / 18 · 1.5 · muted
                  </span>
                </div>
                <div className="min-w-0">
                  <span className="ax-lede block">
                    No fixed packages. No unnecessary features.
                  </span>
                </div>
              </div>
              <div className="grid gap-3 border-b border-hairline p-6 last:border-b-0 lg:grid-cols-[220px_1fr] lg:gap-10">
                <div className="flex flex-col gap-1">
                  <span className="text-[13px] font-medium">Body</span>
                  <span className="font-mono text-[11px] leading-snug text-muted-ink">
                    Instrument Sans 400 · 16 · 1.6
                  </span>
                </div>
                <div className="min-w-0">
                  <span className="ax-body block max-w-[60ch]">
                    Automate repetitive processes and reduce manual work across
                    your business.
                  </span>
                </div>
              </div>
              <div className="grid gap-3 border-b border-hairline p-6 last:border-b-0 lg:grid-cols-[220px_1fr] lg:gap-10">
                <div className="flex flex-col gap-1">
                  <span className="text-[13px] font-medium">Small</span>
                  <span className="font-mono text-[11px] leading-snug text-muted-ink">
                    Instrument Sans 400 · 14 · 1.5
                  </span>
                </div>
                <div className="min-w-0">
                  <span className="ax-small block">
                    © 2026 AXENZO. All rights reserved.
                  </span>
                </div>
              </div>
              <div className="grid gap-3 border-b border-hairline p-6 last:border-b-0 lg:grid-cols-[220px_1fr] lg:gap-10">
                <div className="flex flex-col gap-1">
                  <span className="text-[13px] font-medium">Numeral</span>
                  <span className="font-mono text-[11px] leading-snug text-muted-ink">
                    JetBrains Mono 400 · fluid 56 → 88 · tabular
                  </span>
                </div>
                <div className="min-w-0">
                  <span className="ax-numeral block">01</span>
                </div>
              </div>
              <div className="grid gap-3 border-b border-hairline p-6 last:border-b-0 lg:grid-cols-[220px_1fr] lg:gap-10">
                <div className="flex flex-col gap-1">
                  <span className="text-[13px] font-medium">Label</span>
                  <span className="font-mono text-[11px] leading-snug text-muted-ink">
                    JetBrains Mono 400 · 12 · +6% · uppercase
                  </span>
                </div>
                <div className="min-w-0">
                  <span className="ax-label block">5 places · 4 handoffs</span>
                </div>
              </div>
              <div className="grid gap-3 border-b border-hairline p-6 last:border-b-0 lg:grid-cols-[220px_1fr] lg:gap-10">
                <div className="flex flex-col gap-1">
                  <span className="text-[13px] font-medium">Input label</span>
                  <span className="font-mono text-[11px] leading-snug text-muted-ink">
                    Instrument Sans 500 · 13 · ink
                  </span>
                </div>
                <div className="min-w-0">
                  <span className="block text-[13px] font-medium">Company</span>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section id="space" className="scroll-mt-24 pt-20">
          <div>
            <SectionHeader index={3} label="Space and shape" />
            <h2 className="ax-h3 mt-8 mb-10">
              1200 wide, two breakpoints, hairlines, one lift.
            </h2>
            <div className="grid gap-6 lg:grid-cols-2">
              <div className="border border-hairline bg-surface p-6">
                <h3 className="ax-label mb-5 text-ink">
                  Gutter · section rhythm
                </h3>
                <div className="grid grid-cols-[88px_1fr] items-center gap-4 border-t border-hairline py-4">
                  <span className="ax-label text-muted-ink">≥ 1080</span>
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-3">
                      <span
                        className="h-3 bg-ink"
                        style={{ width: "67.2px" }}
                      />
                      <span className="font-mono text-[12px]">gutter 56</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span
                        className="h-3 border border-ink"
                        style={{ width: "153.6px" }}
                      />
                      <span className="font-mono text-[12px]">section 128</span>
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-[88px_1fr] items-center gap-4 border-t border-hairline py-4">
                  <span className="ax-label text-muted-ink">760–1079</span>
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-3">
                      <span className="h-3 bg-ink" style={{ width: "48px" }} />
                      <span className="font-mono text-[12px]">gutter 40</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span
                        className="h-3 border border-ink"
                        style={{ width: "115.19999999999999px" }}
                      />
                      <span className="font-mono text-[12px]">section 96</span>
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-[88px_1fr] items-center gap-4 border-t border-hairline py-4">
                  <span className="ax-label text-muted-ink">{"< 760"}</span>
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-3">
                      <span className="h-3 bg-ink" style={{ width: "24px" }} />
                      <span className="font-mono text-[12px]">gutter 20</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span
                        className="h-3 border border-ink"
                        style={{ width: "86.39999999999999px" }}
                      />
                      <span className="font-mono text-[12px]">section 72</span>
                    </div>
                  </div>
                </div>
                <p className="ax-small mt-2 border-t border-hairline pt-4 text-muted-ink">
                  Container 1200px. Breakpoints 1080 and 760 only; Tailwind’s
                  others are removed.
                </p>
              </div>
              <div className="grid gap-6">
                <div className="grid grid-cols-2 gap-6">
                  <div className="flex flex-col gap-3 border border-hairline bg-surface p-6">
                    <span className="ax-label text-ink">Radius 2px</span>
                    <span className="h-16 rounded-[2px] border border-ink bg-ground" />
                    <span className="ax-small text-muted-ink">
                      Cards, inputs, buttons
                    </span>
                  </div>
                  <div className="flex flex-col gap-3 border border-hairline bg-surface p-6">
                    <span className="ax-label text-ink">Radius 999px</span>
                    <span className="flex h-16 items-center justify-center bg-ground">
                      <span
                        aria-hidden
                        className="inline-block size-2 shrink-0 rounded-full bg-lime"
                      />
                    </span>
                    <span className="ax-small text-muted-ink">
                      Status dots, nothing else
                    </span>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-6 bg-ground">
                  <div className="flex h-32 flex-col justify-between rounded-[2px] border border-hairline bg-surface p-4 shadow-lift">
                    <span className="ax-label text-ink">Card lift</span>
                    <span className="font-mono text-[11px] text-muted-ink">
                      0 12 32 −18 · ink 18%
                    </span>
                  </div>
                  <div className="flex h-32 flex-col justify-between rounded-[2px] border border-hairline bg-surface p-4">
                    <span className="ax-label text-ink">Everything else</span>
                    <span className="font-mono text-[11px] text-muted-ink">
                      hairline only
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section id="buttons" className="scroll-mt-24 pt-20">
          <div>
            <SectionHeader index={4} label="Buttons" />
            <h2 className="ax-h3 mt-8 mb-10">
              Three buttons and the dark one for the lime band. Focus is always
              a 2px ink ring.
            </h2>
            <div className="flex flex-col gap-0 border border-hairline bg-surface">
              <div className="grid gap-6 border-b border-hairline p-6 lg:grid-cols-[160px_1fr]">
                <span className="text-[13px] font-medium">Primary</span>
                <div className="bg-ground p-5">
                  <div className="grid grid-cols-2 gap-x-6 gap-y-6 md:grid-cols-3 xl:grid-cols-5">
                    <div className="flex flex-col items-start gap-3">
                      <span className="ax-label text-muted-ink">Rest</span>
                      <button
                        type="button"
                        tabIndex={-1}
                        data-slot="button"
                        className="group/button inline-flex shrink-0 items-center justify-center gap-2 rounded-[2px] border border-transparent font-sans font-medium whitespace-nowrap outline-none select-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-ink active:translate-y-px disabled:pointer-events-none disabled:bg-hairline disabled:text-muted-ink disabled:border-transparent [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 bg-lime text-lime-ink hover:bg-lime-hover active:bg-lime-hover active:border-ink/0 h-11 px-5 text-[15px] has-data-[icon=inline-end]:pr-4 has-data-[icon=inline-start]:pl-4"
                      >
                        Discuss a project
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="1em"
                          height="1em"
                          fill="currentColor"
                          viewBox="0 0 256 256"
                          data-icon="inline-end"
                        >
                          <path d="M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z" />
                        </svg>
                      </button>
                    </div>
                    <div className="flex flex-col items-start gap-3">
                      <span className="ax-label text-muted-ink">Hover</span>
                      <button
                        type="button"
                        tabIndex={-1}
                        data-slot="button"
                        data-demo="hover"
                        className="group/button inline-flex shrink-0 items-center justify-center gap-2 rounded-[2px] border border-transparent font-sans font-medium whitespace-nowrap outline-none select-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-ink active:translate-y-px disabled:pointer-events-none disabled:bg-hairline disabled:text-muted-ink disabled:border-transparent [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 bg-lime text-lime-ink hover:bg-lime-hover active:bg-lime-hover active:border-ink/0 h-11 px-5 text-[15px] has-data-[icon=inline-end]:pr-4 has-data-[icon=inline-start]:pl-4"
                      >
                        Discuss a project
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="1em"
                          height="1em"
                          fill="currentColor"
                          viewBox="0 0 256 256"
                          data-icon="inline-end"
                        >
                          <path d="M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z" />
                        </svg>
                      </button>
                    </div>
                    <div className="flex flex-col items-start gap-3">
                      <span className="ax-label text-muted-ink">Pressed</span>
                      <button
                        type="button"
                        tabIndex={-1}
                        data-slot="button"
                        data-demo="hover active"
                        className="group/button inline-flex shrink-0 items-center justify-center gap-2 rounded-[2px] border border-transparent font-sans font-medium whitespace-nowrap outline-none select-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-ink active:translate-y-px disabled:pointer-events-none disabled:bg-hairline disabled:text-muted-ink disabled:border-transparent [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 bg-lime text-lime-ink hover:bg-lime-hover active:bg-lime-hover active:border-ink/0 h-11 px-5 text-[15px] has-data-[icon=inline-end]:pr-4 has-data-[icon=inline-start]:pl-4"
                      >
                        Discuss a project
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="1em"
                          height="1em"
                          fill="currentColor"
                          viewBox="0 0 256 256"
                          data-icon="inline-end"
                        >
                          <path d="M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z" />
                        </svg>
                      </button>
                    </div>
                    <div className="flex flex-col items-start gap-3">
                      <span className="ax-label text-muted-ink">Focus</span>
                      <button
                        type="button"
                        tabIndex={-1}
                        data-slot="button"
                        data-demo="focus"
                        className="group/button inline-flex shrink-0 items-center justify-center gap-2 rounded-[2px] border border-transparent font-sans font-medium whitespace-nowrap outline-none select-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-ink active:translate-y-px disabled:pointer-events-none disabled:bg-hairline disabled:text-muted-ink disabled:border-transparent [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 bg-lime text-lime-ink hover:bg-lime-hover active:bg-lime-hover active:border-ink/0 h-11 px-5 text-[15px] has-data-[icon=inline-end]:pr-4 has-data-[icon=inline-start]:pl-4"
                      >
                        Discuss a project
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="1em"
                          height="1em"
                          fill="currentColor"
                          viewBox="0 0 256 256"
                          data-icon="inline-end"
                        >
                          <path d="M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z" />
                        </svg>
                      </button>
                    </div>
                    <div className="flex flex-col items-start gap-3">
                      <span className="ax-label text-muted-ink">Disabled</span>
                      <button
                        type="button"
                        data-disabled=""
                        tabIndex={-1}
                        disabled
                        data-slot="button"
                        className="group/button inline-flex shrink-0 items-center justify-center gap-2 rounded-[2px] border border-transparent font-sans font-medium whitespace-nowrap outline-none select-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-ink active:translate-y-px disabled:pointer-events-none disabled:bg-hairline disabled:text-muted-ink disabled:border-transparent [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 bg-lime text-lime-ink hover:bg-lime-hover active:bg-lime-hover active:border-ink/0 h-11 px-5 text-[15px] has-data-[icon=inline-end]:pr-4 has-data-[icon=inline-start]:pl-4"
                      >
                        Discuss a project
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="1em"
                          height="1em"
                          fill="currentColor"
                          viewBox="0 0 256 256"
                          data-icon="inline-end"
                        >
                          <path d="M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              <div className="grid gap-6 border-b border-hairline p-6 lg:grid-cols-[160px_1fr]">
                <span className="text-[13px] font-medium">Secondary</span>
                <div className="bg-ground p-5">
                  <div className="grid grid-cols-2 gap-x-6 gap-y-6 md:grid-cols-3 xl:grid-cols-5">
                    <div className="flex flex-col items-start gap-3">
                      <span className="ax-label text-muted-ink">Rest</span>
                      <button
                        type="button"
                        tabIndex={-1}
                        data-slot="button"
                        className="group/button inline-flex shrink-0 items-center justify-center gap-2 rounded-[2px] border font-sans font-medium whitespace-nowrap outline-none select-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-ink active:translate-y-px disabled:pointer-events-none disabled:bg-hairline disabled:text-muted-ink disabled:border-transparent [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 border-hairline bg-surface text-ink hover:border-ink active:border-ink active:bg-ground h-11 px-5 text-[15px] has-data-[icon=inline-end]:pr-4 has-data-[icon=inline-start]:pl-4"
                      >
                        What we build
                      </button>
                    </div>
                    <div className="flex flex-col items-start gap-3">
                      <span className="ax-label text-muted-ink">Hover</span>
                      <button
                        type="button"
                        tabIndex={-1}
                        data-slot="button"
                        data-demo="hover"
                        className="group/button inline-flex shrink-0 items-center justify-center gap-2 rounded-[2px] border font-sans font-medium whitespace-nowrap outline-none select-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-ink active:translate-y-px disabled:pointer-events-none disabled:bg-hairline disabled:text-muted-ink disabled:border-transparent [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 border-hairline bg-surface text-ink hover:border-ink active:border-ink active:bg-ground h-11 px-5 text-[15px] has-data-[icon=inline-end]:pr-4 has-data-[icon=inline-start]:pl-4"
                      >
                        What we build
                      </button>
                    </div>
                    <div className="flex flex-col items-start gap-3">
                      <span className="ax-label text-muted-ink">Pressed</span>
                      <button
                        type="button"
                        tabIndex={-1}
                        data-slot="button"
                        data-demo="hover active"
                        className="group/button inline-flex shrink-0 items-center justify-center gap-2 rounded-[2px] border font-sans font-medium whitespace-nowrap outline-none select-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-ink active:translate-y-px disabled:pointer-events-none disabled:bg-hairline disabled:text-muted-ink disabled:border-transparent [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 border-hairline bg-surface text-ink hover:border-ink active:border-ink active:bg-ground h-11 px-5 text-[15px] has-data-[icon=inline-end]:pr-4 has-data-[icon=inline-start]:pl-4"
                      >
                        What we build
                      </button>
                    </div>
                    <div className="flex flex-col items-start gap-3">
                      <span className="ax-label text-muted-ink">Focus</span>
                      <button
                        type="button"
                        tabIndex={-1}
                        data-slot="button"
                        data-demo="focus"
                        className="group/button inline-flex shrink-0 items-center justify-center gap-2 rounded-[2px] border font-sans font-medium whitespace-nowrap outline-none select-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-ink active:translate-y-px disabled:pointer-events-none disabled:bg-hairline disabled:text-muted-ink disabled:border-transparent [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 border-hairline bg-surface text-ink hover:border-ink active:border-ink active:bg-ground h-11 px-5 text-[15px] has-data-[icon=inline-end]:pr-4 has-data-[icon=inline-start]:pl-4"
                      >
                        What we build
                      </button>
                    </div>
                    <div className="flex flex-col items-start gap-3">
                      <span className="ax-label text-muted-ink">Disabled</span>
                      <button
                        type="button"
                        data-disabled=""
                        tabIndex={-1}
                        disabled
                        data-slot="button"
                        className="group/button inline-flex shrink-0 items-center justify-center gap-2 rounded-[2px] border font-sans font-medium whitespace-nowrap outline-none select-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-ink active:translate-y-px disabled:pointer-events-none disabled:bg-hairline disabled:text-muted-ink disabled:border-transparent [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 border-hairline bg-surface text-ink hover:border-ink active:border-ink active:bg-ground h-11 px-5 text-[15px] has-data-[icon=inline-end]:pr-4 has-data-[icon=inline-start]:pl-4"
                      >
                        What we build
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              <div className="grid gap-6 border-b border-hairline p-6 lg:grid-cols-[160px_1fr]">
                <span className="text-[13px] font-medium">Ghost</span>
                <div className="bg-ground p-5">
                  <div className="grid grid-cols-2 gap-x-6 gap-y-6 md:grid-cols-3 xl:grid-cols-5">
                    <div className="flex flex-col items-start gap-3">
                      <span className="ax-label text-muted-ink">Rest</span>
                      <button
                        type="button"
                        tabIndex={-1}
                        data-slot="button"
                        className="group/button inline-flex shrink-0 items-center justify-center gap-2 rounded-[2px] border border-transparent font-sans font-medium whitespace-nowrap outline-none select-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-ink active:translate-y-px disabled:pointer-events-none disabled:bg-hairline disabled:text-muted-ink disabled:border-transparent [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 text-ink hover:bg-surface active:bg-hairline h-11 px-5 text-[15px] has-data-[icon=inline-end]:pr-4 has-data-[icon=inline-start]:pl-4"
                      >
                        About
                      </button>
                    </div>
                    <div className="flex flex-col items-start gap-3">
                      <span className="ax-label text-muted-ink">Hover</span>
                      <button
                        type="button"
                        tabIndex={-1}
                        data-slot="button"
                        data-demo="hover"
                        className="group/button inline-flex shrink-0 items-center justify-center gap-2 rounded-[2px] border border-transparent font-sans font-medium whitespace-nowrap outline-none select-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-ink active:translate-y-px disabled:pointer-events-none disabled:bg-hairline disabled:text-muted-ink disabled:border-transparent [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 text-ink hover:bg-surface active:bg-hairline h-11 px-5 text-[15px] has-data-[icon=inline-end]:pr-4 has-data-[icon=inline-start]:pl-4"
                      >
                        About
                      </button>
                    </div>
                    <div className="flex flex-col items-start gap-3">
                      <span className="ax-label text-muted-ink">Pressed</span>
                      <button
                        type="button"
                        tabIndex={-1}
                        data-slot="button"
                        data-demo="hover active"
                        className="group/button inline-flex shrink-0 items-center justify-center gap-2 rounded-[2px] border border-transparent font-sans font-medium whitespace-nowrap outline-none select-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-ink active:translate-y-px disabled:pointer-events-none disabled:bg-hairline disabled:text-muted-ink disabled:border-transparent [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 text-ink hover:bg-surface active:bg-hairline h-11 px-5 text-[15px] has-data-[icon=inline-end]:pr-4 has-data-[icon=inline-start]:pl-4"
                      >
                        About
                      </button>
                    </div>
                    <div className="flex flex-col items-start gap-3">
                      <span className="ax-label text-muted-ink">Focus</span>
                      <button
                        type="button"
                        tabIndex={-1}
                        data-slot="button"
                        data-demo="focus"
                        className="group/button inline-flex shrink-0 items-center justify-center gap-2 rounded-[2px] border border-transparent font-sans font-medium whitespace-nowrap outline-none select-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-ink active:translate-y-px disabled:pointer-events-none disabled:bg-hairline disabled:text-muted-ink disabled:border-transparent [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 text-ink hover:bg-surface active:bg-hairline h-11 px-5 text-[15px] has-data-[icon=inline-end]:pr-4 has-data-[icon=inline-start]:pl-4"
                      >
                        About
                      </button>
                    </div>
                    <div className="flex flex-col items-start gap-3">
                      <span className="ax-label text-muted-ink">Disabled</span>
                      <button
                        type="button"
                        data-disabled=""
                        tabIndex={-1}
                        disabled
                        data-slot="button"
                        className="group/button inline-flex shrink-0 items-center justify-center gap-2 rounded-[2px] border border-transparent font-sans font-medium whitespace-nowrap outline-none select-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-ink active:translate-y-px disabled:pointer-events-none disabled:bg-hairline disabled:text-muted-ink disabled:border-transparent [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 text-ink hover:bg-surface active:bg-hairline h-11 px-5 text-[15px] has-data-[icon=inline-end]:pr-4 has-data-[icon=inline-start]:pl-4"
                      >
                        About
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              <div className="grid gap-6 p-6 lg:grid-cols-[160px_1fr]">
                <span className="text-[13px] font-medium">
                  Dark, on the lime band
                </span>
                <div className="bg-lime p-5">
                  <div className="grid grid-cols-2 gap-x-6 gap-y-6 md:grid-cols-3 xl:grid-cols-5">
                    <div className="flex flex-col items-start gap-3">
                      <span className="ax-label text-muted-ink">Rest</span>
                      <button
                        type="button"
                        tabIndex={-1}
                        data-slot="button"
                        className="group/button inline-flex shrink-0 items-center justify-center gap-2 rounded-[2px] border border-transparent font-sans font-medium whitespace-nowrap outline-none select-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-ink active:translate-y-px disabled:pointer-events-none disabled:bg-hairline disabled:text-muted-ink disabled:border-transparent [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 bg-dark text-dark-ink hover:bg-ink hover:underline hover:underline-offset-4 active:bg-ink h-11 px-5 text-[15px] has-data-[icon=inline-end]:pr-4 has-data-[icon=inline-start]:pl-4"
                      >
                        Discuss a project
                      </button>
                    </div>
                    <div className="flex flex-col items-start gap-3">
                      <span className="ax-label text-muted-ink">Hover</span>
                      <button
                        type="button"
                        tabIndex={-1}
                        data-slot="button"
                        data-demo="hover"
                        className="group/button inline-flex shrink-0 items-center justify-center gap-2 rounded-[2px] border border-transparent font-sans font-medium whitespace-nowrap outline-none select-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-ink active:translate-y-px disabled:pointer-events-none disabled:bg-hairline disabled:text-muted-ink disabled:border-transparent [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 bg-dark text-dark-ink hover:bg-ink hover:underline hover:underline-offset-4 active:bg-ink h-11 px-5 text-[15px] has-data-[icon=inline-end]:pr-4 has-data-[icon=inline-start]:pl-4"
                      >
                        Discuss a project
                      </button>
                    </div>
                    <div className="flex flex-col items-start gap-3">
                      <span className="ax-label text-muted-ink">Pressed</span>
                      <button
                        type="button"
                        tabIndex={-1}
                        data-slot="button"
                        data-demo="hover active"
                        className="group/button inline-flex shrink-0 items-center justify-center gap-2 rounded-[2px] border border-transparent font-sans font-medium whitespace-nowrap outline-none select-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-ink active:translate-y-px disabled:pointer-events-none disabled:bg-hairline disabled:text-muted-ink disabled:border-transparent [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 bg-dark text-dark-ink hover:bg-ink hover:underline hover:underline-offset-4 active:bg-ink h-11 px-5 text-[15px] has-data-[icon=inline-end]:pr-4 has-data-[icon=inline-start]:pl-4"
                      >
                        Discuss a project
                      </button>
                    </div>
                    <div className="flex flex-col items-start gap-3">
                      <span className="ax-label text-muted-ink">Focus</span>
                      <button
                        type="button"
                        tabIndex={-1}
                        data-slot="button"
                        data-demo="focus"
                        className="group/button inline-flex shrink-0 items-center justify-center gap-2 rounded-[2px] border border-transparent font-sans font-medium whitespace-nowrap outline-none select-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-ink active:translate-y-px disabled:pointer-events-none disabled:bg-hairline disabled:text-muted-ink disabled:border-transparent [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 bg-dark text-dark-ink hover:bg-ink hover:underline hover:underline-offset-4 active:bg-ink h-11 px-5 text-[15px] has-data-[icon=inline-end]:pr-4 has-data-[icon=inline-start]:pl-4"
                      >
                        Discuss a project
                      </button>
                    </div>
                    <div className="flex flex-col items-start gap-3">
                      <span className="ax-label text-muted-ink">Disabled</span>
                      <button
                        type="button"
                        data-disabled=""
                        tabIndex={-1}
                        disabled
                        data-slot="button"
                        className="group/button inline-flex shrink-0 items-center justify-center gap-2 rounded-[2px] border border-transparent font-sans font-medium whitespace-nowrap outline-none select-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-ink active:translate-y-px disabled:pointer-events-none disabled:bg-hairline disabled:text-muted-ink disabled:border-transparent [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 bg-dark text-dark-ink hover:bg-ink hover:underline hover:underline-offset-4 active:bg-ink h-11 px-5 text-[15px] has-data-[icon=inline-end]:pr-4 has-data-[icon=inline-start]:pl-4"
                      >
                        Discuss a project
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <p className="ax-small mt-4 max-w-[70ch] text-muted-ink">
              No CSS transitions: states switch instantly, as motion is
              Remotion’s job. Pressed sinks 1px. Disabled uses hairline and
              muted, never opacity. Primary carries the only arrow; the label
              says what happens.
            </p>
          </div>
        </section>
        <section id="inputs" className="scroll-mt-24 pt-20">
          <div>
            <SectionHeader index={5} label="Inputs" />
            <h2 className="ax-h3 mt-8 mb-10">
              White on the surface, hairline edges, ink labels at 13px.
            </h2>
            <div className="border border-hairline bg-surface p-6">
              <div className="grid gap-6 md:grid-cols-3">
                <div
                  role="group"
                  data-slot="field"
                  className="group/field flex w-full gap-2 flex-col *:w-full [&>.sr-only]:w-auto"
                >
                  <span className="ax-label text-muted-ink">Rest</span>
                  <label
                    data-slot="field-label"
                    className="items-center text-[13px] font-medium text-ink select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:text-muted-ink peer-disabled:cursor-not-allowed group/field-label peer/field-label flex w-fit gap-2 leading-snug group-data-[disabled=true]/field:text-muted-ink has-data-checked:border-primary/30 has-data-checked:bg-primary/5 has-[>[data-slot=field]]:rounded-none has-[>[data-slot=field]]:border has-[>[data-slot=field]]:not-has-[:disabled,[data-disabled]]:hover:bg-muted/50 has-[>[data-slot=field]]:has-[:focus-visible]:border-ring has-[>[data-slot=field]]:has-[:focus-visible]:ring-1 has-[>[data-slot=field]]:has-[:focus-visible]:ring-ring/50 *:data-[slot=field]:p-2 dark:has-data-checked:border-primary/20 dark:has-data-checked:bg-primary/10 has-[>[data-slot=field]]:w-full has-[>[data-slot=field]]:flex-col"
                    htmlFor="in-Rest"
                  >
                    Email
                  </label>
                  <input
                    id="in-Rest"
                    data-slot="input"
                    placeholder="you@company.com"
                    tabIndex={-1}
                    className="h-11 w-full min-w-0 rounded-[2px] border border-hairline bg-surface px-3.5 text-[15px] text-ink outline-none placeholder:text-muted-ink hover:border-muted-ink focus-visible:border-ink focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-ink disabled:cursor-not-allowed disabled:bg-ground disabled:text-muted-ink aria-invalid:border-ink aria-invalid:border-dashed"
                    value=""
                  />
                </div>
                <div
                  role="group"
                  data-slot="field"
                  className="group/field flex w-full gap-2 flex-col *:w-full [&>.sr-only]:w-auto"
                >
                  <span className="ax-label text-muted-ink">Hover</span>
                  <label
                    data-slot="field-label"
                    className="items-center text-[13px] font-medium text-ink select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:text-muted-ink peer-disabled:cursor-not-allowed group/field-label peer/field-label flex w-fit gap-2 leading-snug group-data-[disabled=true]/field:text-muted-ink has-data-checked:border-primary/30 has-data-checked:bg-primary/5 has-[>[data-slot=field]]:rounded-none has-[>[data-slot=field]]:border has-[>[data-slot=field]]:not-has-[:disabled,[data-disabled]]:hover:bg-muted/50 has-[>[data-slot=field]]:has-[:focus-visible]:border-ring has-[>[data-slot=field]]:has-[:focus-visible]:ring-1 has-[>[data-slot=field]]:has-[:focus-visible]:ring-ring/50 *:data-[slot=field]:p-2 dark:has-data-checked:border-primary/20 dark:has-data-checked:bg-primary/10 has-[>[data-slot=field]]:w-full has-[>[data-slot=field]]:flex-col"
                    htmlFor="in-Hover"
                  >
                    Email
                  </label>
                  <input
                    id="in-Hover"
                    data-slot="input"
                    data-demo="hover"
                    placeholder="you@company.com"
                    tabIndex={-1}
                    className="h-11 w-full min-w-0 rounded-[2px] border border-hairline bg-surface px-3.5 text-[15px] text-ink outline-none placeholder:text-muted-ink hover:border-muted-ink focus-visible:border-ink focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-ink disabled:cursor-not-allowed disabled:bg-ground disabled:text-muted-ink aria-invalid:border-ink aria-invalid:border-dashed"
                    value=""
                  />
                </div>
                <div
                  role="group"
                  data-slot="field"
                  className="group/field flex w-full gap-2 flex-col *:w-full [&>.sr-only]:w-auto"
                >
                  <span className="ax-label text-muted-ink">Focus</span>
                  <label
                    data-slot="field-label"
                    className="items-center text-[13px] font-medium text-ink select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:text-muted-ink peer-disabled:cursor-not-allowed group/field-label peer/field-label flex w-fit gap-2 leading-snug group-data-[disabled=true]/field:text-muted-ink has-data-checked:border-primary/30 has-data-checked:bg-primary/5 has-[>[data-slot=field]]:rounded-none has-[>[data-slot=field]]:border has-[>[data-slot=field]]:not-has-[:disabled,[data-disabled]]:hover:bg-muted/50 has-[>[data-slot=field]]:has-[:focus-visible]:border-ring has-[>[data-slot=field]]:has-[:focus-visible]:ring-1 has-[>[data-slot=field]]:has-[:focus-visible]:ring-ring/50 *:data-[slot=field]:p-2 dark:has-data-checked:border-primary/20 dark:has-data-checked:bg-primary/10 has-[>[data-slot=field]]:w-full has-[>[data-slot=field]]:flex-col"
                    htmlFor="in-Focus"
                  >
                    Email
                  </label>
                  <input
                    id="in-Focus"
                    data-slot="input"
                    data-demo="focus"
                    placeholder="you@company.com"
                    tabIndex={-1}
                    className="h-11 w-full min-w-0 rounded-[2px] border border-hairline bg-surface px-3.5 text-[15px] text-ink outline-none placeholder:text-muted-ink hover:border-muted-ink focus-visible:border-ink focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-ink disabled:cursor-not-allowed disabled:bg-ground disabled:text-muted-ink aria-invalid:border-ink aria-invalid:border-dashed"
                    value="Vedant"
                  />
                </div>
                <div
                  role="group"
                  data-slot="field"
                  className="group/field flex w-full gap-2 flex-col *:w-full [&>.sr-only]:w-auto"
                >
                  <span className="ax-label text-muted-ink">Filled</span>
                  <label
                    data-slot="field-label"
                    className="items-center text-[13px] font-medium text-ink select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:text-muted-ink peer-disabled:cursor-not-allowed group/field-label peer/field-label flex w-fit gap-2 leading-snug group-data-[disabled=true]/field:text-muted-ink has-data-checked:border-primary/30 has-data-checked:bg-primary/5 has-[>[data-slot=field]]:rounded-none has-[>[data-slot=field]]:border has-[>[data-slot=field]]:not-has-[:disabled,[data-disabled]]:hover:bg-muted/50 has-[>[data-slot=field]]:has-[:focus-visible]:border-ring has-[>[data-slot=field]]:has-[:focus-visible]:ring-1 has-[>[data-slot=field]]:has-[:focus-visible]:ring-ring/50 *:data-[slot=field]:p-2 dark:has-data-checked:border-primary/20 dark:has-data-checked:bg-primary/10 has-[>[data-slot=field]]:w-full has-[>[data-slot=field]]:flex-col"
                    htmlFor="in-Filled"
                  >
                    Email
                  </label>
                  <input
                    id="in-Filled"
                    data-slot="input"
                    placeholder="you@company.com"
                    tabIndex={-1}
                    className="h-11 w-full min-w-0 rounded-[2px] border border-hairline bg-surface px-3.5 text-[15px] text-ink outline-none placeholder:text-muted-ink hover:border-muted-ink focus-visible:border-ink focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-ink disabled:cursor-not-allowed disabled:bg-ground disabled:text-muted-ink aria-invalid:border-ink aria-invalid:border-dashed"
                    value="business@axenzo.co.in"
                  />
                </div>
                <div
                  role="group"
                  data-slot="field"
                  className="group/field flex w-full gap-2 flex-col *:w-full [&>.sr-only]:w-auto"
                  data-invalid="true"
                >
                  <span className="ax-label text-muted-ink">Invalid</span>
                  <label
                    data-slot="field-label"
                    className="items-center text-[13px] font-medium text-ink select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:text-muted-ink peer-disabled:cursor-not-allowed group/field-label peer/field-label flex w-fit gap-2 leading-snug group-data-[disabled=true]/field:text-muted-ink has-data-checked:border-primary/30 has-data-checked:bg-primary/5 has-[>[data-slot=field]]:rounded-none has-[>[data-slot=field]]:border has-[>[data-slot=field]]:not-has-[:disabled,[data-disabled]]:hover:bg-muted/50 has-[>[data-slot=field]]:has-[:focus-visible]:border-ring has-[>[data-slot=field]]:has-[:focus-visible]:ring-1 has-[>[data-slot=field]]:has-[:focus-visible]:ring-ring/50 *:data-[slot=field]:p-2 dark:has-data-checked:border-primary/20 dark:has-data-checked:bg-primary/10 has-[>[data-slot=field]]:w-full has-[>[data-slot=field]]:flex-col"
                    htmlFor="in-Invalid"
                  >
                    Email
                  </label>
                  <input
                    id="in-Invalid"
                    data-slot="input"
                    placeholder="you@company.com"
                    aria-invalid="true"
                    tabIndex={-1}
                    className="h-11 w-full min-w-0 rounded-[2px] border border-hairline bg-surface px-3.5 text-[15px] text-ink outline-none placeholder:text-muted-ink hover:border-muted-ink focus-visible:border-ink focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-ink disabled:cursor-not-allowed disabled:bg-ground disabled:text-muted-ink aria-invalid:border-ink aria-invalid:border-dashed"
                    value="axenzo.business@"
                  />
                  <div
                    role="alert"
                    data-slot="field-error"
                    className="flex items-baseline gap-2 text-[13px] font-normal text-ink before:font-mono before:text-[12px] before:content-['!'] before:font-medium"
                  >
                    Enter the whole address, with the part after the @.
                  </div>
                </div>
                <div
                  role="group"
                  data-slot="field"
                  className="group/field flex w-full gap-2 flex-col *:w-full [&>.sr-only]:w-auto"
                  data-disabled="true"
                >
                  <span className="ax-label text-muted-ink">Disabled</span>
                  <label
                    data-slot="field-label"
                    className="items-center text-[13px] font-medium text-ink select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:text-muted-ink peer-disabled:cursor-not-allowed group/field-label peer/field-label flex w-fit gap-2 leading-snug group-data-[disabled=true]/field:text-muted-ink has-data-checked:border-primary/30 has-data-checked:bg-primary/5 has-[>[data-slot=field]]:rounded-none has-[>[data-slot=field]]:border has-[>[data-slot=field]]:not-has-[:disabled,[data-disabled]]:hover:bg-muted/50 has-[>[data-slot=field]]:has-[:focus-visible]:border-ring has-[>[data-slot=field]]:has-[:focus-visible]:ring-1 has-[>[data-slot=field]]:has-[:focus-visible]:ring-ring/50 *:data-[slot=field]:p-2 dark:has-data-checked:border-primary/20 dark:has-data-checked:bg-primary/10 has-[>[data-slot=field]]:w-full has-[>[data-slot=field]]:flex-col"
                    htmlFor="in-Disabled"
                  >
                    Email
                  </label>
                  <input
                    data-disabled=""
                    id="in-Disabled"
                    disabled
                    data-slot="input"
                    placeholder="you@company.com"
                    tabIndex={-1}
                    className="h-11 w-full min-w-0 rounded-[2px] border border-hairline bg-surface px-3.5 text-[15px] text-ink outline-none placeholder:text-muted-ink hover:border-muted-ink focus-visible:border-ink focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-ink disabled:cursor-not-allowed disabled:bg-ground disabled:text-muted-ink aria-invalid:border-ink aria-invalid:border-dashed"
                    value=""
                  />
                </div>
              </div>
              <div className="mt-8 border-t border-hairline pt-6">
                <div
                  role="group"
                  data-slot="field"
                  className="group/field flex w-full gap-2 flex-col *:w-full [&>.sr-only]:w-auto"
                >
                  <label
                    data-slot="field-label"
                    className="items-center text-[13px] font-medium text-ink select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:text-muted-ink peer-disabled:cursor-not-allowed group/field-label peer/field-label flex w-fit gap-2 leading-snug group-data-[disabled=true]/field:text-muted-ink has-data-checked:border-primary/30 has-data-checked:bg-primary/5 has-[>[data-slot=field]]:rounded-none has-[>[data-slot=field]]:border has-[>[data-slot=field]]:not-has-[:disabled,[data-disabled]]:hover:bg-muted/50 has-[>[data-slot=field]]:has-[:focus-visible]:border-ring has-[>[data-slot=field]]:has-[:focus-visible]:ring-1 has-[>[data-slot=field]]:has-[:focus-visible]:ring-ring/50 *:data-[slot=field]:p-2 dark:has-data-checked:border-primary/20 dark:has-data-checked:bg-primary/10 has-[>[data-slot=field]]:w-full has-[>[data-slot=field]]:flex-col"
                    htmlFor="msg"
                  >
                    Message
                  </label>
                  <textarea
                    data-slot="textarea"
                    className="flex field-sizing-content min-h-32 w-full rounded-[2px] border border-hairline bg-surface px-3.5 py-3 text-[15px] leading-relaxed text-ink outline-none placeholder:text-muted-ink hover:border-muted-ink focus-visible:border-ink focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-ink disabled:cursor-not-allowed disabled:bg-ground disabled:text-muted-ink aria-invalid:border-ink aria-invalid:border-dashed"
                    id="msg"
                    placeholder=""
                    tabIndex={-1}
                  />
                </div>
                <p className="ax-small mt-3 text-muted-ink">
                  Labels sit above the field in ink at 13px; helper and error
                  text sit below. An error is said in words and marked with a
                  dashed ink edge, never in red.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section id="cards" className="scroll-mt-24 pt-20">
          <div>
            <SectionHeader index={6} label="Cards and marks" />
            <h2 className="ax-h3 mt-8 mb-10">
              White on porcelain, a hairline, a mono label top-left.
            </h2>
            <div className="grid gap-6 md:grid-cols-3">
              <div
                data-slot="card"
                data-size="default"
                className="group/card relative flex flex-col gap-(--card-spacing) overflow-hidden rounded-[2px] border border-hairline bg-surface py-(--card-spacing) text-[15px] leading-relaxed text-ink shadow-lift [--card-spacing:--spacing(6)] has-data-[slot=card-footer]:pb-0 has-[>img:first-child]:pt-0 data-[size=sm]:[--card-spacing:--spacing(3)] data-[size=sm]:has-data-[slot=card-footer]:pb-0 *:[img:first-child]:rounded-none *:[img:last-child]:rounded-none"
              >
                <div
                  data-slot="card-label"
                  className="ax-label px-(--card-spacing) text-muted-ink"
                >
                  01 · Capability
                </div>
                <div
                  data-slot="card-header"
                  className="group/card-header @container/card-header grid auto-rows-min items-start gap-1 rounded-none px-(--card-spacing) has-data-[slot=card-action]:grid-cols-[1fr_auto] has-data-[slot=card-description]:grid-rows-[auto_auto] [.border-b]:pb-(--card-spacing)"
                >
                  <div
                    data-slot="card-title"
                    className="font-sans text-[20px] leading-tight font-medium tracking-[-0.015em]"
                  >
                    AI Agents
                  </div>
                  <div
                    data-slot="card-description"
                    className="text-[15px] leading-relaxed text-muted-ink"
                  >
                    Intelligent assistants that handle customer queries,
                    business tasks and routine operations.
                  </div>
                </div>
              </div>
              <div
                data-slot="card"
                data-size="default"
                className="group/card relative flex flex-col gap-(--card-spacing) overflow-hidden rounded-[2px] border border-hairline bg-surface py-(--card-spacing) text-[15px] leading-relaxed text-ink shadow-lift [--card-spacing:--spacing(6)] has-data-[slot=card-footer]:pb-0 has-[>img:first-child]:pt-0 data-[size=sm]:[--card-spacing:--spacing(3)] data-[size=sm]:has-data-[slot=card-footer]:pb-0 *:[img:first-child]:rounded-none *:[img:last-child]:rounded-none"
              >
                <div
                  data-slot="card-label"
                  className="ax-label px-(--card-spacing) text-muted-ink"
                >
                  Callout
                </div>
                <div
                  data-slot="card-header"
                  className="group/card-header @container/card-header grid auto-rows-min items-start gap-1 rounded-none px-(--card-spacing) has-data-[slot=card-action]:grid-cols-[1fr_auto] has-data-[slot=card-description]:grid-rows-[auto_auto] [.border-b]:pb-(--card-spacing)"
                >
                  <div
                    data-slot="card-title"
                    className="font-sans text-[20px] leading-tight font-medium tracking-[-0.015em]"
                  >
                    One solution. Built around your needs.
                  </div>
                  <div
                    data-slot="card-description"
                    className="text-[15px] leading-relaxed text-muted-ink"
                  >
                    No fixed packages. No unnecessary features.
                  </div>
                </div>
                <div data-slot="card-content" className="px-(--card-spacing)">
                  <button
                    type="button"
                    tabIndex={-1}
                    data-slot="button"
                    className="group/button inline-flex shrink-0 items-center justify-center gap-2 rounded-[2px] border border-transparent font-sans font-medium whitespace-nowrap outline-none select-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-ink active:translate-y-px disabled:pointer-events-none disabled:bg-hairline disabled:text-muted-ink disabled:border-transparent [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 bg-lime text-lime-ink hover:bg-lime-hover active:bg-lime-hover active:border-ink/0 h-11 px-5 text-[15px] has-data-[icon=inline-end]:pr-4 has-data-[icon=inline-start]:pl-4"
                  >
                    Discuss a project
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="1em"
                      height="1em"
                      fill="currentColor"
                      viewBox="0 0 256 256"
                      data-icon="inline-end"
                    >
                      <path d="M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z" />
                    </svg>
                  </button>
                </div>
              </div>
              <div className="flex flex-col gap-6 border border-hairline bg-surface p-6">
                <div className="flex flex-col gap-3">
                  <span className="ax-label text-muted-ink">Tool chips</span>
                  <div className="flex flex-wrap gap-2">
                    <span
                      data-slot="badge"
                      data-variant="default"
                      className="group/badge inline-flex w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-[2px] border whitespace-nowrap focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-ink has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&>svg]:pointer-events-none [&>svg]:size-3! h-7 border-hairline bg-surface px-2.5 font-mono text-[12px] font-normal tracking-[0.02em] text-ink"
                    >
                      Email
                    </span>
                    <span
                      data-slot="badge"
                      data-variant="default"
                      className="group/badge inline-flex w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-[2px] border whitespace-nowrap focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-ink has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&>svg]:pointer-events-none [&>svg]:size-3! h-7 border-hairline bg-surface px-2.5 font-mono text-[12px] font-normal tracking-[0.02em] text-ink"
                    >
                      Forms
                    </span>
                    <span
                      data-slot="badge"
                      data-variant="default"
                      className="group/badge inline-flex w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-[2px] border whitespace-nowrap focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-ink has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&>svg]:pointer-events-none [&>svg]:size-3! h-7 border-hairline bg-surface px-2.5 font-mono text-[12px] font-normal tracking-[0.02em] text-ink"
                    >
                      WhatsApp
                    </span>
                    <span
                      data-slot="badge"
                      data-variant="default"
                      className="group/badge inline-flex w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-[2px] border whitespace-nowrap focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-ink has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&>svg]:pointer-events-none [&>svg]:size-3! h-7 border-hairline bg-surface px-2.5 font-mono text-[12px] font-normal tracking-[0.02em] text-ink"
                    >
                      CRM
                    </span>
                    <span
                      data-slot="badge"
                      data-variant="default"
                      className="group/badge inline-flex w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-[2px] border whitespace-nowrap focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-ink has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&>svg]:pointer-events-none [&>svg]:size-3! h-7 border-hairline bg-surface px-2.5 font-mono text-[12px] font-normal tracking-[0.02em] text-ink"
                    >
                      Spreadsheets
                    </span>
                    <span
                      data-slot="badge"
                      data-variant="default"
                      className="group/badge inline-flex w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-[2px] border whitespace-nowrap focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-ink has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&>svg]:pointer-events-none [&>svg]:size-3! h-7 border-hairline bg-surface px-2.5 font-mono text-[12px] font-normal tracking-[0.02em] text-ink"
                    >
                      Slack
                    </span>
                  </div>
                </div>
                <div className="flex flex-col gap-3">
                  <span className="ax-label text-muted-ink">Status</span>
                  <span className="flex items-center gap-2 text-[14px]">
                    <span
                      aria-hidden
                      className="inline-block size-2 shrink-0 rounded-full bg-lime"
                    />
                    Ready to scale
                  </span>
                </div>
                <div className="flex flex-col gap-3">
                  <span className="ax-label text-muted-ink">Marked gap</span>
                  <div
                    data-gap="true"
                    className="border border-dashed px-3 py-2 font-mono text-[12px] leading-snug tracking-[0.02em] border-ink text-ink flex items-start gap-2"
                  >
                    <span className="font-medium">[gap]</span>
                    <span className="text-muted-ink">
                      Hero ledger rows: awaiting AXENZO copy
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-6 bg-dark p-6 md:p-10">
              <SectionHeader index={2} label="The dark chapter" tone="dark" />
              <h3 className="ax-h2 mt-8 text-dark-ink">
                One workflow, end to end.
              </h3>
              <div className="mt-8 flex flex-wrap gap-2">
                <span
                  data-slot="badge"
                  data-variant="dark"
                  className="group/badge inline-flex w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-[2px] border whitespace-nowrap focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-ink has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&>svg]:pointer-events-none [&>svg]:size-3! h-7 border-dark-hairline bg-transparent px-2.5 font-mono text-[12px] font-normal tracking-[0.02em] text-dark-ink"
                >
                  Email
                </span>
                <span
                  data-slot="badge"
                  data-variant="dark"
                  className="group/badge inline-flex w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-[2px] border whitespace-nowrap focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-ink has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&>svg]:pointer-events-none [&>svg]:size-3! h-7 border-dark-hairline bg-transparent px-2.5 font-mono text-[12px] font-normal tracking-[0.02em] text-dark-ink"
                >
                  Forms
                </span>
                <span
                  data-slot="badge"
                  data-variant="dark"
                  className="group/badge inline-flex w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-[2px] border whitespace-nowrap focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-ink has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&>svg]:pointer-events-none [&>svg]:size-3! h-7 border-dark-hairline bg-transparent px-2.5 font-mono text-[12px] font-normal tracking-[0.02em] text-dark-ink"
                >
                  WhatsApp
                </span>
                <span
                  data-slot="badge"
                  data-variant="dark"
                  className="group/badge inline-flex w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-[2px] border whitespace-nowrap focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-ink has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&>svg]:pointer-events-none [&>svg]:size-3! h-7 border-dark-hairline bg-transparent px-2.5 font-mono text-[12px] font-normal tracking-[0.02em] text-dark-ink"
                >
                  CRM
                </span>
                <span
                  data-slot="badge"
                  data-variant="dark"
                  className="group/badge inline-flex w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-[2px] border whitespace-nowrap focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-ink has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&>svg]:pointer-events-none [&>svg]:size-3! h-7 border-dark-hairline bg-transparent px-2.5 font-mono text-[12px] font-normal tracking-[0.02em] text-dark-ink"
                >
                  Spreadsheets
                </span>
                <span
                  data-slot="badge"
                  data-variant="dark"
                  className="group/badge inline-flex w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-[2px] border whitespace-nowrap focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-ink has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&>svg]:pointer-events-none [&>svg]:size-3! h-7 border-dark-hairline bg-transparent px-2.5 font-mono text-[12px] font-normal tracking-[0.02em] text-dark-ink"
                >
                  Slack
                </span>
              </div>
              <p className="ax-small mt-6 text-dark-muted">
                An example pattern, not a client case study.
              </p>
            </div>
          </div>
        </section>
        <section id="structures" className="scroll-mt-24 pt-20">
          <div>
            <SectionHeader index={7} label="Structures" />
            <h2 className="ax-h3 mt-8 mb-10">
              The section header, the ledger’s parts and the question list.
            </h2>
            <div className="border border-hairline bg-surface p-6">
              <span className="ax-label mb-4 block text-muted-ink">
                Section header
              </span>
              <SectionHeader index={3} label="What we build" />
            </div>
            <div className="mt-6 border border-hairline bg-surface p-6 md:p-8">
              <span className="ax-label mb-6 block text-muted-ink">
                Ledger parts · rows are copy gaps until you supply them
              </span>
              <div className="grid items-start gap-6 lg:grid-cols-[1fr_auto_1fr]">
                <div data-ledger="today" className="flex min-w-0 flex-col">
                  <div className="ax-label flex items-center gap-2 pb-3 text-ink">
                    Today
                  </div>
                  <ol className="relative flex flex-col border-t border-dashed border-muted-ink">
                    <li className="flex min-h-12 items-center gap-4 border-b border-dashed border-muted-ink py-3">
                      <span className="ax-label w-6 shrink-0 text-muted-ink">
                        01
                      </span>
                      <span
                        className="flex min-w-0 flex-1 text-[15px] text-ink md:pl-[var(--drift)]"
                        style={{ "--drift": "0px" } as React.CSSProperties}
                      >
                        <span
                          data-gap="true"
                          className="border border-dashed px-3 font-mono text-[12px] leading-snug tracking-[0.02em] border-ink text-ink inline-flex items-center gap-2 py-0.5"
                        >
                          <span className="font-medium">[gap]</span>
                          <span className="text-muted-ink">place 1</span>
                        </span>
                      </span>
                    </li>
                    <li className="flex min-h-12 items-center gap-4 border-b border-dashed border-muted-ink py-3">
                      <span className="ax-label w-6 shrink-0 text-muted-ink">
                        02
                      </span>
                      <span
                        className="flex min-w-0 flex-1 text-[15px] text-ink md:pl-[var(--drift)]"
                        style={{ "--drift": "18px" } as React.CSSProperties}
                      >
                        <span
                          data-gap="true"
                          className="border border-dashed px-3 font-mono text-[12px] leading-snug tracking-[0.02em] border-ink text-ink inline-flex items-center gap-2 py-0.5"
                        >
                          <span className="font-medium">[gap]</span>
                          <span className="text-muted-ink">place 2</span>
                        </span>
                      </span>
                    </li>
                    <li className="flex min-h-12 items-center gap-4 border-b border-dashed border-muted-ink py-3">
                      <span className="ax-label w-6 shrink-0 text-muted-ink">
                        03
                      </span>
                      <span
                        className="flex min-w-0 flex-1 text-[15px] text-ink md:pl-[var(--drift)]"
                        style={{ "--drift": "6px" } as React.CSSProperties}
                      >
                        <span
                          data-gap="true"
                          className="border border-dashed px-3 font-mono text-[12px] leading-snug tracking-[0.02em] border-ink text-ink inline-flex items-center gap-2 py-0.5"
                        >
                          <span className="font-medium">[gap]</span>
                          <span className="text-muted-ink">place 3</span>
                        </span>
                      </span>
                    </li>
                    <li className="flex min-h-12 items-center gap-4 border-b border-dashed border-muted-ink py-3">
                      <span className="ax-label w-6 shrink-0 text-muted-ink">
                        04
                      </span>
                      <span
                        className="flex min-w-0 flex-1 text-[15px] text-ink md:pl-[var(--drift)]"
                        style={{ "--drift": "26px" } as React.CSSProperties}
                      >
                        <span
                          data-gap="true"
                          className="border border-dashed px-3 font-mono text-[12px] leading-snug tracking-[0.02em] border-ink text-ink inline-flex items-center gap-2 py-0.5"
                        >
                          <span className="font-medium">[gap]</span>
                          <span className="text-muted-ink">place 4</span>
                        </span>
                      </span>
                    </li>
                    <li className="flex min-h-12 items-center gap-4 border-b border-dashed border-muted-ink py-3">
                      <span className="ax-label w-6 shrink-0 text-muted-ink">
                        05
                      </span>
                      <span
                        className="flex min-w-0 flex-1 text-[15px] text-ink md:pl-[var(--drift)]"
                        style={{ "--drift": "10px" } as React.CSSProperties}
                      >
                        <span
                          data-gap="true"
                          className="border border-dashed px-3 font-mono text-[12px] leading-snug tracking-[0.02em] border-ink text-ink inline-flex items-center gap-2 py-0.5"
                        >
                          <span className="font-medium">[gap]</span>
                          <span className="text-muted-ink">place 5</span>
                        </span>
                      </span>
                    </li>
                  </ol>
                  <div className="ax-label mt-3 text-muted-ink">
                    5 places · 4 handoffs
                  </div>
                </div>
                <div
                  className="flex items-center justify-center lg:pt-24"
                  aria-hidden
                >
                  <span className="flex size-10 items-center justify-center bg-lime text-lime-ink">
                    <svg
                      viewBox="0 0 16 16"
                      className="size-4 rotate-90 lg:rotate-0"
                      fill="none"
                    >
                      <path
                        d="M2 8h11M9 4l4 4-4 4"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="square"
                      />
                    </svg>
                  </span>
                </div>
                <div data-ledger="system" className="flex min-w-0 flex-col">
                  <div className="ax-label flex items-center gap-2 pb-3 text-ink">
                    <span aria-hidden className="size-2 bg-lime" />
                    With a system
                  </div>
                  <ol className="relative flex flex-col border-t border-ink">
                    <span
                      aria-hidden
                      className="absolute top-0 bottom-0 left-[15px] z-[1] w-px origin-top bg-ink"
                    />
                    <li
                      aria-current="true"
                      className="relative flex min-h-12 items-center gap-4 border-b border-hairline py-3 pr-3 bg-lime-soft"
                    >
                      <span
                        aria-hidden
                        className="relative z-10 ml-[11px] size-[9px] shrink-0 border border-ink bg-surface"
                      />
                      <span className="relative flex min-w-0 flex-1 items-center gap-4">
                        <span className="ax-label w-6 shrink-0 text-muted-ink">
                          01
                        </span>
                        <span className="flex min-w-0 flex-1 text-[15px] text-ink">
                          <span
                            data-gap="true"
                            className="border border-dashed px-3 font-mono text-[12px] leading-snug tracking-[0.02em] border-ink text-ink inline-flex items-center gap-2 py-0.5"
                          >
                            <span className="font-medium">[gap]</span>
                            <span className="text-muted-ink">step 1</span>
                          </span>
                        </span>
                      </span>
                    </li>
                    <li className="relative flex min-h-12 items-center gap-4 border-b border-hairline py-3 pr-3">
                      <span
                        aria-hidden
                        className="relative z-10 ml-[11px] size-[9px] shrink-0 border border-ink bg-surface"
                      />
                      <span className="relative flex min-w-0 flex-1 items-center gap-4">
                        <span className="ax-label w-6 shrink-0 text-muted-ink">
                          02
                        </span>
                        <span className="flex min-w-0 flex-1 text-[15px] text-ink">
                          <span
                            data-gap="true"
                            className="border border-dashed px-3 font-mono text-[12px] leading-snug tracking-[0.02em] border-ink text-ink inline-flex items-center gap-2 py-0.5"
                          >
                            <span className="font-medium">[gap]</span>
                            <span className="text-muted-ink">step 2</span>
                          </span>
                        </span>
                      </span>
                    </li>
                    <li className="relative flex min-h-12 items-center gap-4 border-b border-hairline py-3 pr-3">
                      <span
                        aria-hidden
                        className="relative z-10 ml-[11px] size-[9px] shrink-0 border border-ink bg-surface"
                      />
                      <span className="relative flex min-w-0 flex-1 items-center gap-4">
                        <span className="ax-label w-6 shrink-0 text-muted-ink">
                          03
                        </span>
                        <span className="flex min-w-0 flex-1 text-[15px] text-ink">
                          <span
                            data-gap="true"
                            className="border border-dashed px-3 font-mono text-[12px] leading-snug tracking-[0.02em] border-ink text-ink inline-flex items-center gap-2 py-0.5"
                          >
                            <span className="font-medium">[gap]</span>
                            <span className="text-muted-ink">step 3</span>
                          </span>
                        </span>
                      </span>
                    </li>
                    <li className="relative flex min-h-12 items-center gap-4 border-b border-hairline py-3 pr-3">
                      <span
                        aria-hidden
                        className="relative z-10 ml-[11px] size-[9px] shrink-0 border border-ink bg-surface"
                      />
                      <span className="relative flex min-w-0 flex-1 items-center gap-4">
                        <span className="ax-label w-6 shrink-0 text-muted-ink">
                          04
                        </span>
                        <span className="flex min-w-0 flex-1 text-[15px] text-ink">
                          <span
                            data-gap="true"
                            className="border border-dashed px-3 font-mono text-[12px] leading-snug tracking-[0.02em] border-ink text-ink inline-flex items-center gap-2 py-0.5"
                          >
                            <span className="font-medium">[gap]</span>
                            <span className="text-muted-ink">step 4</span>
                          </span>
                        </span>
                      </span>
                    </li>
                  </ol>
                  <div className="ax-label mt-3 text-muted-ink">
                    1 system · 0 handoffs
                  </div>
                </div>
              </div>
              <p className="ax-small mt-6 max-w-[70ch] text-muted-ink">
                Today: dashed rules, rows drifting off the column. With a
                system: one ink spine, square nodes, the first row selected in
                accent-soft. The lime node points right; stacked below 1080 it
                turns to point down.
              </p>
            </div>
            <div className="mt-6 grid gap-6 border border-hairline bg-surface p-6 lg:grid-cols-[1fr_1.4fr]">
              <span className="ax-label text-muted-ink">
                Question list (accordion)
              </span>
              <Faq
                items={[
                  {
                    q: "What does AXENZO actually do?",
                    a: "AXENZO builds custom software, AI-powered solutions and business automations that simplify everyday operations. We help businesses reduce repetitive work, connect disconnected tools and build systems around their specific workflows.",
                  },
                  { q: "How do we get started with AXENZO?", a: "" },
                ]}
              />
            </div>
          </div>
        </section>
      </StylesheetShell>
    </>
  );
}
