import ProviderMyLeadsView from "@/components/common/ProviderMyLeads/ProviderMyLeadsView"
import useProviderMyLeadsData from "@/hooks/useProviderMyLeadsData"

import { type LeadType } from "@/components/common/LeadTypeTabs"
export default function ProviderMyLeads({
  onLeadTypeChange,
}: {
  onLeadTypeChange: (value: LeadType) => void
}) {
  const data = useProviderMyLeadsData()
  return <ProviderMyLeadsView data={data} onLeadTypeChange={onLeadTypeChange} />
}
