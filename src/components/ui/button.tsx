import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center gap-2 rounded-[2px] border border-transparent font-sans font-medium whitespace-nowrap outline-none select-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-ink active:translate-y-px disabled:pointer-events-none disabled:bg-hairline disabled:text-muted-ink disabled:border-transparent [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-lime text-lime-ink hover:bg-lime-hover active:bg-lime-hover active:border-ink/0",
        secondary: "border-hairline bg-surface text-ink hover:border-ink active:border-ink active:bg-ground",
        ghost: "text-ink hover:bg-surface active:bg-hairline",
        dark: "bg-dark text-dark-ink hover:bg-ink hover:underline hover:underline-offset-4 active:bg-ink",
        link: "h-auto px-0 text-ink underline decoration-hairline underline-offset-4 hover:decoration-ink",
      },
      size: {
        default: "h-11 px-5 text-[15px] has-data-[icon=inline-end]:pr-4 has-data-[icon=inline-start]:pl-4",
        sm: "h-9 px-3.5 text-[14px]",
        icon: "size-11",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
)

function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return <ButtonPrimitive data-slot="button" className={cn(buttonVariants({ variant, size, className }))} {...props} />
}

export { Button, buttonVariants }
