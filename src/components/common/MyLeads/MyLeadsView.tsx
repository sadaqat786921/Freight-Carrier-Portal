import { useNavigate } from "react-router"
import useDataState from "@/hooks/useDataState"
import { notify } from "@/components/ui/Toaster"
import { MyLeadsData3, MyLeadsData4 } from "@/mock/MyLeads"
import cn from "@/utils/cn"
import { ArrowLeft as LucideArrowLeft } from "lucide-react"
import Button from "@/components/ui/Button"
import InputControl from "@/components/ui/InputControl"
import Table from "@/components/ui/Table"
import Text from "@/components/ui/Text"
import useLeadType from "@/hooks/useLeadType"
import { useState } from "react"
import Pill from "@/components/ui/Badge"
import LeadTypeTabs from "@/components/common/LeadTypeTabs"
import ProviderMyLeads from "@/pages/provider/MyLeads"
import type { Lead, SlideTab } from "@/types/MyLeads"
import Checkbox from "@/components/ui/Checkbox"
import LeadDetailScreen from "@/components/common/MyLeads/LeadDetailScreen"
import PushToPipelineModal from "@/components/common/MyLeads/PushToPipelineModal"
import ManualReviewModal from "@/components/common/MyLeads/ManualReviewModal"
import CorrectDataModal from "@/components/common/MyLeads/CorrectDataModal"
import type { MyLeadsData } from "@/types/MyLeadsData"
export default function MyLeadsView({ data }: {} & { data: MyLeadsData }) {
  const { leads, contacts_by_lead, evidence_by_lead } = data

  const [leadType, setLeadType] = useLeadType()
  const [search, setSearch] = useState("")
  const [filterStatus, setFilterStatus] = useState<string>("all")
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null)
  const [activeTab, setActiveTab] = useState<SlideTab>("overview")
  const [manualReviewModal, setManualReviewModal] = useState<Lead | null>(null)
  const [correctDataModal, setCorrectDataModal] = useState(false)
  const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set())
  const [pushModal, setPushModal] = useState(false)

  const navigate = useNavigate()
  const [leadList, setLeadList] = useDataState(leads)
  const setStatus = (lead: Lead, status: Lead["status"]) => {
    setLeadList((all) => all.map((l) => (l.id === lead.id ? { ...l, status } : l)))
    setSelectedLead({ ...lead, status })
  }

  const filtered = leadList.filter((l) => {
    const matchSearch =
      !search ||
      l.company.toLowerCase().includes(search.toLowerCase()) ||
      l.industry.toLowerCase().includes(search.toLowerCase())
    const matchStatus = filterStatus === "all" || l.status === filterStatus
    return matchSearch && matchStatus
  })

  const statusVariant = (s: string) =>
    s === "Qualified"
      ? "success"
      : s === "Pending Review"
        ? "warning"
        : "danger"

  const toggleSelect = (id: number) => {
    setSelectedIds((prev) => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })
  }

  const allFilteredSelected =
    filtered.length > 0 && filtered.every((l) => selectedIds.has(l.id))
  const toggleSelectAll = () => {
    if (allFilteredSelected) {
      setSelectedIds((prev) => {
        const next = new Set(prev)
        filtered.forEach((l) => next.delete(l.id))
        return next
      })
    } else {
      setSelectedIds((prev) => {
        const next = new Set(prev)
        filtered.forEach((l) => next.add(l.id))
        return next
      })
    }
  }

  const eligibleSelected = filtered.filter(
    (l) => selectedIds.has(l.id) && l.status === "Qualified",
  )

  if (leadType === "provider") {
    return <ProviderMyLeads onLeadTypeChange={setLeadType} />
  }

  if (selectedLead) {
    return (
      <LeadDetailScreen
        lead={selectedLead}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onBack={() => setSelectedLead(null)}
        onReview={() => setManualReviewModal(selectedLead)}
        manualReviewModal={manualReviewModal}
        setManualReviewModal={setManualReviewModal}
        correctDataModal={correctDataModal}
        setCorrectDataModal={setCorrectDataModal}
        onLeadTypeChange={setLeadType}
        onReject={() => {
          setStatus(selectedLead, "Rejected")
          notify(`${selectedLead.company} rejected. This is saved in the lead history.`)
        }}
        onApprove={() => {
          setStatus(selectedLead, "Qualified")
          notify(`${selectedLead.company} approved and added to the Pipeline`)
          navigate("/pipeline")
        }}
      />
    )
  }

  return (
    <div className="flex flex-col h-full overflow-auto p-6">
      <LeadTypeTabs value={leadType} onChange={setLeadType} className="mb-5" />
      {/* Filter bar */}
      <div className="flex items-center gap-3 mb-5">
        <div
          className={cn(
            "flex items-center gap-[10px] flex-1 max-w-xs",
            "bg-neutral-bg!",
            "preserve-68",
          )}
        >
          <LucideArrowLeft
            width="14"
            height="14"
            strokeWidth={1.7}
            className={cn("text-shade-9ca3af!", "preserve-69")}
          />
          <InputControl
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search..."
            className={cn(
              "flex-1 min-w-0 outline-none bg-transparent",
              "text-heading!",
              "preserve-70",
            )}
          />
        </div>
        {MyLeadsData3.map((s) => (
          <Button
            key={s}
            onClick={() => setFilterStatus(s)}
            className={cn(
              "px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all",
              filterStatus === s ? "bg-brand-light!" : "bg-white!",
              filterStatus === s ? "text-brand!" : "text-muted!",
              "preserve-1",
            )}
            style={{
              border: `1.5px solid ${
                filterStatus === s
                  ? "var(--color-brand)"
                  : "var(--color-border)"
              }`,
            }}
          >
            {s === "all" ? "All Leads" : s}
          </Button>
        ))}
        <Text className={cn("text-sm ml-auto", "text-shade-9ca3af!")}>
          {filtered.length} leads
        </Text>
      </div>

      {/* Bulk action bar */}
      {selectedIds.size > 0 && (
        <div
          className={cn(
            "flex items-center gap-3 px-4 py-3 rounded-xl mb-4",
            "bg-shade-eff6ff!",
            "preserve-71",
          )}
        >
          <div
            className={cn(
              "w-7 h-7 rounded-lg flex items-center justify-center shrink-0",
              "bg-brand!",
            )}
          >
            <LucideArrowLeft
              width="13"
              height="13"
              color="white"
              strokeWidth={1.7}
            />
          </div>
          <Text
            className={cn(
              "text-sm font-semibold flex-1",
              "text-shade-1d4ed8!",
              "preserve-1",
            )}
          >
            {selectedIds.size} lead{selectedIds.size > 1 ? "s" : ""} selected
            {eligibleSelected.length < selectedIds.size && (
              <span className={cn("ml-2 font-normal", "text-muted!")}>
                · {eligibleSelected.length} eligible for pipeline
              </span>
            )}
          </Text>
          <Button
            onClick={() => setSelectedIds(new Set())}
            className={cn(
              "text-xs font-semibold px-3 py-1.5 rounded-lg",
              "text-muted!",
              "bg-white!",
              "preserve-7",
            )}
          >
            Clear
          </Button>
          <Button
            onClick={() => setPushModal(true)}
            className={cn(
              "flex items-center gap-2 text-sm font-bold px-4 py-2 rounded-lg",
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
            Push {selectedIds.size} Selected to Pipeline
          </Button>
        </div>
      )}

      {/* Table */}
      <div
        className={cn("rounded-2xl overflow-hidden", "bg-white!", "preserve-2")}
      >
        <Table className="w-full">
          <thead>
            <tr className={cn("preserve-10")}>
              <th className="px-4 py-3 w-10">
                <Checkbox
                  checked={allFilteredSelected}
                  indeterminate={selectedIds.size > 0 && !allFilteredSelected}
                  onChange={toggleSelectAll}
                />
              </th>
              {MyLeadsData4.map((h) => (
                <th
                  key={h}
                  className={cn(
                    "text-left px-4 py-3 text-xs font-semibold",
                    "text-shade-9ca3af!",
                    "preserve-11",
                  )}
                >
                  {h.toUpperCase()}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((lead, i) => {
              const isSelected = selectedIds.has(lead.id)
              return (
                <tr
                  key={lead.id}
                  className={cn(
                    "cursor-pointer transition-colors",
                    isSelected ? "bg-shade-f5f8ff" : "bg-transparent",
                  )}
                  style={{
                    borderBottom:
                      i < filtered.length - 1
                        ? "1px solid var(--color-shade-f9fafb)"
                        : "none",
                  }}
                  onClick={() => {
                    setSelectedLead(lead)
                    setActiveTab("overview")
                  }}
                  onMouseEnter={(e) => {
                    if (!isSelected)
                      (e.currentTarget as HTMLElement).style.background =
                        "var(--color-shade-fafbff)"
                  }}
                  onMouseLeave={(e) => {
                    if (!isSelected)
                      (e.currentTarget as HTMLElement).style.background =
                        "transparent"
                  }}
                >
                  <td
                    className="px-4 py-3.5"
                    onClick={(e) => {
                      e.stopPropagation()
                      toggleSelect(lead.id)
                    }}
                  >
                    <Checkbox
                      checked={isSelected}
                      onChange={() => toggleSelect(lead.id)}
                    />
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-3">
                      <div
                        className={cn(
                          "w-8 h-8 rounded-lg flex items-center justify-center shrink-0 text-xs font-bold",
                          "bg-brand-light!",
                          "text-brand!",
                          "preserve-1",
                        )}
                      >
                        {lead.company.slice(0, 2).toUpperCase()}
                      </div>
                      <div>
                        <Text
                          className={cn(
                            "text-sm font-semibold",
                            "text-heading!",
                            "preserve-1",
                          )}
                        >
                          {lead.company}
                        </Text>
                        <Text
                          className={cn("text-xs mt-0.5", "text-shade-9ca3af!")}
                        >
                          {lead.country}
                        </Text>
                      </div>
                    </div>
                  </td>
                  <td
                    className={cn(
                      "px-4 py-3.5 text-sm",
                      "text-body!",
                      "preserve-1",
                    )}
                  >
                    {lead.industry}
                  </td>
                  <td
                    className={cn(
                      "px-4 py-3.5 text-sm",
                      "text-body!",
                      "preserve-1",
                    )}
                  >
                    {lead.route}
                  </td>
                  <td
                    className={cn(
                      "px-4 py-3.5 text-sm",
                      "text-body!",
                      "preserve-1",
                    )}
                  >
                    {lead.size}
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-2">
                      <div
                        className={cn("w-16 h-1.5 rounded-full", "bg-canvas!")}
                      >
                        <div
                          className="h-1.5 rounded-full"
                          style={{
                            width: `${lead.score}%`,
                            background:
                              lead.score >= 70
                                ? "var(--color-brand)"
                                : lead.score >= 50
                                  ? "var(--color-warning)"
                                  : "var(--color-danger)",
                          }}
                        />
                      </div>
                      <span
                        className={cn(
                          "text-sm font-bold tabular",
                          "text-heading!",
                          "preserve-13",
                        )}
                      >
                        {lead.score}
                      </span>
                    </div>
                  </td>
                  <td
                    className={cn(
                      "px-4 py-3.5 text-sm tabular",
                      "text-body!",
                      "preserve-1",
                    )}
                  >
                    {lead.contacts}
                  </td>
                  <td className="px-4 py-3.5">
                    <Pill
                      variant={
                        statusVariant(
                          lead.status,
                        ) as "success" | "warning" | "danger"
                      }
                    >
                      {lead.status}
                    </Pill>
                  </td>
                  <td className="px-4 py-3.5">
                    {lead.status === "Pending Review" && (
                      <Button
                        onClick={(e) => {
                          e.stopPropagation()
                          setManualReviewModal(lead)
                        }}
                        className={cn(
                          "text-xs font-semibold px-2.5 py-1 rounded-lg",
                          "bg-warning-bg!",
                          "text-warning!",
                          "preserve-1",
                        )}
                      >
                        Review
                      </Button>
                    )}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </Table>
      </div>

      {/* Push to Pipeline confirmation modal */}
      {pushModal && (
        <PushToPipelineModal
          total={selectedIds.size}
          eligible={eligibleSelected.length}
          blocked={selectedIds.size - eligibleSelected.length}
          onConfirm={() => {
            notify(`${eligibleSelected.length} lead${eligibleSelected.length !== 1 ? "s" : ""} added to the Pipeline`)
            setPushModal(false)
            setSelectedIds(new Set())
          }}
          onClose={() => setPushModal(false)}
        />
      )}

      {/* Manual Review Modal (from list) */}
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
          lead={manualReviewModal}
          onClose={() => setCorrectDataModal(false)}
        />
      )}
    </div>
  )
}
