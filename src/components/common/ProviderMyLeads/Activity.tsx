import { ProviderMyLeadsData1 } from "@/mock/ProviderMyLeads"
import cn from "@/utils/cn"
import Text from "@/components/ui/Text"

export default function Activity() {
  const events = ProviderMyLeadsData1
  return (
    <div className="grid grid-cols-4 gap-y-6">
      {events.map((event, index) => (
        <div key={event} className="relative flex gap-3">
          <div
            className={cn(
              "flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold",
              index < 4 ? "bg-brand!" : "bg-border!",
              index < 4 ? "text-white!" : "text-shade-9ca3af!",
            )}
          >
            {index < 4 ? "✓" : index + 1}
          </div>
          <div>
            <Text className="text-sm font-semibold">{event}</Text>
            <Text className="mt-1 text-xs text-shade-9ca3af">
              {index < 4 ? `Sep ${7 + index}, 2026` : "Pending"}
            </Text>
          </div>
        </div>
      ))}
    </div>
  )
}
