import useDataState from "@/hooks/useDataState"

import useLeadType from "@/hooks/useLeadType"
import { useState } from "react"

import ProviderPipeline from "@/pages/provider/Pipeline"
import type { PView, DTab, EmailMsg, Opp } from "@/types/Pipeline"
import KanbanBoard from "@/components/common/Pipeline/KanbanBoard"
import OpportunityDetail from "@/components/common/Pipeline/OpportunityDetail"
import ComposeEmail from "@/components/common/Pipeline/ComposeEmail"
import ComposeQuote from "@/components/common/Pipeline/ComposeQuote"
import WonModal from "@/components/common/Pipeline/WonModal"
import LostModal from "@/components/common/Pipeline/LostModal"
import type { PipelineData } from "@/types/PipelineData"
export default function PipelineView({ data }: {} & { data: PipelineData }) {
  const { STAGES, SM, initOpps, ACTIVE_STAGES } = data

  const [leadType, setLeadType] = useLeadType()
  const [opps, setOpps] = useDataState<Opp[]>(initOpps)
  const [view, setView] = useState<PView>("kanban")
  const [sel, setSel] = useState<Opp | null>(null)
  const [tab, setTab] = useState<DTab>("overview")
  const [lostModal, setLostModal] = useState(false)
  const [wonModal, setWonModal] = useState(false)

  const now = () =>
    new Date().toLocaleTimeString("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
    })

  const openDetail = (opp: Opp) => {
    setSel(opp)
    setTab("overview")
    setView("detail")
  }
  const goKanban = () => {
    setView("kanban")
    setSel(null)
  }

  const updateOpp = (updated: Opp) => {
    setOpps((p) => p.map((o) => (o.id === updated.id ? updated : o)))
    setSel(updated)
  }

  const sendEmail = (subject: string, body: string) => {
    if (!sel) return
    const wasNew = sel.stage === "New Opportunity"
    const msg: EmailMsg = {
      id: Date.now(),
      from: "Ahmed Hassan",
      fromEmail: "ahmed@extria.com",
      date: "09 Sep 2026",
      time: now(),
      subject,
      body,
      dir: "out",
      status: "sent",
    }
    updateOpp({
      ...sel,
      stage: wasNew ? "Contacted" : sel.stage,
      emails: [...sel.emails, msg],
      lastActivity: "Email sent just now",
      nextAction: "Wait for response",
      activity: [
        ...sel.activity,
        {
          date: "09 Sep 2026",
          time: now(),
          action: `Email sent: "${subject}"`,
          by: "Ahmed Hassan",
          type: "email",
        },
        ...(wasNew
          ? [
              {
                date: "09 Sep 2026",
                time: now(),
                action: "Stage changed: New Opportunity → Contacted",
                by: "System",
                type: "stage" as const,
              },
            ]
          : []),
      ],
    })
    setTab("communication")
    setView("detail")
  }

  const sendQuote = (subject: string, body: string, value: string) => {
    if (!sel) return
    const msg: EmailMsg = {
      id: Date.now(),
      from: "Ahmed Hassan",
      fromEmail: "ahmed@extria.com",
      date: "09 Sep 2026",
      time: now(),
      subject,
      body,
      dir: "out",
      status: "sent",
    }
    updateOpp({
      ...sel,
      stage: "Quote / Proposal",
      value,
      emails: [...sel.emails, msg],
      lastActivity: "Quote sent just now",
      nextAction: "Await customer response",
      activity: [
        ...sel.activity,
        {
          date: "09 Sep 2026",
          time: now(),
          action: `Quote sent: "${subject}" — ${value}`,
          by: "Ahmed Hassan",
          type: "quote",
        },
        {
          date: "09 Sep 2026",
          time: now(),
          action: "Stage changed: Engaged → Quote / Proposal",
          by: "System",
          type: "stage",
        },
      ],
    })
    setTab("communication")
    setView("detail")
  }

  const markWon = () => {
    if (!sel) return
    updateOpp({
      ...sel,
      stage: "Won",
      lastActivity: "Won today",
      nextAction: "Invite to the Customer Portal",
      activity: [
        ...sel.activity,
        {
          date: "09 Sep 2026",
          time: now(),
          action: `Opportunity marked Won${sel.value ? ` — ${sel.value}` : ""}`,
          by: "Ahmed Hassan",
          type: "won",
        },
      ],
    })
    setWonModal(false)
  }

  const markLost = (reason: string, notes: string) => {
    if (!sel) return
    updateOpp({
      ...sel,
      stage: "Lost",
      lostReason: reason,
      lostNotes: notes,
      lastActivity: `Lost — ${reason}`,
      nextAction: "None · reason saved, check again in 6 months",
      activity: [
        ...sel.activity,
        {
          date: "09 Sep 2026",
          time: now(),
          action: `Opportunity marked Lost — ${reason}`,
          by: "Ahmed Hassan",
          type: "lost",
        },
      ],
    })
    setLostModal(false)
  }

  const moveToEngaged = () => {
    if (!sel) return
    updateOpp({
      ...sel,
      stage: "Engaged",
      lastActivity: "Moved to Engaged",
      nextAction: "Prepare quote",
      activity: [
        ...sel.activity,
        {
          date: "09 Sep 2026",
          time: now(),
          action:
            "Stage changed: Contacted → Engaged (positive reply confirmed)",
          by: "Ahmed Hassan",
          type: "stage",
        },
      ],
    })
  }

  if (leadType === "provider")
    return <ProviderPipeline onLeadTypeChange={setLeadType} />

  if (view === "email" && sel)
    return (
      <ComposeEmail
        opp={sel}
        onBack={() => setView("detail")}
        onSend={sendEmail}
      />
    )
  if (view === "quote" && sel)
    return (
      <ComposeQuote
        opp={sel}
        onBack={() => setView("detail")}
        onSend={sendQuote}
      />
    )
  if (view === "detail" && sel)
    return (
      <>
        <OpportunityDetail
          opp={sel}
          tab={tab}
          onTabChange={setTab}
          onBack={goKanban}
          onCompose={() => setView("email")}
          onComposeQuote={() => setView("quote")}
          onMarkWon={() => setWonModal(true)}
          onMarkLost={() => setLostModal(true)}
          onMoveEngaged={moveToEngaged}
          onLeadTypeChange={setLeadType}
        />
        {wonModal && (
          <WonModal
            opp={sel}
            onConfirm={markWon}
            onClose={() => setWonModal(false)}
          />
        )}
        {lostModal && (
          <LostModal
            opp={sel}
            onConfirm={markLost}
            onClose={() => setLostModal(false)}
          />
        )}
      </>
    )
  return (
    <KanbanBoard
      opps={opps}
      onOpen={openDetail}
      onLeadTypeChange={setLeadType}
    />
  )
}
