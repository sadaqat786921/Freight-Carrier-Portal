import type { ComponentProps } from "react"
import { Slot } from "radix-ui"
import { cva } from "class-variance-authority"
import cn from "@/utils/cn"

const cardVariants = cva("rounded-card bg-white preserve-2")
type Props = ComponentProps<"div"> & { asChild?: boolean }

export default function Card({ asChild = false, className, ...props }: Props) {
  const Component = asChild ? Slot.Root : "div"
  return <Component className={cn(cardVariants(), className)} {...props} />
}
