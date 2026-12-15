import type { ComponentProps } from "react"
import { cva } from "class-variance-authority"
import cn from "@/utils/cn"
const variants = cva("")
export default function Table({
  className,
  ...props
}: ComponentProps<"table">) {
  return <table className={cn(variants(), className)} {...props} />
}
