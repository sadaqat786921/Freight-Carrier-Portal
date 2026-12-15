import cn from "@/utils/cn"
import {
  Sparkles as LucideSparkles,
  Plus as LucidePlus,
  Download as LucideDownload,
  ContactRound as LucideContactRound,
  Mail as LucideMail,
  Check as LucideCheck,
  X as LucideX,
} from "lucide-react"
import Text from "@/components/ui/Text"

import type { Lead } from "@/types/MyLeads"
import { contacts_by_lead } from "@/mock/MyLeads"
export default function ActivityTab({ lead }: { lead: Lead }) {
  type AEvent = {
    date: string
    time: string
    action: string
    detail: string
    actor: string
    iconBg: string
    iconStroke: string
    icon: React.ReactNode
  }

  const iconSvg = (path: React.ReactNode) => (d: string, s: string) => (
    <LucideSparkles
      width="14"
      height="14"
      style={{ color: s }}
      strokeWidth={1.7}
    />
  )

  const events: AEvent[] = [
    {
      date: "Sep 9, 2026",
      time: "09:14 AM",
      action: "Lead discovered",
      detail: `Identified via automated sourcing scan on ${lead.route} corridor`,
      actor: "Extria AI · Sourcing Engine v2.4",
      iconBg: "var(--color-shade-eff6ff)",
      iconStroke: "var(--color-brand)",
      icon: (
        <LucidePlus
          width="14"
          height="14"
          color="var(--color-brand)"
          strokeWidth={1.7}
        />
      ),
    },
    {
      date: "Sep 9, 2026",
      time: "09:16 AM",
      action: "AI analysis started",
      detail: `Company profile fetched from ${lead.website || "web"} — 14 data points extracted`,
      actor: "Extria AI · Data Collector",
      iconBg: "var(--color-shade-f5f3ff)",
      iconStroke: "var(--color-purple)",
      icon: (
        <LucidePlus
          width="14"
          height="14"
          color="var(--color-purple)"
          strokeWidth={1.7}
        />
      ),
    },
    {
      date: "Sep 9, 2026",
      time: "09:17 AM",
      action: "Evidence collected",
      detail: `Products, locations, and export routes verified — confidence ${
        lead.score >= 70 ? "high" : "moderate"
      }`,
      actor: "Extria AI · Evidence Engine",
      iconBg: "var(--color-shade-ecfeff)",
      iconStroke: "var(--color-shade-0891b2)",
      icon: (
        <LucideDownload
          width="14"
          height="14"
          color="var(--color-shade-0891b2)"
          strokeWidth={1.7}
        />
      ),
    },
    {
      date: "Sep 9, 2026",
      time: "09:18 AM",
      action: "AI score generated",
      detail: `Qualification score: ${lead.score}/100 — ${
        lead.score >= 80
          ? "Strong match"
          : lead.score >= 60
            ? "Moderate match"
            : "Below threshold"
      }`,
      actor: "Extria AI · Scoring Model",
      iconBg:
        lead.score >= 70
          ? "var(--color-shade-f0fdf4)"
          : lead.score >= 50
            ? "var(--color-shade-fffbeb)"
            : "var(--color-shade-fef2f2)",
      iconStroke:
        lead.score >= 70
          ? "var(--color-shade-059669)"
          : lead.score >= 50
            ? "var(--color-shade-d97706)"
            : "var(--color-danger)",
      icon: (
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <circle
            cx="7"
            cy="7"
            r="5.5"
            stroke={
              lead.score >= 70
                ? "var(--color-shade-059669)"
                : lead.score >= 50
                  ? "var(--color-shade-d97706)"
                  : "var(--color-danger)"
            }
            strokeWidth="1.3"
          />
          <text
            x="7"
            y="10"
            textAnchor="middle"
            fontSize="5.5"
            fontWeight="800"
            fill={
              lead.score >= 70
                ? "var(--color-shade-059669)"
                : lead.score >= 50
                  ? "var(--color-shade-d97706)"
                  : "var(--color-danger)"
            }
            fontFamily="Inter"
          >
            {lead.score}
          </text>
        </svg>
      ),
    },
    {
      date: "Sep 9, 2026",
      time: "09:21 AM",
      action: "Contacts discovered",
      detail: `${lead.contacts} contact${
        lead.contacts > 1 ? "s" : ""
      } identified via LinkedIn and company directory`,
      actor: "Extria AI · Contact Finder",
      iconBg: "var(--color-shade-eff6ff)",
      iconStroke: "var(--color-brand)",
      icon: (
        <LucideContactRound
          width="14"
          height="14"
          color="var(--color-brand)"
          strokeWidth={1.7}
        />
      ),
    },
    {
      date: "Sep 9, 2026",
      time: "09:23 AM",
      action: "Emails verified",
      detail: `${contacts_by_lead[lead.id]?.filter((c) => c.emailStatus === "verified").length ?? 0} email${
        (contacts_by_lead[lead.id]?.filter((c) => c.emailStatus === "verified")
          .length ?? 0) !== 1
          ? "s"
          : ""
      } verified · ${contacts_by_lead[lead.id]?.filter((c) => c.emailStatus === "risky").length ?? 0} risky · ${contacts_by_lead[lead.id]?.filter((c) => c.emailStatus === "invalid").length ?? 0} invalid`,
      actor: "Extria AI · Email Verifier",
      iconBg: "var(--color-shade-f0fdf4)",
      iconStroke: "var(--color-shade-059669)",
      icon: (
        <LucideMail
          width="14"
          height="14"
          color="var(--color-shade-059669)"
          strokeWidth={1.7}
        />
      ),
    },
    ...(lead.status === "Qualified"
      ? [
          {
            date: "Sep 9, 2026",
            time: "09:25 AM",
            action: "Lead qualified",
            detail: `Score above threshold (70) — automatically marked as Qualified`,
            actor: "Extria AI · Auto-Qualify",
            iconBg: "var(--color-shade-f0fdf4)",
            iconStroke: "var(--color-shade-059669)",
            icon: (
              <LucideCheck
                width="14"
                height="14"
                color="var(--color-shade-059669)"
                strokeWidth={1.7}
              />
            ),
          },
        ]
      : lead.status === "Pending Review"
        ? [
            {
              date: "Sep 9, 2026",
              time: "09:25 AM",
              action: "Flagged for manual review",
              detail: `Score or data confidence below threshold — specialist review required`,
              actor: "Extria AI · Quality Gate",
              iconBg: "var(--color-shade-fffbeb)",
              iconStroke: "var(--color-shade-d97706)",
              icon: (
                <LucidePlus
                  width="14"
                  height="14"
                  color="var(--color-shade-d97706)"
                  strokeWidth={1.7}
                />
              ),
            },
          ]
        : [
            {
              date: "Sep 9, 2026",
              time: "09:25 AM",
              action: "Lead rejected",
              detail: `Score below minimum threshold (50) — automatically rejected`,
              actor: "Extria AI · Auto-Qualify",
              iconBg: "var(--color-shade-fef2f2)",
              iconStroke: "var(--color-danger)",
              icon: (
                <LucideX
                  width="14"
                  height="14"
                  color="var(--color-danger)"
                  strokeWidth={1.7}
                />
              ),
            },
          ]),
  ]

  return (
    <div className="max-w-2xl">
      <Text
        className={cn(
          "text-xs font-semibold mb-5",
          "text-muted!",
          "preserve-58",
        )}
      >
        AUDIT TRAIL
      </Text>
      <div className="flex flex-col">
        {events.map((e, i) => (
          <div key={i} className="flex gap-4 pb-5">
            <div className="flex flex-col items-center shrink-0">
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                style={{
                  background: e.iconBg,
                  border: `1.5px solid ${e.iconStroke}22`,
                }}
              >
                {e.icon}
              </div>
              {i < events.length - 1 && (
                <div className={cn("w-px flex-1 mt-2", "bg-border!")} />
              )}
            </div>
            <div className="pt-1 pb-2 flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-0.5">
                <Text
                  className={cn(
                    "text-sm font-bold",
                    "text-heading!",
                    "preserve-1",
                  )}
                >
                  {e.action}
                </Text>
              </div>
              <Text
                className={cn(
                  "text-sm leading-relaxed mb-1.5",
                  "text-body!",
                  "preserve-1",
                )}
              >
                {e.detail}
              </Text>
              <div className="flex items-center gap-3">
                <Text
                  className={cn("text-xs", "text-shade-9ca3af!", "preserve-1")}
                >
                  {e.date} at {e.time}
                </Text>
                <span className={cn("text-shade-d1d5db!")}>·</span>
                <Text
                  className={cn(
                    "text-xs font-medium",
                    "text-muted!",
                    "preserve-1",
                  )}
                >
                  {e.actor}
                </Text>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
