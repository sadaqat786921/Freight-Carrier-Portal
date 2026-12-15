import type { ComponentProps } from "react"
import { Slot } from "radix-ui"
import { cva, type VariantProps } from "class-variance-authority"
import cn from "@/utils/cn"
const buttonVariants = cva("", {
  variants: {
    variant: {
      plain: "",
      primary: "bg-brand text-white hover:bg-brand-hover",
      secondary: "bg-white text-body border border-border",
    },
  },
  defaultVariants: { variant: "plain" },
})
type Props = ComponentProps<"button"> & VariantProps<typeof buttonVariants> & {
  asChild?: boolean
}
export default function Button({
  asChild = false,
  variant,
  className,
  type = "button",
  ...props
}: Props) {
  const Component = asChild ? Slot.Root : "button"
  return (
    <Component
      type={type}
      className={cn(buttonVariants({ variant }), className)}
      {...props}
    />
  )
}
