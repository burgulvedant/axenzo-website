import Image from "next/image";
import Link from "next/link";
import {
  ArrowRightIcon as ArrowRight,
  ArrowUpRightIcon as ArrowUpRight,
} from "@phosphor-icons/react/dist/ssr";

import { buttonVariants } from "@/components/ui/button";
import { contact } from "@/content/site";
import { cn } from "@/lib/utils";
import pastelClouds from "@/assets/photos/pastel-clouds.jpg";

const headline =
  "Have a workflow in mind? Let’s talk about what we can build together.";

const rows = [
  { label: "Call", value: contact.phone, href: contact.phoneHref },
  { label: "Email", value: contact.email, href: `mailto:${contact.email}` },
];

const focusRing =
  "outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-ink";

/**
 * The "Talk to us" card beside the FAQ (version A, "sky window"):
 * a clouds photo under the grid on top, contact rows under an ink rule.
 */
export function TalkCard({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "flex max-w-[440px] flex-col overflow-hidden rounded-[2px] border border-hairline bg-surface shadow-lift",
        className,
      )}
    >
      <div className="relative h-[140px] overflow-hidden">
        <Image
          src={pastelClouds}
          alt=""
          fill
          sizes="440px"
          className="object-cover [filter:saturate(.7)]"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(to_right,rgb(255_255_255/.35)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/.35)_1px,transparent_1px)] bg-[size:28px_28px]"
        />
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-b from-transparent to-surface"
        />
        <span className="absolute left-6 top-5 inline-flex items-center gap-2 bg-surface px-2.5 py-1.5 text-[13px] font-medium md:left-8">
          <span aria-hidden className="size-2 bg-lime" />
          Talk to us
        </span>
      </div>
      <div className="flex flex-col gap-7 px-6 pb-6 md:px-8 md:pb-8">
        <p className="ax-h3 max-w-[20ch]">{headline}</p>
        <dl className="grid border-t border-ink">
          {rows.map((r) => (
            <div
              key={r.label}
              className="grid grid-cols-[56px_1fr] sm:grid-cols-[64px_1fr] items-baseline gap-4 border-b border-hairline py-4"
            >
              <dt className="ax-label text-muted-ink">{r.label}</dt>
              <dd className="min-w-0">
                <a
                  href={r.href}
                  className={cn(
                    "group inline-flex items-center gap-2 text-[15px] font-medium sm:text-[17px] [overflow-wrap:anywhere]",
                    focusRing,
                  )}
                >
                  <span className="underline decoration-hairline underline-offset-4 group-hover:decoration-ink">
                    {r.value}
                  </span>
                  <ArrowUpRight
                    aria-hidden
                    className="size-4 shrink-0 text-muted-ink transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
              </dd>
            </div>
          ))}
        </dl>
        <Link className={cn(buttonVariants(), "self-start")} href="/contact">
          Discuss a project
          <ArrowRight data-icon="inline-end" />
        </Link>
      </div>
    </div>
  );
}
