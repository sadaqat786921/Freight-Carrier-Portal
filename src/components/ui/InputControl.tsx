import type { ComponentProps } from "react"
import { cva } from "class-variance-authority"
import cn from "@/utils/cn"
const variants = cva("")
export default function InputControl({
  className,
  ...props
}: ComponentProps<"input">) {
  return <input className={cn(variants(), className)} {...props} />
}
