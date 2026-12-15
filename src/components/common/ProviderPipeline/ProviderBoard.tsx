import { useNavigate } from "react-router"
import { notify } from "@/components/ui/Toaster"
import Button from "@/components/ui/Button"

import LeadTypeTabs, { type LeadType } from "@/components/common/LeadTypeTabs"
import type { Provider } from "@/types/ProviderPipeline"
import { activeStages } from "@/mock/ProviderPipeline"
import StageColumn from "@/components/common/ProviderPipeline/StageColumn"
import OnboardedSummary from "@/components/common/ProviderPipeline/OnboardedSummary"
import SummaryColumn from "@/components/common/ProviderPipeline/SummaryColumn"
export default function ProviderBoard({
  providers,
  onOpen,
  onOpenOnboarded,
  onLeadTypeChange,
}: {
  providers: Provider[]
  onOpen: (provider: Provider) => void
  onOpenOnboarded: () => void
  onLeadTypeChange: (value: LeadType) => void
}) {
  const navigate = useNavigate()
  const onboarded = providers.filter(
    (provider) => provider.stage === "Onboarded",
  )
  const notSuitable = providers.filter(
    (provider) => provider.stage === "Not Suitable",
  )
  return (
    <div className="h-full overflow-auto p-6">
      <div className="mb-5 flex items-center justify-between">
        <LeadTypeTabs value="provider" onChange={onLeadTypeChange} />
        <div className="flex gap-2">
          <Button onClick={() => notify("Showing all providers. Use the stage columns to narrow down.")} className="rounded-lg border border-border bg-white px-3 py-2 text-sm font-semibold text-muted">
            Filter
          </Button>
          <Button
            onClick={() => navigate("/provider/find-leads")}
            className="rounded-lg bg-brand px-4 py-2 text-sm font-bold text-white"
          >
            + Add Provider
          </Button>
        </div>
      </div>
      <div className="grid min-w-[980px] grid-cols-4 gap-4">
        {activeStages.map((stage) => (
          <StageColumn
            key={stage}
            stage={stage}
            providers={providers.filter((provider) => provider.stage === stage)}
            onOpen={onOpen}
          />
        ))}
      </div>
      <div className="mt-5 flex min-w-[980px] items-start gap-5">
        <OnboardedSummary count={onboarded.length} onClick={onOpenOnboarded} />
        <div className="min-w-0 flex-1">
          <SummaryColumn
            stage="Not Suitable"
            providers={notSuitable}
            onOpen={onOpen}
          />
        </div>
      </div>
    </div>
  )
}
