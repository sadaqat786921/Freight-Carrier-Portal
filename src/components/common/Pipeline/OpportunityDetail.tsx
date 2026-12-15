import InvitePortal from "@/phase2/InvitePortal"
import { PipelineData3 } from "@/mock/Pipeline"
import cn from "@/utils/cn"
import { ArrowLeft as LucideArrowLeft, Mail as LucideMail } from "lucide-react"
import Button from "@/components/ui/Button"
import Text from "@/components/ui/Text"

import LeadTypeTabs, { type LeadType } from "@/components/common/LeadTypeTabs"

import type { DTab, Opp } from "@/types/Pipeline"
import { SM } from "@/mock/Pipeline"
import OppOverviewTab from "@/components/common/Pipeline/OppOverviewTab"
import OppContactsTab from "@/components/common/Pipeline/OppContactsTab"
import OppCommTab from "@/components/common/Pipeline/OppCommTab"
import OppActivityTab from "@/components/common/Pipeline/OppActivityTab"
export default function OpportunityDetail({
  opp,
  tab,
  onTabChange,
  onBack,
  onCompose,
  onComposeQuote,
  onMarkWon,
  onMarkLost,
  onMoveEngaged,
  onLeadTypeChange,
}: {
  opp: Opp
  tab: DTab
  onTabChange: (t: DTab) => void
  onBack: () => void
  onCompose: () => void
  onComposeQuote: () => void
  onMarkWon: () => void
  onMarkLost: () => void
  onMoveEngaged: () => void
  onLeadTypeChange: (value: LeadType) => void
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
  const hasPositiveReply = opp.emails.some(
    (e) =>
      e.dir === "in" &&
      (e.aiClass === "Positive / Interested" ||
        e.aiClass === "Quote Requested"),
  )

  return (
    <div className={cn("flex flex-col h-full overflow-hidden", "bg-canvas!")}>
      <div className={cn("shrink-0 px-6 py-4", "bg-white!", "preserve-5")}>
        <div className="flex items-start gap-4">
          <Button
            onClick={onBack}
            className={cn(
              "flex items-center gap-1.5 text-sm font-semibold px-3 py-2 rounded-lg shrink-0 mt-0.5",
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
            Pipeline
          </Button>
          <LeadTypeTabs value="shipper" onChange={onLeadTypeChange} />
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-3 mb-1 flex-wrap">
              <Text
                as="h1"
                className={cn(
                  "text-xl font-bold",
                  "text-heading!",
                  "preserve-1",
                )}
              >
                {opp.company}
              </Text>
              <span
                className={cn(
                  "text-xs font-bold px-2.5 py-1 rounded-full",
                  "preserve-1",
                )}
                style={{ background: m.pillBg, color: m.labelColor }}
              >
                {opp.stage}
              </span>
              {opp.value && (
                <span className={cn("text-sm font-bold", "text-shade-059669!")}>
                  {opp.value}
                </span>
              )}
            </div>
            <div className="flex items-center gap-3 flex-wrap">
              <span className={cn("text-sm", "text-muted!")}>
                {opp.industry} · {opp.country}
              </span>
              <span
                className="text-xs font-bold px-2 py-0.5 rounded-full"
                style={{ background: scBg, color: sc }}
              >
                {opp.score}
              </span>
              <span className={cn("text-xs", "text-shade-9ca3af!")}>
                Owner: <strong className={cn("text-body!")}>{opp.owner}</strong>
              </span>
              <span className={cn("text-xs", "text-shade-9ca3af!")}>
                Added: {opp.addedDate} {opp.addedTime}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0 flex-wrap">
            {opp.stage === "New Opportunity" && (
              <>
                <Button
                  onClick={onCompose}
                  className={cn(
                    "flex items-center gap-2 px-4 py-2 text-sm font-bold rounded-lg",
                    "bg-brand!",
                    "text-white!",
                    "preserve-1",
                  )}
                >
                  <LucideMail
                    width="13"
                    height="13"
                    color="white"
                    strokeWidth={1.7}
                  />
                  Send Email
                </Button>
                <Button
                  onClick={onMarkLost}
                  className={cn(
                    "px-3 py-2 text-sm font-semibold rounded-lg",
                    "text-danger!",
                    "bg-shade-fff5f5!",
                    "preserve-107",
                  )}
                >
                  Mark Lost
                </Button>
              </>
            )}
            {opp.stage === "Contacted" && (
              <>
                {hasPositiveReply && (
                  <Button
                    onClick={onMoveEngaged}
                    className={cn(
                      "flex items-center gap-2 px-4 py-2 text-sm font-bold rounded-lg",
                      "bg-shade-0891b2!",
                      "text-white!",
                      "preserve-1",
                    )}
                  >
                    Move to Engaged ↑
                  </Button>
                )}
                <Button
                  onClick={onCompose}
                  className={cn(
                    "px-4 py-2 text-sm font-bold rounded-lg",
                    "bg-brand!",
                    "text-white!",
                    "preserve-1",
                  )}
                >
                  Follow Up
                </Button>
                <Button
                  onClick={onMarkLost}
                  className={cn(
                    "px-3 py-2 text-sm font-semibold rounded-lg",
                    "text-danger!",
                    "bg-shade-fff5f5!",
                    "preserve-107",
                  )}
                >
                  Mark Lost
                </Button>
              </>
            )}
            {opp.stage === "Engaged" && (
              <>
                <Button
                  onClick={onComposeQuote}
                  className={cn(
                    "flex items-center gap-2 px-4 py-2 text-sm font-bold rounded-lg",
                    "bg-shade-d97706!",
                    "text-white!",
                    "preserve-1",
                  )}
                >
                  <LucideArrowLeft
                    width="13"
                    height="13"
                    color="white"
                    strokeWidth={1.7}
                  />
                  Send Quote
                </Button>
                <Button
                  onClick={onMarkLost}
                  className={cn(
                    "px-3 py-2 text-sm font-semibold rounded-lg",
                    "text-danger!",
                    "bg-shade-fff5f5!",
                    "preserve-107",
                  )}
                >
                  Mark Lost
                </Button>
              </>
            )}
            {opp.stage === "Quote / Proposal" && (
              <>
                <Button
                  onClick={onMarkWon}
                  className={cn(
                    "flex items-center gap-2 px-4 py-2 text-sm font-bold rounded-lg",
                    "bg-shade-059669!",
                    "text-white!",
                    "preserve-1",
                  )}
                >
                  <LucideArrowLeft
                    width="13"
                    height="13"
                    color="white"
                    strokeWidth={1.7}
                  />
                  Mark Won
                </Button>
                <Button
                  onClick={onCompose}
                  className={cn(
                    "px-4 py-2 text-sm font-bold rounded-lg",
                    "text-body!",
                    "preserve-7",
                  )}
                >
                  Continue Discussion
                </Button>
                <Button
                  onClick={onMarkLost}
                  className={cn(
                    "px-3 py-2 text-sm font-semibold rounded-lg",
                    "text-danger!",
                    "bg-shade-fff5f5!",
                    "preserve-107",
                  )}
                >
                  Mark Lost
                </Button>
              </>
            )}
            {opp.stage === "Won" && (
              <div
                className={cn(
                  "flex items-center gap-2 px-4 py-2 rounded-lg",
                  "bg-shade-f0fdf4!",
                  "preserve-108",
                )}
              >
                <LucideArrowLeft
                  width="14"
                  height="14"
                  color="var(--color-shade-059669)"
                  strokeWidth={1.7}
                />
                <span
                  className={cn(
                    "text-sm font-bold",
                    "text-shade-059669!",
                    "preserve-1",
                  )}
                >
                  Won{opp.value ? ` — ${opp.value}` : ""}
                </span>
              </div>
            )}
            {opp.stage === "Won" && (
              <InvitePortal
                kind="customer"
                company={opp.company}
                contact={opp.contact.name}
                email={opp.contact.email}
              />
            )}
            {opp.stage === "Lost" && (
              <div
                className={cn(
                  "flex items-center gap-2 px-4 py-2 rounded-lg",
                  "bg-shade-f9fafb!",
                  "preserve-36",
                )}
              >
                <span
                  className={cn(
                    "text-sm font-semibold",
                    "text-muted!",
                    "preserve-1",
                  )}
                >
                  Lost — {opp.lostReason}
                </span>
              </div>
            )}
          </div>
        </div>
        <div className={cn("flex gap-0 mt-4", "preserve-109")}>
          {PipelineData3.map((t) => (
            <Button
              key={t}
              onClick={() => onTabChange(t)}
              className={cn(
                "px-5 py-2.5 text-sm font-semibold capitalize transition-colors",
                tab === t ? "text-brand!" : "text-shade-9ca3af!",
                "bg-transparent!",
                "preserve-110",
              )}
              style={{
                borderBottom: `2px solid ${
                  tab === t ? "var(--color-brand)" : "transparent"
                }`,
              }}
            >
              {t}
              {t === "communication" &&
                opp.emails.filter((e) => e.dir === "in").length > 0 && (
                  <span
                    className={cn(
                      "ml-1.5 text-xs font-bold w-4 h-4 rounded-full inline-flex items-center justify-center",
                      "bg-brand!",
                      "text-white!",
                      "preserve-111",
                    )}
                  >
                    {opp.emails.filter((e) => e.dir === "in").length}
                  </span>
                )}
            </Button>
          ))}
        </div>
      </div>
      <div className="flex-1 overflow-auto">
        <div className="max-w-5xl mx-auto px-6 py-6">
          {tab === "overview" && <OppOverviewTab opp={opp} />}
          {tab === "contacts" && (
            <OppContactsTab opp={opp} onCompose={onCompose} />
          )}
          {tab === "communication" && (
            <OppCommTab
              opp={opp}
              onCompose={onCompose}
              onMoveEngaged={onMoveEngaged}
            />
          )}
          {tab === "activity" && <OppActivityTab activity={opp.activity} />}
        </div>
      </div>
    </div>
  )
}
