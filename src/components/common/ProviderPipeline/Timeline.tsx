import Text from "@/components/ui/Text"

import type { Activity } from "@/types/ProviderPipeline"
export default function Timeline({ activity }: { activity: Activity[] }) {
  return (
    <div className="space-y-0">
      {activity.map((item, index) => (
        <div key={`${item.title}-${index}`} className="flex gap-4">
          <div className="flex flex-col items-center">
            <span
              className="mt-1 h-3 w-3 rounded-full"
              style={{
                background:
                  item.tone === "green"
                    ? "var(--color-shade-059669)"
                    : item.tone === "amber"
                      ? "var(--color-shade-d97706)"
                      : item.tone === "gray"
                        ? "var(--color-shade-9ca3af)"
                        : "var(--color-brand)",
              }}
            />
            {index < activity.length - 1 && (
              <span className="h-14 w-px bg-border" />
            )}
          </div>
          <div>
            <Text className="text-sm font-semibold">{item.title}</Text>
            <Text className="mt-1 text-xs text-shade-9ca3af">
              {item.detail}
            </Text>
          </div>
        </div>
      ))}
    </div>
  )
}
