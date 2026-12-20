"use client"

import { ArrowRightIcon, ListIcon, XIcon } from "@phosphor-icons/react"
import Link from "next/link"
import { usePathname } from "next/navigation"

import { Logo } from "@/components/brand"
import { Button, buttonVariants } from "@/components/ui/button"
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { nav } from "@/content/site"
import { cn, pad2 } from "@/lib/utils"

export function SiteNav() {
  const pathname = usePathname()
  return (
    <header className="sticky top-0 z-40 border-b border-hairline bg-ground">
      <div className="ax-container flex h-16 items-center gap-8">
        <Logo />
        <nav aria-label="Main" className="ml-auto hidden items-center gap-7 lg:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href ? "page" : undefined}
              className={cn(
                "text-[15px] text-ink decoration-1 underline-offset-[6px] outline-none hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink focus-visible:outline-solid",
                pathname === item.href && "underline",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <Link href="/contact" className={cn(buttonVariants({ size: "sm" }), "hidden lg:inline-flex")}>
          Discuss a project
        </Link>
        <Sheet>
          <SheetTrigger
            render={<Button variant="ghost" size="icon" className="ml-auto lg:hidden" aria-label="Open menu" />}
          >
            <ListIcon className="size-5" />
          </SheetTrigger>
          <SheetContent side="top" showCloseButton={false} className="gap-0 border-hairline bg-ground p-0 text-ink">
            <div className="ax-container flex h-16 items-center border-b border-hairline">
              <SheetTitle className="sr-only">Menu</SheetTitle>
              <Logo />
              <SheetClose render={<Button variant="ghost" size="icon" className="ml-auto" aria-label="Close menu" />}>
                <XIcon className="size-5" />
              </SheetClose>
            </div>
            <nav aria-label="Main" className="ax-container flex flex-col py-4">
              {nav.map((item, i) => (
                <SheetClose
                  key={item.href}
                  render={
                    <Link
                      href={item.href}
                      aria-current={pathname === item.href ? "page" : undefined}
                      className="flex items-baseline gap-4 border-b border-hairline py-4 text-[22px] font-medium text-ink outline-none focus-visible:outline-2 focus-visible:outline-ink focus-visible:outline-solid"
                    />
                  }
                >
                  <span className="ax-label text-muted-ink">{pad2(i + 1)}</span>
                  {item.label}
                </SheetClose>
              ))}
              <SheetClose render={<Link href="/contact" className={cn(buttonVariants(), "mt-6 self-start")} />}>
                Discuss a project <ArrowRightIcon data-icon="inline-end" />
              </SheetClose>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}
