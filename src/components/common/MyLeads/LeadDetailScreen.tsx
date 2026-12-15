import { MyLeadsData2 } from "@/mock/MyLeads"
import cn from "@/utils/cn"
import {
  ArrowLeft as LucideArrowLeft,
  CircleCheck as LucideCircleCheck,
  X as LucideX,
} from "lucide-react"
import Button from "@/components/ui/Button"
import Text from "@/components/ui/Text"

import Pill from "@/components/ui/Badge"
import LeadTypeTabs, { type LeadType } from "@/components/common/LeadTypeTabs"

import type { Lead, SlideTab } from "@/types/MyLeads"
import { contacts_by_lead } from "@/mock/MyLeads"
import ScoreRing from "@/components/common/MyLeads/ScoreRing"
import OverviewTab from "@/components/common/MyLeads/OverviewTab"
import EvidenceTab from "@/components/common/MyLeads/EvidenceTab"
import ContactsTab from "@/components/common/MyLeads/ContactsTab"
import ActivityTab from "@/components/common/MyLeads/ActivityTab"
import ManualReviewModal from "@/components/common/MyLeads/ManualReviewModal"
import CorrectDataModal from "@/components/common/MyLeads/CorrectDataModal"
export default function LeadDetailScreen({
  lead,
  activeTab,
  setActiveTab,
  onBack,
  onReview,
  manualReviewModal,
  setManualReviewModal,
  correctDataModal,
  setCorrectDataModal,
  onLeadTypeChange,
  onReject,
  onApprove,
}: {
  lead: Lead
  activeTab: SlideTab
  setActiveTab: (t: SlideTab) => void
  onBack: () => void
  onReview: () => void
  onReject: () => void
  onApprove: () => void
  manualReviewModal: Lead | null
  setManualReviewModal: (l: Lead | null) => void
  correctDataModal: boolean
  setCorrectDataModal: (v: boolean) => void
  onLeadTypeChange: (value: LeadType) => void
}) {
  const statusVariant = (s: string) =>
    s === "Qualified"
      ? "success"
      : s === "Pending Review"
        ? "warning"
        : "danger"
  const scoreColor =
    lead.score >= 70
      ? "var(--color-brand)"
      : lead.score >= 50
        ? "var(--color-warning)"
        : "var(--color-danger)"

  return (
    <div className={cn("flex flex-col h-full overflow-hidden", "bg-canvas!")}>
      {/* Detail topbar */}
      <div
        className={cn(
          "flex items-center gap-4 px-6 py-4 shrink-0",
          "bg-white!",
          "preserve-5",
        )}
      >
        <Button
          onClick={onBack}
          className={cn(
            "flex items-center gap-1.5 text-sm font-semibold px-3 py-2 rounded-lg transition-colors",
            "text-body!",
            "bg-neutral-bg",
            "preserve-1",
          )}
          onMouseEnter={(e) =>
            ((e.currentTarget as HTMLElement).style.background =
              "var(--color-border)")
          }
          onMouseLeave={(e) =>
            ((e.currentTarget as HTMLElement).style.background =
              "var(--color-neutral-bg)")
          }
        >
          <LucideArrowLeft width="14" height="14" strokeWidth={1.7} />
          My Leads
        </Button>
        <LeadTypeTabs value="shipper" onChange={onLeadTypeChange} />
        <LucideCircleCheck
          width="4"
          height="4"
          color="var(--color-shade-d1d5db)"
          strokeWidth={1.7}
        />
        <Text
          className={cn("text-sm font-semibold", "text-heading!", "preserve-1")}
        >
          {lead.company}
        </Text>
        <div className="ml-auto flex items-center gap-2">
          {lead.status === "Pending Review" && (
            <Button
              onClick={onReview}
              className={cn(
                "flex items-center gap-2 px-4 py-2 text-sm font-bold rounded-lg",
                "bg-warning-bg!",
                "text-warning!",
                "preserve-1",
              )}
            >
              <LucideArrowLeft width="14" height="14" strokeWidth={1.7} />
              Manual Review
            </Button>
          )}
          <Button
            onClick={onReject}
            className={cn(
              "flex items-center gap-2 px-4 py-2 text-sm font-bold rounded-lg",
              "bg-danger-bg!",
              "text-danger!",
              "preserve-1",
            )}
          >
            <LucideX width="14" height="14" strokeWidth={1.7} />
            Reject / Disqualify
          </Button>
          <Button
            onClick={onApprove}
            className={cn(
              "flex items-center gap-2 px-4 py-2 text-sm font-bold rounded-lg",
              "bg-brand!",
              "text-white!",
              "preserve-1",
            )}
          >
            <LucideArrowLeft
              width="14"
              height="14"
              color="white"
              strokeWidth={1.7}
            />
            Approve &amp; Add to Pipeline
          </Button>
        </div>
      </div>

      <div className="flex-1 overflow-auto">
        <div className="max-w-5xl mx-auto px-6 py-6 flex flex-col gap-5">
          {/* Hero card */}
          <div className={cn("rounded-2xl p-6", "bg-white!", "preserve-2")}>
            <div className="flex items-start gap-5">
              {/* Logo placeholder */}
              <div
                className={cn(
                  "w-16 h-16 rounded-2xl flex items-center justify-center shrink-0 text-xl font-bold",
                  "bg-brand-light!",
                  "text-brand!",
                  "preserve-1",
                )}
              >
                {lead.company.slice(0, 2).toUpperCase()}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <Text
                      as="h1"
                      className={cn(
                        "text-2xl font-bold mb-1",
                        "text-heading!",
                        "preserve-1",
                      )}
                    >
                      {lead.company}
                    </Text>
                    <div className="flex items-center gap-2 flex-wrap">
                      <Pill
                        variant={
                          statusVariant(
                            lead.status,
                          ) as "success" | "warning" | "danger"
                        }
                      >
                        {lead.status}
                      </Pill>
                      <Pill variant="neutral">{lead.country}</Pill>
                      <Pill variant="brand">{lead.industry}</Pill>
                    </div>
                  </div>
                  {/* Score ring */}
                  <div className="shrink-0 flex flex-col items-center gap-1">
                    <ScoreRing
                      score={lead.score}
                      color={scoreColor}
                      size={72}
                      strokeWidth={7}
                    />
                    <Text
                      className={cn(
                        "text-xs font-semibold",
                        "text-muted!",
                        "preserve-1",
                      )}
                    >
                      AI Score
                    </Text>
                  </div>
                </div>
                {lead.description && (
                  <Text
                    className={cn(
                      "text-sm mt-3 leading-relaxed",
                      "text-muted!",
                      "preserve-1",
                    )}
                  >
                    {lead.description}
                  </Text>
                )}
              </div>
            </div>

            {/* Stat chips */}
            <div
              className={cn("grid grid-cols-4 gap-3 mt-5 pt-5", "preserve-65")}
            >
              {[
                { label: "Route", value: lead.route, icon: "🛳" },
                {
                  label: "Company Size",
                  value: `${lead.size} employees`,
                  icon: "🏢",
                },
                {
                  label: "Contacts Found",
                  value: `${lead.contacts} contacts`,
                  icon: "👥",
                },
                { label: "Founded", value: lead.founded || "—", icon: "📅" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className={cn(
                    "rounded-xl px-4 py-3",
                    "bg-shade-f8f9ff!",
                    "preserve-8",
                  )}
                >
                  <Text
                    className={cn(
                      "text-xs font-semibold mb-1",
                      "text-shade-9ca3af!",
                      "preserve-11",
                    )}
                  >
                    {stat.label.toUpperCase()}
                  </Text>
                  <Text
                    className={cn(
                      "text-sm font-semibold",
                      "text-heading!",
                      "preserve-1",
                    )}
                  >
                    {stat.value}
                  </Text>
                </div>
              ))}
            </div>
          </div>

          {/* Tabs + content */}
          <div
            className={cn(
              "rounded-2xl overflow-hidden",
              "bg-white!",
              "preserve-2",
            )}
          >
            {/* Tab bar */}
            <div className={cn("flex", "preserve-10")}>
              {MyLeadsData2.map((t) => (
                <Button
                  key={t}
                  onClick={() => setActiveTab(t)}
                  className={cn(
                    "px-6 py-4 text-sm font-semibold capitalize transition-colors",
                    activeTab === t ? "text-brand!" : "text-shade-9ca3af!",
                    "bg-transparent!",
                    "preserve-66",
                  )}
                  style={{
                    borderBottom: `2px solid ${
                      activeTab === t ? "var(--color-brand)" : "transparent"
                    }`,
                  }}
                >
                  {t}
                </Button>
              ))}
            </div>

            {/* Tab content */}
            <div className="p-6">
              {activeTab === "overview" && <OverviewTab lead={lead} />}
              {activeTab === "evidence" && <EvidenceTab lead={lead} />}
              {activeTab === "contacts" && (
                <ContactsTab contacts={contacts_by_lead[lead.id] || []} />
              )}
              {activeTab === "activity" && <ActivityTab lead={lead} />}
            </div>
          </div>
        </div>
      </div>

      {/* Modals */}
      {manualReviewModal && (
        <ManualReviewModal
          lead={manualReviewModal}
          onConfirm={() => setManualReviewModal(null)}
          onCorrect={() => {
            setManualReviewModal(null)
            setCorrectDataModal(true)
          }}
          onClose={() => setManualReviewModal(null)}
        />
      )}
      {correctDataModal && (
        <CorrectDataModal
          lead={lead}
          onClose={() => setCorrectDataModal(false)}
        />
      )}
    </div>
  )
}
