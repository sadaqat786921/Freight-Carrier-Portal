import Button from "@/components/ui/Button"
import Text from "@/components/ui/Text"

import type { Stage, Provider } from "@/types/ProviderPipeline"
import { stageTheme } from "@/mock/ProviderPipeline"
export default function SummaryColumn({
  stage,
  providers,
  onOpen,
}: {
  stage: Stage
  providers: Provider[]
  onOpen: (provider: Provider) => void
}) {
  const theme = stageTheme[stage]
  return (
    <div
      className="overflow-hidden rounded-2xl border bg-white"
      style={{ borderColor: theme[2] }}
    >
      <div
        className="flex items-center gap-2 px-5 py-3"
        style={{ background: theme[1], borderBottom: `1px solid ${theme[2]}` }}
      >
        <Text as="h3" className="font-bold" style={{ color: theme[0] }}>
          {stage}
        </Text>
        <span
          className="rounded-full bg-white px-2 py-0.5 text-xs font-bold"
          style={{ color: theme[0] }}
        >
          {providers.length}
        </span>
        <Text className="ml-auto text-xs text-muted">
          {stage === "Onboarded" ? "Provider database" : "Retained with reason"}
        </Text>
      </div>
      {providers.map((provider) => (
        <Button
          key={provider.id}
          onClick={() => onOpen(provider)}
          className="grid w-full grid-cols-[1.4fr_1.2fr_1fr_1fr_100px] items-center gap-3 border-b border-neutral-bg px-5 py-3 text-left text-sm hover:bg-shade-fafbff"
        >
          <b>{provider.company}</b>
          <span className="text-muted">{provider.area}</span>
          <span className="text-muted">{provider.vehicles}</span>
          <span className="text-muted">{provider.capacity}</span>
          <span className="text-xs text-shade-9ca3af">
            {stage === "Onboarded"
              ? provider.last.replace("Onboarded ", "")
              : provider.notSuitableReason}
          </span>
        </Button>
      ))}
    </div>
  )
}
