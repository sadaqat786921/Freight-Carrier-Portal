import type { ComponentProps } from "react"
import { cva } from "class-variance-authority"
import cn from "@/utils/cn"
const variants = cva("")
export default function NativeSelect({
  className,
  ...props
}: ComponentProps<"select">) {
  return <select className={cn(variants(), className)} {...props} />
}
