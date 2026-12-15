import type { Trend } from "@/types/Reports"
import cn from "@/utils/cn"
import { ArrowLeft as LucideArrowLeft } from "lucide-react"
import Text from "@/components/ui/Text"

export default function MetricCard({
  label,
  value,
  trend,
}: {
  label: string
  value: string
  trend: Trend | null
}) {
  return (
    <div className={cn("rounded-2xl p-5", "bg-white!", "preserve-117")}>
      <Text className={cn("text-sm mb-3", "text-muted!", "preserve-1")}>
        {label}
      </Text>
      <div className="flex items-end justify-between">
        <Text
          className={cn(
            "text-4xl font-bold tabular",
            "text-heading!",
            "preserve-123",
          )}
        >
          {value}
        </Text>
        {trend && (
          <div
            className={cn(
              "flex items-center gap-1 px-2 py-0.5 rounded-full mb-0.5",
              trend.up ? "bg-shade-f0fdf4!" : "bg-shade-fef2f2!",
            )}
          >
            <LucideArrowLeft
              width="9"
              height="9"
              color="var(--color-shade-059669)"
              strokeWidth={1.7}
            />
            <span
              className={cn(
                "text-xs font-semibold",
                trend.up ? "text-shade-059669!" : "text-danger!",
                "preserve-1",
              )}
            >
              {trend.label}
            </span>
          </div>
        )}
      </div>
    </div>
  )
}
