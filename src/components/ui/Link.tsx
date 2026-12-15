import type { ComponentProps } from "react"
import { cva } from "class-variance-authority"
import cn from "@/utils/cn"
const variants = cva("")
export default function Link({ className, ...props }: ComponentProps<"a">) {
  return <a className={cn(variants(), className)} {...props} />
}
