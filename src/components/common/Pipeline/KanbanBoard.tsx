import { PipelineData1 } from "@/mock/Pipeline"
import cn from "@/utils/cn"
import Text from "@/components/ui/Text"

import LeadTypeTabs, { type LeadType } from "@/components/common/LeadTypeTabs"

import type { Stage, Opp } from "@/types/Pipeline"
import { STAGES, SM } from "@/mock/Pipeline"
import OppCard from "@/components/common/Pipeline/OppCard"
export default function KanbanBoard({
  opps,
  onOpen,
  onLeadTypeChange,
}: {
  opps: Opp[]
  onOpen: (o: Opp) => void
  onLeadTypeChange: (value: LeadType) => void
}) {
  const byStage = (s: Stage) => opps.filter((o) => o.stage === s)
  const wonOpps = byStage("Won")
  const wonValue = wonOpps
    .filter((o) => o.value)
    .reduce(
      (a, o) => a + parseFloat((o.value || "€0").replace(/[€K,]/g, "")) * 1000,
      0,
    )

  const stats = [
    {
      label: "Active",
      value: opps.filter((o) => o.stage !== "Lost").length.toString(),
    },
    {
      label: "In Progress",
      value: opps
        .filter((o) => PipelineData1.includes(o.stage))
        .length.toString(),
    },
    { label: "Won", value: wonOpps.length.toString() },
    {
      label: "Won Value",
      value: wonValue > 0 ? `€${Math.round(wonValue / 1000)}K` : "—",
    },
  ]

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Stats bar — inline compact pairs */}
      <div
        className={cn(
          "shrink-0 flex items-center gap-5 px-4 py-2.5",
          "bg-white!",
          "preserve-10",
        )}
      >
        <LeadTypeTabs value="shipper" onChange={onLeadTypeChange} />
        {stats.map((s, i) => (
          <div key={s.label} className="flex items-center gap-1.5">
            {i > 0 && (
              <div className={cn("w-px h-4 mr-3.5", "bg-shade-ebebeb!")} />
            )}
            <span
              className={cn(
                "text-xs font-semibold",
                "text-shade-9ca3af!",
                "preserve-1",
              )}
            >
              {s.label}
            </span>
            <span
              className={cn(
                "text-xs font-bold",
                "text-heading!",
                "preserve-13",
              )}
            >
              {s.value}
            </span>
          </div>
        ))}
      </div>

      <div
        className={cn(
          "flex-1 overflow-x-auto overflow-y-hidden",
          "preserve-88",
        )}
      >
        <div
          className="flex gap-[14px] h-full"
          style={{ minWidth: STAGES.length * 248 }}
        >
          {STAGES.map((stage) => {
            const cards = byStage(stage)
            const m = SM[stage]
            return (
              <div key={stage} className={cn("flex flex-col", "preserve-89")}>
                {/* Column header — left-border accent style */}
                <div className="mb-2.5">
                  <div
                    className="flex items-center justify-between px-2.5 py-2 rounded-xl"
                    style={{
                      background: m.bg,
                      borderLeft: `3px solid ${m.accent}`,
                    }}
                  >
                    <span
                      className={cn("text-xs font-bold", "preserve-11")}
                      style={{ color: m.labelColor }}
                    >
                      {stage.toUpperCase()}
                    </span>
                    <div
                      className="w-5 h-5 flex items-center justify-center rounded-full"
                      style={{ background: m.pillBg }}
                    >
                      <span
                        className={cn("text-xs font-bold", "preserve-1")}
                        style={{ color: m.labelColor }}
                      >
                        {cards.length}
                      </span>
                    </div>
                  </div>
                </div>
                {/* Cards */}
                <div
                  className={cn(
                    "flex-1 overflow-y-auto flex flex-col gap-[8.75px] pb-4",
                    "preserve-90",
                  )}
                >
                  {cards.map((opp) => (
                    <OppCard
                      key={opp.id}
                      opp={opp}
                      onClick={() => onOpen(opp)}
                    />
                  ))}
                  {cards.length === 0 && (
                    <div
                      className={cn(
                        "rounded-[10.5px] flex items-center justify-center",
                        "preserve-91",
                      )}
                      style={{ border: `1.5px dashed ${m.border}` }}
                    >
                      <Text
                        className={cn(
                          "text-[10.5px]",
                          "text-shade-d1d5db!",
                          "preserve-1",
                        )}
                      >
                        No opportunities
                      </Text>
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
