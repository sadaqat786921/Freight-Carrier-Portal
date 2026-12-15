import type { Trend } from "@/types/Reports"
import cn from "@/utils/cn"
import { ArrowLeft as LucideArrowLeft } from "lucide-react"
import Text from "@/components/ui/Text"

export default function ChartCard({
  title,
  trend,
  children,
}: {
  title: string
  trend?: Trend | null
  children: React.ReactNode
}) {
  return (
    <div className={cn("rounded-2xl p-6", "bg-white!", "preserve-117")}>
      <div className="flex items-start justify-between mb-5">
        <Text
          className={cn("text-sm font-bold", "text-heading!", "preserve-1")}
        >
          {title}
        </Text>
        {trend && (
          <div
            className={cn(
              "flex items-center gap-1 px-2 py-0.5 rounded-full",
              trend.up ? "bg-shade-f0fdf4!" : "bg-shade-fef2f2!",
            )}
          >
            <LucideArrowLeft
              width="10"
              height="10"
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
      {children}
    </div>
  )
}
