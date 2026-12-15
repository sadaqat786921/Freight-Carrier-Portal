import { Tabs } from "radix-ui"
import { cva } from "class-variance-authority"
import type { ComponentProps } from "react"
import cn from "@/utils/cn"
const variants = cva(
  "rounded-lg px-4 py-2 text-sm font-semibold transition-all bg-transparent text-tab-muted data-[state=active]:bg-brand data-[state=active]:text-white data-[state=active]:shadow-tab",
)
export default function TabsTrigger({
  className,
  ...props
}: ComponentProps<typeof Tabs.Trigger>) {
  return <Tabs.Trigger className={cn(variants(), className)} {...props} />
}
