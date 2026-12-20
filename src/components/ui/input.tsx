import { Input as InputPrimitive } from "@base-ui/react/input"

import { cn } from "@/lib/utils"

const fieldBase =
  "w-full min-w-0 rounded-[2px] border border-hairline bg-surface px-3.5 text-[15px] text-ink outline-none placeholder:text-muted-ink hover:border-muted-ink focus-visible:border-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink focus-visible:outline-solid disabled:cursor-not-allowed disabled:bg-ground disabled:text-muted-ink aria-invalid:border-dashed aria-invalid:border-ink"

function Input({ className, ...props }: InputPrimitive.Props) {
  return <InputPrimitive data-slot="input" className={cn(fieldBase, "h-11", className)} {...props} />
}

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(fieldBase, "flex field-sizing-content min-h-32 py-3 leading-relaxed", className)}
      {...props}
    />
  )
}

function Label({ className, ...props }: React.ComponentProps<"label">) {
  return (
    <label
      data-slot="label"
      className={cn("flex items-center gap-2 text-[13px] leading-none font-medium text-ink select-none", className)}
      {...props}
    />
  )
}

export { Input, Label, Textarea }
