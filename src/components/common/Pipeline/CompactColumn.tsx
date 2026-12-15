import cn from "@/utils/cn"
import Button from "@/components/ui/Button"
import Text from "@/components/ui/Text"

import type { Opp } from "@/types/Pipeline"
import { SM } from "@/mock/Pipeline"
export default function CompactColumn({
  stage,
  opps,
  onOpen,
  summary,
}: {
  stage: "Won" | "Lost"
  opps: Opp[]
  onOpen: (o: Opp) => void
  summary: string
}) {
  const m = SM[stage]
  return (
    <div className={cn("flex flex-col", "preserve-75")}>
      <div className="mb-3 px-1">
        <div className="flex items-center justify-between mb-1.5">
          <span
            className={cn("text-xs font-bold", "preserve-11")}
            style={{ color: m.labelColor }}
          >
            {stage.toUpperCase()}
          </span>
          <span className={cn("text-xs font-bold", "text-body!", "preserve-1")}>
            {opps.length}
          </span>
        </div>
        <Text className={cn("text-xs", "text-shade-9ca3af!", "preserve-1")}>
          {summary}
        </Text>
      </div>
      <div className="flex-1 overflow-y-auto flex flex-col gap-1.5 pb-4">
        {opps.map((opp) => (
          <Button
            key={opp.id}
            onClick={() => onOpen(opp)}
            className={cn(
              "rounded-xl px-3.5 py-3 text-left w-full",
              "bg-white!",
              "preserve-76",
            )}
            onMouseEnter={(e) =>
              ((e.currentTarget as HTMLElement).style.borderColor =
                "var(--color-border)")
            }
            onMouseLeave={(e) =>
              ((e.currentTarget as HTMLElement).style.borderColor =
                "var(--color-shade-f0f0f0)")
            }
          >
            <Text
              className={cn(
                "text-xs font-semibold truncate mb-0.5",
                "text-body!",
                "preserve-1",
              )}
            >
              {opp.company}
            </Text>
            {stage === "Won" && opp.value && (
              <Text
                className={cn(
                  "text-xs font-bold",
                  "text-shade-059669!",
                  "preserve-1",
                )}
              >
                {opp.value}
              </Text>
            )}
            {stage === "Lost" && opp.lostReason && (
              <Text
                className={cn(
                  "text-xs truncate",
                  "text-shade-9ca3af!",
                  "preserve-1",
                )}
              >
                {opp.lostReason}
              </Text>
            )}
          </Button>
        ))}
        {opps.length === 0 && (
          <div
            className={cn(
              "rounded-xl flex items-center justify-center",
              "preserve-77",
            )}
            style={{ border: `1.5px dashed ${m.border}` }}
          >
            <Text className={cn("text-xs", "text-shade-d1d5db!", "preserve-1")}>
              —
            </Text>
          </div>
        )}
      </div>
    </div>
  )
}
