import { notify } from "@/components/ui/Toaster"
import {
  ReportsData3,
  ReportsData4,
  ReportsData5,
  ReportsData6,
} from "@/mock/Reports"
import cn from "@/utils/cn"
import {
  Download as LucideDownload,
  X as LucideX,
  ArrowLeft as LucideArrowLeft,
} from "lucide-react"
import Button from "@/components/ui/Button"
import NativeSelect from "@/components/ui/NativeSelect"
import Text from "@/components/ui/Text"
import useLeadType from "@/hooks/useLeadType"
import { useState } from "react"
import LeadTypeTabs from "@/components/common/LeadTypeTabs"
import type { DatePreset, FilterChip } from "@/types/Reports"
import {
  getSlice,
  mergeDS,
  toTransportationDS,
  sum,
  pct,
  avgRate,
} from "@/utils/Reports"
import ChartCard from "@/components/common/Reports/ChartCard"
import BarChart from "@/components/common/Reports/BarChart"
import LineChart from "@/components/common/Reports/LineChart"
import MetricCard from "@/components/common/Reports/MetricCard"
import FilterDropdown from "@/components/common/Reports/FilterDropdown"
import type { ReportsData } from "@/types/ReportsData"
export default function ReportsView({ data }: {} & { data: ReportsData }) {
  const {
    BASE_12,
    ROUTE_DATA,
    INDUSTRY_DATA,
    MONTH_LABELS,
    WEEK_LABELS,
    DATE_PRESETS,
  } = data

  const [leadType, setLeadType] = useLeadType()
  const [route, setRoute] = useState<string | null>(null)
  const [industry, setIndustry] = useState<string | null>(null)
  const [datePreset, setDatePreset] = useState<DatePreset>("quarter")
  const [exportModal, setExportModal] = useState(false)
  const [exportFormat, setExportFormat] = useState("CSV")
  const [exportRange, setExportRange] = useState<DatePreset>(datePreset)

  // Resolve dataset
  let ds = leadType === "provider" ? toTransportationDS(BASE_12) : BASE_12
  if (route && ROUTE_DATA[route]) {
    const routeData =
      leadType === "provider"
        ? toTransportationDS(ROUTE_DATA[route])
        : ROUTE_DATA[route]
    ds = mergeDS(ds, routeData)
  }
  if (industry && INDUSTRY_DATA[industry]) {
    const industryData =
      leadType === "provider"
        ? toTransportationDS(INDUSTRY_DATA[industry])
        : INDUSTRY_DATA[industry]
    ds = mergeDS(ds, industryData)
  }

  const sliced = getSlice(ds, datePreset)

  const activeChips: FilterChip[] = []
  if (route)
    activeChips.push({
      key: "route",
      label: `Route: ${route}`,
      clear: () => setRoute(null),
    })
  if (industry)
    activeChips.push({
      key: "industry",
      label: `Industry: ${industry}`,
      clear: () => setIndustry(null),
    })

  const clearAll = () => {
    setRoute(null)
    setIndustry(null)
  }

  const noData = sum(sliced.leads) === 0

  // Trend vs previous period
  const half = Math.ceil(sliced.leads.length / 2)
  const leadTrend = pct(sliced.leads.slice(half), sliced.leads.slice(0, half))
  const emailTrend = pct(
    sliced.emails.slice(half),
    sliced.emails.slice(0, half),
  )
  const dealTrend = pct(sliced.deals.slice(half), sliced.deals.slice(0, half))
  const rrNow = parseFloat(avgRate(sliced.replyRate.slice(half)))
  const rrPrev = parseFloat(avgRate(sliced.replyRate.slice(0, half)))
  const rrDiff = (rrNow - rrPrev).toFixed(1)
  const rrTrend = {
    label: `${parseFloat(rrDiff) >= 0 ? "+" : ""}${rrDiff}pp`,
    up: parseFloat(rrDiff) >= 0,
  }

  return (
    <div className={cn("bg-canvas!", "preserve-124")}>
      {/* Sticky filter bar */}
      <div className={cn("sticky top-0 z-10 px-6 pt-5 pb-3", "bg-canvas!")}>
        <LeadTypeTabs
          value={leadType}
          onChange={setLeadType}
          labels={ReportsData3}
          ariaLabel="Report type"
          className="mb-5"
        />
        <div className="flex items-center gap-2 flex-wrap">
          <FilterDropdown
            label="Route"
            value={route}
            options={ReportsData4}
            onChange={setRoute}
          />
          <FilterDropdown
            label="Industry"
            value={industry}
            options={ReportsData5}
            onChange={setIndustry}
          />

          {/* Date presets */}
          <div
            className={cn(
              "flex items-center gap-1 rounded-lg p-0.5",
              "bg-white!",
              "preserve-21",
            )}
          >
            {DATE_PRESETS.map((p) => (
              <Button
                key={p.id}
                onClick={() => setDatePreset(p.id)}
                className={cn(
                  "px-3 py-1.5 rounded-md text-xs font-semibold transition-all",
                  datePreset === p.id ? "bg-brand!" : "bg-transparent!",
                  datePreset === p.id ? "text-white!" : "text-muted!",
                  "preserve-120",
                )}
              >
                {p.label}
              </Button>
            ))}
          </div>

          <Button
            onClick={() => setExportModal(true)}
            className={cn(
              "ml-auto flex items-center gap-2 px-4 py-2 text-sm font-bold rounded-lg",
              "bg-brand!",
              "text-white!",
              "preserve-1",
            )}
          >
            <LucideDownload
              width="13"
              height="13"
              color="white"
              strokeWidth={1.7}
            />
            Export
          </Button>
        </div>

        {/* Active filter chips */}
        {activeChips.length > 0 && (
          <div className="flex items-center gap-2 mt-2 flex-wrap">
            {activeChips.map((chip) => (
              <div
                key={chip.key}
                className={cn(
                  "flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold",
                  "bg-shade-eef2ff!",
                  "text-brand!",
                  "preserve-1",
                )}
              >
                {chip.label}
                <Button
                  onClick={chip.clear}
                  className={cn("text-brand!", "preserve-125")}
                >
                  <LucideX width="12" height="12" strokeWidth={1.7} />
                </Button>
              </div>
            ))}
            <Button
              onClick={clearAll}
              className={cn(
                "text-xs font-semibold",
                "text-shade-9ca3af!",
                "preserve-126",
              )}
            >
              Clear all
            </Button>
          </div>
        )}
      </div>

      <div className="px-6 pb-6">
        {noData ? (
          /* Empty state */
          <div
            className={cn(
              "rounded-2xl p-16 flex flex-col items-center justify-center text-center",
              "bg-white!",
              "preserve-21",
            )}
          >
            <div
              className={cn(
                "w-12 h-12 rounded-2xl flex items-center justify-center mb-4",
                "bg-neutral-bg!",
              )}
            >
              <LucideArrowLeft
                width="22"
                height="22"
                color="var(--color-shade-9ca3af)"
                strokeWidth={1.7}
              />
            </div>
            <Text
              className={cn(
                "text-base font-bold mb-2",
                "text-heading!",
                "preserve-1",
              )}
            >
              No results for these filters
            </Text>
            <Text
              className={cn("text-sm mb-5", "text-shade-9ca3af!", "preserve-1")}
            >
              Try adjusting your filters or selecting a wider date range.
            </Text>
            <Button
              onClick={clearAll}
              className={cn(
                "px-4 py-2 text-sm font-bold rounded-lg",
                "bg-brand!",
                "text-white!",
                "preserve-1",
              )}
            >
              Clear filters
            </Button>
          </div>
        ) : (
          <>
            {/* Metric cards */}
            <div className="grid grid-cols-4 gap-4 mb-4">
              <MetricCard
                label={
                  leadType === "provider"
                    ? "Transporter Leads Found"
                    : "Leads Found"
                }
                value={String(sum(sliced.leads))}
                trend={
                  leadTrend
                    ? { label: leadTrend.label, up: leadTrend.val >= 0 }
                    : null
                }
              />
              <MetricCard
                label="Emails Sent"
                value={String(sum(sliced.emails))}
                trend={
                  emailTrend
                    ? { label: emailTrend.label, up: emailTrend.val >= 0 }
                    : null
                }
              />
              <MetricCard
                label="Reply Rate"
                value={`${avgRate(sliced.replyRate)}%`}
                trend={rrTrend}
              />
              <MetricCard
                label={
                  leadType === "provider"
                    ? "Transport Onboarded"
                    : "Deals Closed"
                }
                value={String(sum(sliced.deals))}
                trend={
                  dealTrend
                    ? { label: dealTrend.label, up: dealTrend.val >= 0 }
                    : null
                }
              />
            </div>

            {/* Charts */}
            <div className="grid grid-cols-2 gap-4">
              <ChartCard
                title={
                  leadType === "provider"
                    ? "Transporter Leads Found"
                    : "Leads Found"
                }
                trend={
                  leadTrend
                    ? { label: leadTrend.label, up: leadTrend.val >= 0 }
                    : null
                }
              >
                <BarChart
                  data={sliced.leads}
                  labels={sliced.labels}
                  color="var(--color-brand)"
                />
              </ChartCard>

              <ChartCard
                title="Emails Sent"
                trend={
                  emailTrend
                    ? { label: emailTrend.label, up: emailTrend.val >= 0 }
                    : null
                }
              >
                <BarChart
                  data={sliced.emails}
                  labels={sliced.labels}
                  color="var(--color-brand)"
                  formatter={(v) => `${v}`}
                />
              </ChartCard>

              <ChartCard title="Reply Rate Trend" trend={rrTrend}>
                <LineChart
                  data={sliced.replyRate}
                  labels={sliced.labels}
                  formatter={(v) => `${v}%`}
                />
              </ChartCard>

              <ChartCard
                title={
                  leadType === "provider"
                    ? "Transport Onboarded"
                    : "Deals Closed"
                }
                trend={
                  dealTrend
                    ? { label: dealTrend.label, up: dealTrend.val >= 0 }
                    : null
                }
              >
                <BarChart
                  data={sliced.deals}
                  labels={sliced.labels}
                  color="var(--color-brand)"
                />
              </ChartCard>
            </div>
          </>
        )}
      </div>

      {/* Export modal */}
      {exportModal && (
        <div
          className={cn(
            "modal-backdrop fixed inset-0 flex items-center justify-center z-50",
            "preserve-63",
          )}
          onClick={(e) => {
            if (e.target === e.currentTarget) setExportModal(false)
          }}
        >
          <div
            className={cn("modal-panel w-[400px] rounded-2xl p-6", "bg-white!")}
          >
            <Text
              className={cn(
                "font-bold text-base mb-4",
                "text-heading!",
                "preserve-1",
              )}
            >
              Export Report
            </Text>
            <div className="mb-4">
              <label
                className={cn(
                  "text-xs font-bold block mb-2",
                  "text-body!",
                  "preserve-104",
                )}
              >
                FORMAT
              </label>
              <div className="flex gap-2">
                {ReportsData6.map((fmt) => (
                  <Button
                    key={fmt}
                    onClick={() => setExportFormat(fmt)}
                    className={cn(
                      "flex-1 py-2.5 text-sm font-semibold rounded-xl",
                      exportFormat === fmt ? "text-brand!" : "text-muted!",
                      exportFormat === fmt ? "bg-shade-eef2ff!" : "bg-neutral-bg!",
                      "preserve-127",
                    )}
                  >
                    {fmt}
                  </Button>
                ))}
              </div>
            </div>
            <div className="mb-5">
              <label
                className={cn(
                  "text-xs font-bold block mb-2",
                  "text-body!",
                  "preserve-104",
                )}
              >
                DATE RANGE
              </label>
              <NativeSelect
                value={exportRange}
                onChange={(e) => setExportRange(e.target.value as DatePreset)}
                className={cn(
                  "w-full px-3.5 py-2.5 text-sm rounded-lg outline-none",
                  "text-heading!",
                  "preserve-128",
                )}
              >
                {DATE_PRESETS.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.label}
                  </option>
                ))}
              </NativeSelect>
            </div>
            <div className="flex gap-2">
              <Button
                onClick={() => {
                  const out = getSlice(ds, exportRange)
                  setExportModal(false)
                  if (exportFormat === "PDF") {
                    window.setTimeout(() => window.print(), 100)
                    return
                  }
                  const rows = [
                    ["Period", "Leads", "Emails sent", "Reply rate %", leadType === "provider" ? "Onboarded" : "Deals closed"],
                    ...out.labels.map((l, i) => [l, out.leads[i], out.emails[i], out.replyRate[i], out.deals[i]]),
                  ]
                  const blob = new Blob([rows.map((r) => r.join(",")).join("\n")], { type: "text/csv" })
                  const a = document.createElement("a")
                  a.href = URL.createObjectURL(blob)
                  a.download = `extria-report-${exportRange}.csv`
                  a.click()
                  URL.revokeObjectURL(a.href)
                  notify("Report downloaded")
                }}
                className={cn(
                  "flex-1 py-2.5 text-sm font-bold rounded-lg",
                  "bg-brand!",
                  "text-white!",
                  "preserve-1",
                )}
              >
                Download
              </Button>
              <Button
                onClick={() => setExportModal(false)}
                className={cn(
                  "px-4 py-2.5 text-sm font-semibold rounded-lg",
                  "text-muted!",
                  "preserve-7",
                )}
              >
                Cancel
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
