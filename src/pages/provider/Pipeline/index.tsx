import ProviderPipelineView from "@/components/common/ProviderPipeline/ProviderPipelineView"
import useProviderPipelineData from "@/hooks/useProviderPipelineData"

import { type LeadType } from "@/components/common/LeadTypeTabs"
export default function ProviderPipeline({
  onLeadTypeChange,
}: {
  onLeadTypeChange: (value: LeadType) => void
}) {
  const data = useProviderPipelineData()
  return (
    <ProviderPipelineView data={data} onLeadTypeChange={onLeadTypeChange} />
  )
}
