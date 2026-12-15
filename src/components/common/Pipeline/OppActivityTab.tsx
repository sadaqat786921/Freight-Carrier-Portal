import cn from "@/utils/cn"
import {
  Mail as LucideMail,
  Check as LucideCheck,
  Plus as LucidePlus,
  X as LucideX,
  Search as LucideSearch,
} from "lucide-react"
import Text from "@/components/ui/Text"

import type { ActItem } from "@/types/Pipeline"
import TabCard from "@/components/common/Pipeline/TabCard"
import TabSectionLabel from "@/components/common/Pipeline/TabSectionLabel"
export default function OppActivityTab({ activity }: { activity: ActItem[] }) {
  const cfg = (t: ActItem["type"]) =>
    ({
      info: {
        color: "var(--color-brand)",
        bg: "var(--color-shade-eef2ff)",
        label: "Info",
      },
      email: {
        color: "var(--color-purple)",
        bg: "var(--color-shade-f5f3ff)",
        label: "Email",
      },
      reply: {
        color: "var(--color-shade-059669)",
        bg: "var(--color-shade-f0fdf4)",
        label: "Reply",
      },
      stage: {
        color: "var(--color-shade-0891b2)",
        bg: "var(--color-shade-ecfeff)",
        label: "Stage",
      },
      won: {
        color: "var(--color-shade-059669)",
        bg: "var(--color-shade-f0fdf4)",
        label: "Won",
      },
      lost: {
        color: "var(--color-danger)",
        bg: "var(--color-shade-fef2f2)",
        label: "Lost",
      },
      quote: {
        color: "var(--color-shade-d97706)",
        bg: "var(--color-shade-fffbeb)",
        label: "Quote",
      },
    })[t]

  const icon = (t: ActItem["type"], color: string) => {
    if (t === "email")
      return <LucideMail width="15" height="15" strokeWidth={1.7} />
    if (t === "reply")
      return <LucideCheck width="15" height="15" strokeWidth={1.7} />
    if (t === "stage")
      return <LucideCheck width="15" height="15" strokeWidth={1.7} />
    if (t === "won")
      return <LucidePlus width="15" height="15" strokeWidth={1.7} />
    if (t === "lost")
      return <LucideX width="15" height="15" strokeWidth={1.7} />
    if (t === "quote")
      return <LucidePlus width="15" height="15" strokeWidth={1.7} />
    return <LucidePlus width="15" height="15" strokeWidth={1.7} />
  }

  const reversed = [...activity].reverse()

  return (
    <TabCard>
      <div className="p-6">
        <TabSectionLabel>ACTIVITY TIMELINE</TabSectionLabel>
        <div className="flex flex-col">
          {reversed.map((e, i) => {
            const { color, bg, label } = cfg(e.type)
            return (
              <div key={i} className="flex gap-5 pb-6">
                {/* Icon + line */}
                <div className="flex flex-col items-center shrink-0">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{ background: bg, border: `1.5px solid ${color}22` }}
                  >
                    {icon(e.type, color)}
                  </div>
                  {i < reversed.length - 1 && (
                    <div
                      className={cn(
                        "w-px flex-1 mt-2",
                        "bg-shade-ebebeb!",
                        "preserve-93",
                      )}
                    />
                  )}
                </div>
                {/* Content */}
                <div className="flex-1 min-w-0 pt-1.5">
                  <div className="flex items-start justify-between gap-3 mb-1">
                    <Text
                      className={cn(
                        "text-sm font-semibold leading-snug",
                        "text-heading!",
                        "preserve-1",
                      )}
                    >
                      {e.action}
                    </Text>
                    <span
                      className={cn(
                        "text-xs font-semibold px-2 py-0.5 rounded-full shrink-0 mt-0.5",
                        "preserve-1",
                      )}
                      style={{ background: bg, color }}
                    >
                      {label}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <LucideSearch
                      width="11"
                      height="11"
                      color="var(--color-shade-d1d5db)"
                      strokeWidth={1.7}
                    />
                    <Text
                      className={cn(
                        "text-xs",
                        "text-shade-9ca3af!",
                        "preserve-1",
                      )}
                    >
                      {e.date} · {e.time}
                    </Text>
                    {e.by && e.by !== "System" && (
                      <>
                        <span className={cn("text-border!")}>·</span>
                        <div className="flex items-center gap-1.5">
                          <div
                            className={cn(
                              "w-4 h-4 rounded-full flex items-center justify-center text-xs font-bold",
                              "bg-sidebar!",
                              "text-white!",
                              "preserve-94",
                            )}
                          >
                            {e.by
                              .split(" ")
                              .map((n) => n[0])
                              .join("")
                              .slice(0, 2)}
                          </div>
                          <Text
                            className={cn(
                              "text-xs font-medium",
                              "text-muted!",
                              "preserve-1",
                            )}
                          >
                            {e.by}
                          </Text>
                        </div>
                      </>
                    )}
                    {e.by === "System" && (
                      <>
                        <span className={cn("text-border!")}>·</span>
                        <Text className={cn("text-xs", "text-shade-9ca3af!")}>
                          System
                        </Text>
                      </>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </TabCard>
  )
}
