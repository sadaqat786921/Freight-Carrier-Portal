import Button from "@/components/ui/Button"
import Text from "@/components/ui/Text"

import { facts } from "@/mock/ProviderMyLeads"
import Badge from "@/components/common/ProviderMyLeads/Badge"
export default function Evidence({ onCorrect }: { onCorrect: () => void }) {
  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <div>
          <Text as="h3" className="font-bold">
            Company intelligence
          </Text>
          <Text className="mt-1 text-sm text-shade-9ca3af">
            Every fact shows how strongly it is supported.
          </Text>
        </div>
        <Button
          onClick={onCorrect}
          className="rounded-lg border border-border px-3 py-2 text-sm font-semibold text-body"
        >
          Correct Data
        </Button>
      </div>
      <div className="divide-y divide-neutral-bg">
        {facts.map(([label, value, status]) => (
          <div
            key={label}
            className="grid grid-cols-[180px_1fr_90px] gap-4 py-4"
          >
            <Text className="text-sm font-semibold">{label}</Text>
            <Text className="text-sm leading-6 text-muted">{value}</Text>
            <Badge tone={status === "Verified" ? "green" : "amber"}>
              {status}
            </Badge>
          </div>
        ))}
      </div>
    </div>
  )
}
