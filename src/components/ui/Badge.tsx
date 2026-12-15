import { cva, type VariantProps } from "class-variance-authority"
import type { ComponentProps } from "react"
import cn from "@/utils/cn"
const variants = cva(
  "inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold font-display",
  {
    variants: {
      variant: {
        brand: "bg-brand-light text-brand",
        success: "bg-success-bg text-success",
        warning: "bg-warning-bg text-warning",
        danger: "bg-danger-bg text-danger",
        neutral: "bg-neutral-bg text-muted",
        purple: "bg-purple-bg text-purple",
      },
    },
    defaultVariants: { variant: "brand" },
  },
)
type Props = ComponentProps<"span"> & VariantProps<typeof variants> & {
  dot?: boolean
}
export default function Badge({
  variant = "brand",
  className,
  children,
  dot = false,
  ...props
}: Props) {
  return (
    <span className={cn(variants({ variant }), className)} {...props}>
      {dot && <span className="w-1.5 h-1.5 rounded-full bg-current" />}
      {children}
    </span>
  )
}
