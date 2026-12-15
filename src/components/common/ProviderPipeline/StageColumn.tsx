import Text from "@/components/ui/Text"

import type { Stage, Provider } from "@/types/ProviderPipeline"
import { stageTheme } from "@/mock/ProviderPipeline"
import ProviderCard from "@/components/common/ProviderPipeline/ProviderCard"
export default function StageColumn({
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
      className="overflow-hidden rounded-2xl border"
      style={{ borderColor: theme[2], background: theme[1] }}
    >
      <div
        className="flex items-center gap-2 border-b px-4 py-3"
        style={{ borderColor: theme[2] }}
      >
        <span
          className="h-2 w-2 rounded-full"
          style={{ background: theme[0] }}
        />
        <Text as="h3" className="font-bold" style={{ color: theme[0] }}>
          {stage}
        </Text>
        <span
          className="ml-auto rounded-full bg-white px-2 py-0.5 text-xs font-bold"
          style={{ color: theme[0] }}
        >
          {providers.length}
        </span>
      </div>
      <div className="space-y-3 p-3">
        {providers.length === 0 && (
          <Text className="py-10 text-center text-xs text-shade-9ca3af">
            No providers
          </Text>
        )}
        {providers.map((provider) => (
          <ProviderCard
            key={provider.id}
            provider={provider}
            onClick={() => onOpen(provider)}
          />
        ))}
      </div>
    </div>
  )
}
