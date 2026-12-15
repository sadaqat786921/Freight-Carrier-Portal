import Button from "@/components/ui/Button"
import Text from "@/components/ui/Text"

import type { Provider } from "@/types/ProviderPipeline"
export default function ProviderCard({
  provider,
  onClick,
}: {
  provider: Provider
  onClick: () => void
}) {
  return (
    <Button
      onClick={onClick}
      className="w-full rounded-xl border border-white bg-white p-4 text-left shadow-sm transition-transform hover:-translate-y-0.5"
    >
      <div className="flex items-start gap-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-light text-xs font-bold text-brand">
          {provider.company.slice(0, 2).toUpperCase()}
        </div>
        <div className="min-w-0 flex-1">
          <Text className="truncate text-sm font-bold">{provider.company}</Text>
          <Text className="mt-0.5 text-xs text-shade-9ca3af">
            {provider.location}
          </Text>
        </div>
        <span className="rounded-full bg-shade-eff6ff px-2 py-1 text-xs font-bold text-brand">
          {provider.score}
        </span>
      </div>
      <Text className="mt-3 text-xs text-muted">
        Service area · <b className="text-body">{provider.area}</b>
      </Text>
      <div className="mt-3 border-t border-neutral-bg pt-3">
        <Text className="text-xs font-semibold">{provider.contact}</Text>
        <Text className="text-[11px] text-shade-9ca3af">{provider.role}</Text>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2 text-[11px]">
        <div>
          <Text className="text-shade-9ca3af">LAST ACTIVITY</Text>
          <Text className="mt-0.5 text-body">{provider.last}</Text>
        </div>
        <div>
          <Text className="text-shade-9ca3af">NEXT ACTION</Text>
          <Text className="mt-0.5 font-medium text-brand">{provider.next}</Text>
        </div>
      </div>
      <div className="mt-3 flex items-center border-t border-neutral-bg pt-3 text-[11px] text-shade-9ca3af">
        <span className="mr-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-brand text-[9px] font-bold text-white">
          {provider.initials}
        </span>
        {provider.owner}
        <span className="ml-auto">{provider.added}</span>
      </div>
    </Button>
  )
}
