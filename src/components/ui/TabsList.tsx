import { Tabs } from "radix-ui"
import { cva } from "class-variance-authority"
import type { ComponentProps } from "react"
import cn from "@/utils/cn"
const variants = cva(
  "inline-flex w-fit items-center rounded-xl p-1 bg-tabs border border-tabs-border",
)
export default function TabsList({
  className,
  ...props
}: ComponentProps<typeof Tabs.List>) {
  return <Tabs.List className={cn(variants(), className)} {...props} />
}
