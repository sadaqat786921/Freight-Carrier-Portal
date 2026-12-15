import { useState } from "react"
import ReportsView from "@/components/common/Reports/ReportsView"
import useReportsData from "@/hooks/useReportsData"
import { useAppSelector } from "@/hooks/store"
import NetworkReports, { type ReportKind } from "@/phase2/pages/NetworkReports"
import cn from "@/utils/cn"
import FounderReport from "@/phase2/pages/FounderReport"

type Kind = "founder" | "sales" | ReportKind

const ALL: [Kind, string][] = [
  ["founder", "Founder Overview"],
  ["sales", "Sales"],
  ["deliveries", "Deliveries"],
  ["carriers", "Carriers"],
  ["money", "Money"],
  ["ai", "AI"],
]

/** Which report tabs each role sees (see Settings › Users & Roles). */
const BY_ROLE: Record<string, Kind[]> = {
  "Data Analyst": ["sales", "deliveries", "carriers", "money", "ai"],
  Finance: ["money"],
  "AI Admin": ["ai"],
  "Operations Manager": ["deliveries", "carriers", "money", "ai"],
}

export default function Reports() {
  const data = useReportsData()
  const viewAs = useAppSelector((s) => s.ui.viewAs)
  const tabs = ALL.filter(([k]) => !BY_ROLE[viewAs] || BY_ROLE[viewAs].includes(k))
  const [kind, setKind] = useState<Kind>(tabs[0][0])
  return (
    <div className="flex flex-col bg-canvas">
      <div className="flex items-center gap-1 px-6 pt-5">
        {tabs.map(([k, label]) => (
          <button
            key={k}
            onClick={() => setKind(k)}
            className={cn(
              "rounded-lg px-4 py-2 text-sm font-semibold transition-colors",
              kind === k ? "bg-sidebar text-white" : "text-muted hover:bg-white hover:text-heading",
            )}
          >
            {label}
          </button>
        ))}
      </div>
      {kind === "founder" ? (
        <div className="pt-4"><FounderReport /></div>
      ) : kind === "sales" ? (
        <ReportsView data={data} />
      ) : (
        <div className="pt-4">
          <NetworkReports key={kind} kind={kind} readOnly={viewAs === "Data Analyst"} />
        </div>
      )}
    </div>
  )
}
