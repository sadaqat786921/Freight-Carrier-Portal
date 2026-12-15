import cn from "@/utils/cn"
import { Plus as LucidePlus, Search as LucideSearch } from "lucide-react"
import Text from "@/components/ui/Text"

import type { Opp } from "@/types/Pipeline"
import { SM } from "@/mock/Pipeline"
export default function OppCard({
  opp,
  onClick,
}: {
  opp: Opp
  onClick: () => void
}) {
  const m = SM[opp.stage]
  const sc =
    opp.score >= 80
      ? "var(--color-brand)"
      : opp.score >= 60
        ? "var(--color-warning)"
        : "var(--color-danger)"
  const scBg =
    opp.score >= 80
      ? "var(--color-shade-eef2ff)"
      : opp.score >= 60
        ? "var(--color-warning-bg)"
        : "var(--color-danger-bg)"

  const outEmails = opp.emails.filter((e) => e.dir === "out").length
  const hasReply = opp.emails.some((e) => e.dir === "in")
  const isContacted = opp.stage === "Contacted"
  const contactInitials = opp.contact.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase()

  const isLost = opp.stage === "Lost"

  return (
    <div
      onClick={onClick}
      className={cn(
        "rounded-xl cursor-pointer overflow-hidden",
        "bg-white!",
        "preserve-95",
      )}
      style={{
        border: `1px solid ${m.border}`,
        borderLeft: `3px solid ${m.accent}`,
        opacity: isLost ? 0.65 : 1,
      }}
      onMouseEnter={(e) => {
        ;(e.currentTarget as HTMLElement).style.boxShadow =
          "0 3px 10px rgba(0,0,0,0.08)"
      }}
      onMouseLeave={(e) => {
        ;(e.currentTarget as HTMLElement).style.boxShadow =
          "0 1px 2px rgba(0,0,0,0.05)"
      }}
    >
      {/* Top content */}
      <div className="px-3 pt-3 pb-2.5">
        <div className="flex items-start gap-1.5 mb-1">
          <Text
            className={cn(
              "text-xs font-bold flex-1 min-w-0 leading-snug",
              "text-heading!",
              "preserve-1",
            )}
          >
            {opp.company}
          </Text>
          <span
            className={cn(
              "text-xs font-bold px-1.5 py-0.5 rounded-full shrink-0",
              "preserve-1",
            )}
            style={{ background: scBg, color: sc }}
          >
            {opp.score}
          </span>
        </div>
        <Text
          className={cn("text-xs mb-1.5", "text-shade-9ca3af!", "preserve-1")}
        >
          {opp.industry} · {opp.country}
        </Text>
        <div className="flex items-center gap-1">
          <LucidePlus
            width="10"
            height="10"
            color="var(--color-shade-9ca3af)"
            strokeWidth={1.7}
          />
          <Text className={cn("text-xs truncate", "text-muted!", "preserve-1")}>
            {opp.route}
          </Text>
        </div>
      </div>

      {/* Contact row */}
      <div className={cn("px-3 py-2 flex items-center gap-2", "preserve-96")}>
        <div
          className={cn(
            "w-5 h-5 rounded-full flex items-center justify-center shrink-0",
            "bg-shade-eef2ff!",
          )}
        >
          <span
            className={cn("text-xs font-bold", "text-brand!", "preserve-97")}
          >
            {contactInitials}
          </span>
        </div>
        <div className="flex-1 min-w-0">
          <Text
            className={cn(
              "text-xs font-semibold truncate",
              "text-body!",
              "preserve-1",
            )}
          >
            {opp.contact.name}
          </Text>
          <Text
            className={cn(
              "text-xs truncate",
              "text-shade-9ca3af!",
              "preserve-98",
            )}
          >
            {opp.contact.role}
          </Text>
        </div>
        {opp.value && (
          <span
            className={cn(
              "text-xs font-bold shrink-0",
              "text-shade-059669!",
              "preserve-1",
            )}
          >
            {opp.value}
          </span>
        )}
      </div>

      {/* Lost reason row */}
      {isLost && opp.lostReason && (
        <div
          className={cn(
            "px-3 py-2 flex items-center gap-1.5",
            "bg-shade-fef2f2!",
            "preserve-96",
          )}
        >
          <LucideSearch
            width="11"
            height="11"
            color="var(--color-danger)"
            strokeWidth={1.7}
          />
          <Text
            className={cn(
              "text-xs font-medium truncate",
              "text-danger!",
              "preserve-1",
            )}
          >
            {opp.lostReason}
          </Text>
        </div>
      )}

      {/* Footer */}
      <div className={cn("px-3 py-2 flex items-center gap-2", "preserve-96")}>
        <Text
          className={cn(
            "text-xs flex-1 min-w-0 truncate",
            "text-shade-9ca3af!",
            "preserve-98",
          )}
        >
          {opp.lastActivity}
        </Text>
        <div
          className={cn(
            "w-5 h-5 rounded-full flex items-center justify-center shrink-0",
            "bg-sidebar!",
          )}
        >
          <span
            className={cn("text-xs font-bold", "text-white!", "preserve-99")}
          >
            {opp.ownerInitials}
          </span>
        </div>
      </div>
    </div>
  )
}
