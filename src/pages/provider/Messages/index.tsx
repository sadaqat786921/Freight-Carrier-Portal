import ProviderMessagesView from "@/components/common/ProviderMessages/ProviderMessagesView"
import useProviderMessagesData from "@/hooks/useProviderMessagesData"

import { type LeadType } from "@/components/common/LeadTypeTabs"
export default function ProviderMessages({
  onLeadTypeChange,
}: {
  onLeadTypeChange: (value: LeadType) => void
}) {
  const data = useProviderMessagesData()
  return (
    <ProviderMessagesView data={data} onLeadTypeChange={onLeadTypeChange} />
  )
}
