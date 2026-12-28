"use client";

import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";

export type DocGroup = {
  title: string;
  items: { id: string; label: string }[];
};

/**
 * Reference layout for /stylesheet: a grouped menu on the left, the guide in
 * the middle and "On this page" on the right, both following the reader.
 */
export function StylesheetShell({
  groups,
  children,
}: {
  groups: DocGroup[];
  children: React.ReactNode;
}) {
  const items = groups.flatMap((g) => g.items);
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const els = items
      .map((i) => document.getElementById(i.id))
      .filter((e): e is HTMLElement => !!e);
    const io = new IntersectionObserver(
      (entries) => {
        const seen = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (seen[0]) setActive(seen[0].target.id);
      },
      { rootMargin: "-20% 0px -70% 0px" },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
    // The list of sections is fixed for the page.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const link = (id: string, label: string, small = false) => (
    <a
      key={id}
      href={`#${id}`}
      aria-current={active === id ? "location" : undefined}
      className={cn(
        "block rounded-[2px] transition-colors",
        small ? "border-l py-1.5 pl-3 text-[13px]" : "px-3 py-2 text-[15px]",
        active === id
          ? small
            ? "border-ink text-ink"
            : "bg-surface text-ink shadow-[inset_0_0_0_1px_var(--ax-hairline)]"
          : small
            ? "border-hairline text-muted-ink hover:text-ink"
            : "text-muted-ink hover:text-ink",
      )}
    >
      {label}
    </a>
  );

  return (
    <div className="ax-container grid gap-10 pb-[var(--ax-section)] lg:grid-cols-[200px_minmax(0,1fr)] xl:grid-cols-[200px_minmax(0,1fr)_180px] xl:gap-12">
      <nav aria-label="Stylesheet sections" className="hidden lg:block">
        <div className="sticky top-24 flex max-h-[calc(100vh-7rem)] flex-col gap-8 overflow-y-auto pt-10 pb-6">
          {groups.map((g) => (
            <div key={g.title}>
              <p className="ax-label mb-2 px-3 text-muted-ink">{g.title}</p>
              <div className="flex flex-col gap-0.5">
                {g.items.map((i) => link(i.id, i.label))}
              </div>
            </div>
          ))}
        </div>
      </nav>
      <div className="min-w-0">
        <nav
          aria-label="Stylesheet sections"
          className="-mx-1 flex gap-2 overflow-x-auto pt-6 pb-2 lg:hidden"
        >
          {items.map((i) => (
            <a
              key={i.id}
              href={`#${i.id}`}
              className="ax-label shrink-0 rounded-[2px] border border-hairline bg-surface px-3 py-2 text-ink"
            >
              {i.label}
            </a>
          ))}
        </nav>
        {children}
      </div>
      <aside className="hidden xl:block">
        <div className="sticky top-24 pt-10">
          <p className="ax-label mb-3 text-muted-ink">On this page</p>
          <div className="flex flex-col">
            {items.map((i) => link(i.id, i.label, true))}
          </div>
        </div>
      </aside>
    </div>
  );
}
