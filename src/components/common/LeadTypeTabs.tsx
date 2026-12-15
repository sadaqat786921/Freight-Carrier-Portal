import cn from "@/utils/cn"

import Tabs from "@/components/ui/Tabs"
import TabsList from "@/components/ui/TabsList"
import TabsTrigger from "@/components/ui/TabsTrigger"
import type { LeadType } from "@/types/leads"
export type { LeadType } from "@/types/leads"
export default function LeadTypeTabs({
  value,
  onChange,
  className = "",
  labels = ["Shipper Leads", "Transport Provider Leads"],
  ariaLabel = "Lead type",
}: {
  value: LeadType
  onChange: (value: LeadType) => void
  className?: string
  labels?: readonly [string, string]
  ariaLabel?: string
}) {
  return (
    <Tabs
      className={cn("inline-flex w-fit", className)}
      value={value}
      onValueChange={(next) => onChange(next as LeadType)}
    >
      <TabsList aria-label={ariaLabel}>
        <TabsTrigger value="shipper">{labels[0]}</TabsTrigger>
        <TabsTrigger value="provider">{labels[1]}</TabsTrigger>
      </TabsList>
    </Tabs>
  )
}
