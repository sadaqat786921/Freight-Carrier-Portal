import type { ComponentProps } from "react"
import { cva } from "class-variance-authority"
import cn from "@/utils/cn"
const variants = cva("")
export default function TextareaControl({
  className,
  ...props
}: ComponentProps<"textarea">) {
  return <textarea className={cn(variants(), className)} {...props} />
}
