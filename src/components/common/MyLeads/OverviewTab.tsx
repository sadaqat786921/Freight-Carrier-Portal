import cn from "@/utils/cn"
import { ArrowLeft as LucideArrowLeft } from "lucide-react"
import Text from "@/components/ui/Text"

import type { Lead } from "@/types/MyLeads"
export default function OverviewTab({ lead }: { lead: Lead }) {
  const score = lead.score
  const scoreColor =
    score >= 70
      ? "var(--color-brand)"
      : score >= 50
        ? "var(--color-warning)"
        : "var(--color-danger)"

  return (
    <div className="grid grid-cols-2 gap-5">
      {/* Score factors */}
      <div>
        <Text
          className={cn(
            "text-xs font-semibold mb-4",
            "text-muted!",
            "preserve-58",
          )}
        >
          QUALIFICATION SCORE BREAKDOWN
        </Text>
        <div className="flex flex-col gap-4">
          {[
            {
              label: "Route match",
              score: Math.min(100, lead.score + 5),
              weight: 35,
              desc: "Primary export route aligns with target corridor",
            },
            {
              label: "Industry fit",
              score: Math.max(40, lead.score - 10),
              weight: 30,
              desc: "Sector matches freight partnership criteria",
            },
            {
              label: "Company size",
              score: Math.min(100, lead.score + 8),
              weight: 20,
              desc: "Headcount and revenue above minimum threshold",
            },
            {
              label: "Data recency",
              score: Math.max(50, lead.score - 5),
              weight: 15,
              desc: "Profile data updated within last 90 days",
            },
          ].map((f) => (
            <div
              key={f.label}
              className={cn("rounded-xl p-4", "bg-shade-f8f9ff!", "preserve-8")}
            >
              <div className="flex items-center justify-between mb-2">
                <Text
                  className={cn(
                    "text-sm font-semibold",
                    "text-heading!",
                    "preserve-1",
                  )}
                >
                  {f.label}
                </Text>
                <div className="flex items-center gap-2">
                  <span className={cn("text-xs", "text-shade-9ca3af!")}>
                    weight {f.weight}%
                  </span>
                  <span
                    className={cn("text-sm font-bold tabular", "preserve-13")}
                    style={{ color: scoreColor }}
                  >
                    {f.score}
                  </span>
                </div>
              </div>
              <div className={cn("h-2 rounded-full mb-2", "bg-border!")}>
                <div
                  className="h-2 rounded-full transition-all"
                  style={{ width: `${f.score}%`, background: scoreColor }}
                />
              </div>
              <Text
                className={cn("text-xs", "text-shade-9ca3af!", "preserve-1")}
              >
                {f.desc}
              </Text>
            </div>
          ))}
        </div>
      </div>

      {/* Right column */}
      <div className="flex flex-col gap-5">
        {/* AI Summary */}
        <div>
          <Text
            className={cn(
              "text-xs font-semibold mb-3",
              "text-muted!",
              "preserve-58",
            )}
          >
            AI QUALIFICATION SUMMARY
          </Text>
          <div
            className={cn("rounded-xl p-4", "bg-shade-f8f9ff!", "preserve-8")}
          >
            <div className="flex items-center gap-2 mb-3">
              <div
                className={cn(
                  "w-7 h-7 rounded-lg flex items-center justify-center",
                  "bg-brand-light!",
                )}
              >
                <LucideArrowLeft
                  width="14"
                  height="14"
                  color="var(--color-brand)"
                  strokeWidth={1.7}
                />
              </div>
              <Text
                className={cn(
                  "text-sm font-bold",
                  "text-heading!",
                  "preserve-1",
                )}
              >
                Extria AI
              </Text>
              <span
                className={cn(
                  "text-xs px-2 py-0.5 rounded-full font-semibold",
                  "bg-success-bg!",
                  "text-success!",
                )}
              >
                Active
              </span>
            </div>
            <Text
              className={cn(
                "text-sm leading-relaxed",
                "text-body!",
                "preserve-1",
              )}
            >
              {score >= 80
                ? `${lead.company} is a strong match for outreach on the ${lead.route} corridor. Route overlap is high and the company profile aligns well with your target criteria. Recommend advancing to pipeline immediately.`
                : score >= 60
                  ? `${lead.company} shows moderate alignment with your search parameters. Route match is acceptable but industry classification requires verification. Recommend manual review before advancing.`
                  : `${lead.company} scored below qualification threshold. Limited route overlap detected and data confidence is low. Recommend rejection or data correction before re-evaluation.`}
            </Text>
          </div>
        </div>

        {/* Quick stats */}
        <div>
          <Text
            className={cn(
              "text-xs font-semibold mb-3",
              "text-muted!",
              "preserve-58",
            )}
          >
            COMPANY DETAILS
          </Text>
          <div className="flex flex-col gap-2">
            {[
              { label: "Industry", value: lead.industry },
              { label: "Headquarters", value: lead.country },
              { label: "Employees", value: lead.size + " employees" },
              ...(lead.revenue
                ? [{ label: "Revenue", value: lead.revenue }]
                : []),
              ...(lead.website
                ? [{ label: "Website", value: lead.website }]
                : []),
            ].map((row) => (
              <div
                key={row.label}
                className={cn(
                  "flex items-center justify-between py-2",
                  "preserve-10",
                )}
              >
                <Text
                  className={cn("text-sm", "text-shade-9ca3af!", "preserve-1")}
                >
                  {row.label}
                </Text>
                <Text
                  className={cn(
                    "text-sm font-semibold",
                    "text-heading!",
                    "preserve-1",
                  )}
                >
                  {row.value}
                </Text>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
