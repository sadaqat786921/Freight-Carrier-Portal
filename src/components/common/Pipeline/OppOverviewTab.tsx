import cn from "@/utils/cn"
import { ArrowLeft as LucideArrowLeft } from "lucide-react"
import Text from "@/components/ui/Text"

import type { Opp } from "@/types/Pipeline"
import TabCard from "@/components/common/Pipeline/TabCard"
import TabSectionLabel from "@/components/common/Pipeline/TabSectionLabel"
export default function OppOverviewTab({ opp }: { opp: Opp }) {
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
  const scLabel =
    opp.score >= 80
      ? "Strong Match"
      : opp.score >= 60
        ? "Moderate Match"
        : "Weak Match"
  const r = 38
  const circ = 2 * Math.PI * r
  const filled = (opp.score / 100) * circ
  const factors = [
    { l: "Route match", v: Math.min(100, opp.score + 5) },
    { l: "Industry fit", v: Math.max(40, opp.score - 8) },
    { l: "Company size", v: Math.min(100, opp.score + 10) },
    { l: "Data quality", v: Math.max(50, opp.score - 3) },
  ]

  return (
    <div className="flex flex-col gap-5">
      {/* Hero company card */}
      <TabCard>
        <div className="p-6">
          <div className="flex items-start gap-5">
            <div
              className={cn(
                "w-14 h-14 rounded-2xl flex items-center justify-center text-lg font-bold shrink-0",
                "bg-shade-eef2ff!",
                "text-brand!",
                "preserve-1",
              )}
            >
              {opp.company.slice(0, 2).toUpperCase()}
            </div>
            <div className="flex-1 min-w-0">
              <Text
                as="h2"
                className={cn(
                  "text-xl font-bold mb-1",
                  "text-heading!",
                  "preserve-1",
                )}
              >
                {opp.company}
              </Text>
              <Text
                className={cn(
                  "text-sm leading-relaxed",
                  "text-muted!",
                  "preserve-1",
                )}
              >
                {opp.description}
              </Text>
            </div>
          </div>
          <div
            className={cn("grid grid-cols-5 gap-3 mt-5 pt-5", "preserve-65")}
          >
            {[
              { icon: "🏭", label: "Industry", value: opp.industry },
              { icon: "🌍", label: "Country", value: opp.country },
              { icon: "👥", label: "Employees", value: opp.size },
              { icon: "🛳", label: "Route", value: opp.route },
              { icon: "🌐", label: "Website", value: opp.website },
            ].map((s) => (
              <div
                key={s.label}
                className={cn("rounded-xl p-3", "bg-shade-f8f9ff!")}
              >
                <Text
                  className={cn(
                    "text-xs mb-1",
                    "text-shade-9ca3af!",
                    "preserve-1",
                  )}
                >
                  {s.label}
                </Text>
                <Text
                  className={cn(
                    "text-sm font-semibold truncate",
                    "text-heading!",
                    "preserve-1",
                  )}
                >
                  {s.value}
                </Text>
              </div>
            ))}
          </div>
        </div>
      </TabCard>

      <div className="grid grid-cols-2 gap-5">
        {/* AI Score card */}
        <TabCard>
          <div className="p-6">
            <TabSectionLabel>AI QUALIFICATION SCORE</TabSectionLabel>
            <div className="flex items-center gap-5 mb-5">
              <svg
                width="96"
                height="96"
                viewBox="0 0 96 96"
                className="shrink-0"
              >
                <circle
                  cx="48"
                  cy="48"
                  r={r}
                  fill="none"
                  stroke="var(--color-canvas)"
                  strokeWidth="8"
                />
                <circle
                  cx="48"
                  cy="48"
                  r={r}
                  fill="none"
                  stroke={sc}
                  strokeWidth="8"
                  strokeDasharray={`${filled} ${circ}`}
                  strokeLinecap="round"
                  transform="rotate(-90 48 48)"
                />
                <text
                  x="48"
                  y="53"
                  textAnchor="middle"
                  fontSize="24"
                  fontWeight="800"
                  fill="var(--color-heading)"
                  fontFamily="Inter, sans-serif"
                >
                  {opp.score}
                </text>
              </svg>
              <div>
                <div
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full mb-2"
                  style={{ background: scBg }}
                >
                  <div
                    className="w-2 h-2 rounded-full"
                    style={{ background: sc }}
                  />
                  <span
                    className={cn("text-sm font-bold", "preserve-1")}
                    style={{ color: sc }}
                  >
                    {scLabel}
                  </span>
                </div>
                <Text
                  className={cn(
                    "text-sm leading-relaxed",
                    "text-muted!",
                    "preserve-1",
                  )}
                >
                  {opp.score >= 80
                    ? "High route overlap, strong industry fit, and verified contacts."
                    : opp.score >= 60
                      ? "Acceptable route match. Verify industry classification before advancing."
                      : "Low confidence. Limited route overlap detected."}
                </Text>
              </div>
            </div>
            <div className="flex flex-col gap-3">
              {factors.map((f) => (
                <div key={f.l}>
                  <div className="flex items-center justify-between mb-1.5">
                    <Text
                      className={cn(
                        "text-xs font-medium",
                        "text-body!",
                        "preserve-1",
                      )}
                    >
                      {f.l}
                    </Text>
                    <span
                      className={cn(
                        "text-xs font-bold tabular",
                        "preserve-105",
                      )}
                      style={{ color: sc }}
                    >
                      {f.v}
                    </span>
                  </div>
                  <div className={cn("h-2 rounded-full", "bg-canvas!")}>
                    <div
                      className="h-2 rounded-full"
                      style={{ width: `${f.v}%`, background: sc }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </TabCard>

        {/* Pipeline status + next action */}
        <div className="flex flex-col gap-5">
          <TabCard>
            <div className="p-6">
              <TabSectionLabel>PIPELINE STATUS</TabSectionLabel>
              <div className="flex flex-col gap-0">
                {[
                  ["Current Stage", opp.stage],
                  ["Added to Pipeline", `${opp.addedDate} · ${opp.addedTime}`],
                  ["Owner", opp.owner],
                  ["Last Activity", opp.lastActivity],
                  ...(opp.lostReason ? [["Lost Reason", opp.lostReason]] : []),
                ].map(([l, v], i, arr) => (
                  <div
                    key={l}
                    className="flex items-center justify-between py-3"
                    style={{
                      borderBottom:
                        i < arr.length - 1
                          ? "1px solid var(--color-shade-f5f5f5)"
                          : "none",
                    }}
                  >
                    <Text
                      className={cn(
                        "text-sm",
                        "text-shade-9ca3af!",
                        "preserve-1",
                      )}
                    >
                      {l}
                    </Text>
                    <Text
                      className={cn(
                        "text-sm font-semibold text-right",
                        "text-heading!",
                        "preserve-106",
                      )}
                    >
                      {v}
                    </Text>
                  </div>
                ))}
              </div>
            </div>
          </TabCard>

          <TabCard>
            <div className="p-5">
              <TabSectionLabel>NEXT ACTION</TabSectionLabel>
              <div className="flex items-start gap-3">
                <div
                  className={cn(
                    "w-9 h-9 rounded-xl flex items-center justify-center shrink-0",
                    "bg-shade-eef2ff!",
                  )}
                >
                  <LucideArrowLeft
                    width="16"
                    height="16"
                    color="var(--color-brand)"
                    strokeWidth={1.7}
                  />
                </div>
                <Text
                  className={cn(
                    "text-sm font-semibold pt-2 leading-relaxed",
                    "text-heading!",
                    "preserve-1",
                  )}
                >
                  {opp.nextAction}
                </Text>
              </div>
            </div>
          </TabCard>
        </div>
      </div>
    </div>
  )
}
