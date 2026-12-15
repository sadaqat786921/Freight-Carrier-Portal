import { AutomationData8 } from "@/mock/Automation"
import cn from "@/utils/cn"
import Button from "@/components/ui/Button"
import Text from "@/components/ui/Text"

import Pill from "@/components/ui/Badge"
import type { Campaign } from "@/types/Automation"
export default function CampaignDetail({
  campaign,
  onBack,
}: {
  campaign: Campaign
  onBack: () => void
}) {
  return (
    <div className="p-6">
      <Button
        onClick={onBack}
        className={cn(
          "flex items-center gap-1 text-sm font-medium mb-5",
          "text-brand!",
        )}
      >
        ← Campaigns
      </Button>
      <div className="flex items-start justify-between mb-5">
        <div>
          <Text
            as="h2"
            className={cn("text-xl font-bold", "text-heading!", "preserve-12")}
          >
            {campaign.name}
          </Text>
          <Text className={cn("text-sm mt-0.5", "text-muted!")}>
            Started {campaign.startDate}
          </Text>
        </div>
        <Pill
          variant={
            campaign.status === "Active"
              ? "success"
              : campaign.status === "Scheduled"
                ? "brand"
                : "neutral"
          }
        >
          {campaign.status}
        </Pill>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-4 gap-4 mb-5">
        {[
          {
            label: "Delivered",
            value: String(campaign.sent),
            color: "var(--color-brand)",
          },
          {
            label: "Opened",
            value: campaign.openRate,
            color: "var(--color-success)",
          },
          {
            label: "Replied",
            value: campaign.replyRate,
            color: "var(--color-brand)",
          },
          { label: "Bounced", value: "3%", color: "var(--color-warning)" },
        ].map((s) => (
          <div
            key={s.label}
            className={cn("rounded-2xl p-4", "bg-white!", "preserve-2")}
          >
            <Text className={cn("text-xs mb-2", "text-muted!", "preserve-1")}>
              {s.label}
            </Text>
            <Text
              className={cn("text-3xl font-bold tabular", "preserve-13")}
              style={{ color: s.color }}
            >
              {s.value}
            </Text>
          </div>
        ))}
      </div>

      {/* Auto-stop indicator */}
      <div
        className={cn("rounded-xl p-4 mb-5", "bg-shade-f0fdf4!", "preserve-3")}
      >
        <Text
          className={cn(
            "text-sm font-semibold mb-1",
            "text-success!",
            "preserve-1",
          )}
        >
          Auto-stop active
        </Text>
        <Text className={cn("text-sm", "text-body!", "preserve-1")}>
          Replies, bounces, unsubscribes, and complaints automatically halt
          sending for affected contacts. 2 contacts halted in this campaign.
        </Text>
      </div>

      {/* Live activity */}
      <div className={cn("rounded-2xl p-5", "bg-white!", "preserve-2")}>
        <Text
          as="h3"
          className={cn(
            "font-bold text-sm mb-4",
            "text-heading!",
            "preserve-1",
          )}
        >
          Live Activity
        </Text>
        {AutomationData8.map((e, i) => (
          <div
            key={i}
            className="flex items-center gap-3 py-2.5"
            style={{
              borderBottom:
                i < 4 ? "1px solid var(--color-neutral-bg)" : "none",
            }}
          >
            <div
              className="w-2 h-2 rounded-full shrink-0"
              style={{ background: e.color }}
            />
            <div className="flex-1">
              <Text
                className={cn(
                  "text-sm font-semibold",
                  "text-heading!",
                  "preserve-1",
                )}
              >
                {e.event}
              </Text>
              <Text className={cn("text-xs mt-0.5", "text-shade-9ca3af!")}>
                {e.contact}
              </Text>
            </div>
            <Text className={cn("text-xs", "text-shade-9ca3af!")}>
              {e.time}
            </Text>
          </div>
        ))}
      </div>
    </div>
  )
}
