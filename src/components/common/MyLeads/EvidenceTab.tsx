import { MyLeadsData1 } from "@/mock/MyLeads"
import cn from "@/utils/cn"
import Text from "@/components/ui/Text"

import type { Lead } from "@/types/MyLeads"
import { evidence_by_lead } from "@/mock/MyLeads"
export default function EvidenceTab({ lead }: { lead: Lead }) {
  const ev = evidence_by_lead[lead.id] || {
    about: `${lead.company} is a major player in the ${lead.industry} sector operating primarily on the ${lead.route} corridor.`,
    products: MyLeadsData1,
    locations: [lead.country, "Regional offices"],
    exportRoutes: [lead.route],
  }

  const Tag = ({ type }: { type: "Verified" | "Inferred" | "Unknown" }) => {
    const cfg = {
      Verified: {
        bg: "var(--color-success-bg)",
        color: "var(--color-success)",
      },
      Inferred: {
        bg: "var(--color-warning-bg)",
        color: "var(--color-warning)",
      },
      Unknown: {
        bg: "var(--color-neutral-bg)",
        color: "var(--color-shade-9ca3af)",
      },
    }[type]
    return (
      <span
        className={cn(
          "text-xs font-semibold px-2 py-0.5 rounded-full",
          "preserve-1",
        )}
        style={{ background: cfg.bg, color: cfg.color }}
      >
        {type}
      </span>
    )
  }

  return (
    <div className="grid grid-cols-2 gap-4">
      {[
        { title: "About", content: ev.about, tag: "Inferred" as const },
        {
          title: "Products & Services",
          content: ev.products.join(" · "),
          tag: "Verified" as const,
        },
        {
          title: "Operating Locations",
          content: ev.locations.join(" · "),
          tag: "Verified" as const,
        },
        {
          title: "Export Routes",
          content: ev.exportRoutes.join(" · "),
          tag: "Verified" as const,
        },
      ].map((card) => (
        <div
          key={card.title}
          className={cn("rounded-xl p-4", "bg-shade-f8f9ff!", "preserve-8")}
        >
          <div className="flex items-center justify-between mb-3">
            <Text
              className={cn(
                "text-xs font-semibold",
                "text-muted!",
                "preserve-58",
              )}
            >
              {card.title.toUpperCase()}
            </Text>
            <Tag type={card.tag} />
          </div>
          <Text className={cn("text-sm", "text-body!", "preserve-6")}>
            {card.content}
          </Text>
        </div>
      ))}
    </div>
  )
}
