"use client"

import { Accordion } from "@base-ui/react/accordion"

/**
 * FAQ accordion. Answers open and close with a smooth height change (the one
 * agreed exception to "no CSS transitions"); the plus folds into a minus.
 */
export function Faq({ items, defaultOpen = 0 }: { items: { q: string; a: string }[]; defaultOpen?: number | null }) {
  return (
    <Accordion.Root
      data-slot="accordion"
      className="flex w-full flex-col"
      defaultValue={defaultOpen === null ? [] : [defaultOpen]}
    >
      {items.map((item, i) => (
        <Accordion.Item
          key={item.q}
          value={i}
          data-slot="accordion-item"
          className="border-b border-hairline first:border-t"
        >
          <Accordion.Header className="flex">
            <Accordion.Trigger
              data-slot="accordion-trigger"
              className="group/accordion-trigger relative flex flex-1 items-start justify-between gap-6 rounded-[2px] py-5 text-left text-[17px] leading-snug font-medium tracking-[-0.01em] text-ink outline-none hover:underline hover:decoration-hairline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink focus-visible:outline-solid"
            >
              {item.q}
              <span aria-hidden className="pointer-events-none relative mt-1 ml-auto size-4 shrink-0">
                <span className="absolute top-1/2 left-0 h-[1.5px] w-full -translate-y-1/2 bg-current" />
                <span className="absolute top-0 left-1/2 h-full w-[1.5px] -translate-x-1/2 bg-current transition-transform duration-[250ms] ease-[cubic-bezier(.2,.7,.2,1)] group-aria-expanded/accordion-trigger:scale-y-0 motion-reduce:transition-none" />
              </span>
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Panel
            data-slot="accordion-content"
            className="h-[var(--accordion-panel-height)] overflow-hidden text-[15px] leading-relaxed text-muted-ink transition-[height] duration-[280ms] ease-[cubic-bezier(.2,.7,.2,1)] data-ending-style:h-0 data-starting-style:h-0 motion-reduce:transition-none"
          >
            <div className="max-w-[60ch] pr-10 pb-6">{item.a}</div>
          </Accordion.Panel>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  )
}
