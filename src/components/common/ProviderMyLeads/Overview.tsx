import { ProviderMyLeadsData6 } from "@/mock/ProviderMyLeads"
import Text from "@/components/ui/Text"

import type { Provider } from "@/types/ProviderMyLeads"
import Badge from "@/components/common/ProviderMyLeads/Badge"
export default function Overview({ provider }: { provider: Provider }) {
  const reasons = ProviderMyLeadsData6
  return (
    <div className="grid grid-cols-[1.1fr_.9fr] gap-6">
      <div>
        <Text as="h3" className="mb-4 font-bold">
          Provider capabilities
        </Text>
        <div className="grid grid-cols-2 gap-3">
          {[
            ["Vehicle types", provider.vehicles],
            ["Capacity", provider.capacity],
            ["Services", provider.service],
            ["Service area", provider.area],
          ].map(([label, value]) => (
            <div
              key={label}
              className="rounded-xl border border-border bg-shade-fafbff p-4"
            >
              <Text className="text-xs font-semibold uppercase text-shade-9ca3af">
                {label}
              </Text>
              <Text className="mt-1.5 text-sm font-semibold">{value}</Text>
            </div>
          ))}
        </div>
      </div>
      <div className="rounded-xl border border-shade-bfdbfe bg-shade-f5f8ff p-5">
        <div className="mb-4 flex items-center justify-between">
          <Text as="h3" className="font-bold">
            Why this score
          </Text>
          <Badge tone="blue">{provider.score} / 100</Badge>
        </div>
        <div className="space-y-3">
          {reasons.map((reason) => (
            <Text key={reason} className="flex gap-2 text-sm text-body">
              <span className="font-bold text-success">✓</span>
              {reason}
            </Text>
          ))}
        </div>
        <Text className="mt-4 border-t border-shade-dbeafe pt-3 text-xs text-muted">
          Based on verified company sources and fit against your sourcing
          criteria.
        </Text>
      </div>
    </div>
  )
}
