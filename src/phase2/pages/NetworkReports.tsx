import { useNavigate } from "react-router"
import { useState } from "react"
import { CalendarClock, Download, Flag, ShieldCheck } from "lucide-react"
import Text from "@/components/ui/Text"
import ChartCard from "@/components/common/Reports/ChartCard"
import BarChart from "@/components/common/Reports/BarChart"
import LineChart from "@/components/common/Reports/LineChart"
import MetricCard from "@/components/common/Reports/MetricCard"
import { Btn, Field, Modal, inputCls, useToast } from "@/phase2/ui"

export type ReportKind = "deliveries" | "carriers" | "money" | "ai"

const WEEKS = ["W40", "W41", "W42", "W43", "W44", "W45", "W46", "W47"]
const MONTHS = ["Jun", "Jul", "Aug", "Sep", "Oct", "Nov"]

type Chart = { title: string; type: "bar" | "line"; data: number[]; labels: string[]; fmt?: (v: number) => string; color?: string; quality: "Good" | "Partial"; note?: string }
type Def = { metrics: [string, string, string, boolean][]; charts: Chart[]; table: { head: string[]; rows: string[][] } }

const defs: Record<ReportKind, Def> = {
  deliveries: {
    metrics: [["Deliveries", "412", "+12%", true], ["On time", "95%", "+3pp", true], ["Problems", "9", "-4", true], ["Avg. delay when late", "22 min", "-6 min", true]],
    charts: [
      { title: "Deliveries per week", type: "bar", data: [38, 41, 44, 49, 52, 55, 61, 72], labels: WEEKS, quality: "Good" },
      { title: "On-time rate", type: "line", data: [89, 90, 92, 91, 93, 94, 94, 95], labels: WEEKS, fmt: (v) => `${v}%`, quality: "Good" },
      { title: "Problems by week", type: "bar", data: [3, 2, 4, 2, 1, 2, 1, 1], labels: WEEKS, color: "var(--color-danger)", quality: "Good" },
      { title: "Average documents check time (min)", type: "line", data: [14, 12, 11, 9, 8, 7, 6, 6], labels: WEEKS, quality: "Partial", note: "2 weeks missing timing data" },
    ],
    table: { head: ["Route", "Deliveries", "On time", "Problems"], rows: [["Barcelona → Lyon", "64", "97%", "1"], ["Valencia → Milan", "41", "93%", "2"], ["Madrid → Paris", "38", "95%", "1"], ["Seville → Paris", "22", "91%", "2"]] },
  },
  carriers: {
    metrics: [["Active carriers", "4", "+1", true], ["Avg. report card", "88", "+2", true], ["Offers accepted", "88%", "+4pp", true], ["Avg. carrier rating", "4.7", "+0.1", true]],
    charts: [
      { title: "Average report card score", type: "line", data: [82, 83, 85, 86, 87, 88], labels: MONTHS, quality: "Good" },
      { title: "Offers accepted (%)", type: "bar", data: [79, 81, 84, 85, 86, 88], labels: MONTHS, fmt: (v) => `${v}%`, quality: "Good" },
      { title: "Missed offers", type: "bar", data: [9, 7, 8, 5, 4, 3], labels: MONTHS, color: "var(--color-warning)", quality: "Good" },
      { title: "Branded vans (km driven, thousands)", type: "line", data: [12, 15, 19, 22, 26, 28], labels: MONTHS, quality: "Good" },
    ],
    table: { head: ["Carrier", "Score", "On time", "Rating"], rows: [["Iberia Express Cargo", "94", "96%", "4.8"], ["Lyon Rapide Transport", "90", "94%", "4.7"], ["TransEuropa Logistics", "88", "92%", "4.6"], ["Pyrenees Freight", "71", "81%", "4.1"]] },
  },
  money: {
    metrics: [["Revenue", "€184k", "+14%", true], ["Paid to carriers", "€131k", "+11%", true], ["Gross margin", "28.8%", "+1.9pp", true], ["Overdue invoices", "€12.4k", "+€3.1k", false]],
    charts: [
      { title: "Revenue per month (€k)", type: "bar", data: [118, 126, 139, 151, 162, 184], labels: MONTHS, fmt: (v) => `€${v}k`, quality: "Good" },
      { title: "Gross margin (%)", type: "line", data: [25.1, 25.9, 26.4, 27.2, 26.9, 28.8], labels: MONTHS, fmt: (v) => `${v}%`, quality: "Good" },
      { title: "Carrier payouts (€k)", type: "bar", data: [88, 94, 102, 109, 117, 131], labels: MONTHS, color: "var(--color-purple)", fmt: (v) => `€${v}k`, quality: "Good" },
      { title: "Partner bonuses (€)", type: "bar", data: [420, 610, 780, 900, 1056, 1109], labels: MONTHS, color: "var(--color-success)", fmt: (v) => `€${v}`, quality: "Partial", note: "GPS kilometres for June are estimated" },
    ],
    table: { head: ["Customer", "Revenue", "Margin", "Overdue"], rows: [["Iberia Pharma Labs", "€48.6k", "31%", "€0"], ["Valencia Fresh Foods", "€41.2k", "24%", "€12.4k"], ["Barcelona Tech Distribution", "€29.8k", "29%", "€0"], ["Andalucía Olive Co.", "€18.1k", "27%", "€0"]] },
  },
  ai: {
    metrics: [["AI cost per delivery", "€0.38", "-€0.04", true], ["Carrier picks accepted", "86%", "+5pp", true], ["Arrival time accuracy", "±11 min", "-3 min", true], ["Calls handed to a person", "14%", "-2pp", true]],
    charts: [
      { title: "AI first choice accepted by dispatchers (%)", type: "line", data: [71, 74, 78, 81, 84, 86], labels: MONTHS, fmt: (v) => `${v}%`, quality: "Good" },
      { title: "AI cost per month (€)", type: "bar", data: [62, 71, 88, 104, 131, 156], labels: MONTHS, fmt: (v) => `€${v}`, quality: "Good" },
      { title: "Delay warnings that were right (%)", type: "line", data: [68, 72, 75, 79, 82, 85], labels: MONTHS, fmt: (v) => `${v}%`, quality: "Good" },
      { title: "Wrong answers reported by users", type: "bar", data: [21, 18, 14, 12, 9, 7], labels: MONTHS, color: "var(--color-danger)", quality: "Good" },
    ],
    table: { head: ["AI job", "Version", "Accuracy", "Cost / month"], rows: [["Carrier matching", "v3", "86%", "€41"], ["Arrival times", "v5", "±11 min", "€22"], ["Phone calls", "v2", "86% solved", "€58"], ["Translation", "v4", "98%", "€19"]] },
  },
}

export default function NetworkReports({ kind, readOnly }: { kind: ReportKind; readOnly?: boolean }) {
  const d = defs[kind]
  const go = useNavigate()
  const drill: Record<ReportKind, string> = { deliveries: "/deliveries", carriers: "/carriers", money: "/payments", ai: "/settings?section=ai" }
  const [range, setRange] = useState("Last 6 months")
  const [country, setCountry] = useState("All countries")
  const [flagged, setFlagged] = useState<string[]>([])
  const [schedule, setSchedule] = useState(false)
  const [freq, setFreq] = useState("Weekly")
  const [toast, show] = useToast()
  const sel = "h-9 rounded-lg border border-border bg-white px-3 text-sm font-medium text-body"
  const scale = country === "All countries" ? 1 : country === "Spain" ? 0.62 : 0.38

  return (
    <div className="flex flex-col gap-4 px-6 pb-6">
      <div className="flex flex-wrap items-center gap-2">
        <select aria-label="Date range" className={sel} value={range} onChange={(e) => setRange(e.target.value)}>
          <option>Last 6 months</option><option>Last 8 weeks</option><option>This quarter</option>
        </select>
        <select aria-label="Country" className={sel} value={country} onChange={(e) => setCountry(e.target.value)}>
          <option>All countries</option><option>Spain</option><option>France</option>
        </select>
        <select aria-label="Customer" className={sel} defaultValue="All customers" onChange={() => show("Filter applied")}>
          <option>All customers</option><option>Iberia Pharma Labs</option><option>Valencia Fresh Foods</option>
        </select>
        <select aria-label="Carrier" className={sel} defaultValue="All carriers" onChange={() => show("Filter applied")}>
          <option>All carriers</option><option>Iberia Express Cargo</option><option>Lyon Rapide Transport</option>
        </select>
        <div className="ml-auto flex gap-2">
          <Btn kind="outline" icon={<CalendarClock size={14} />} onClick={() => setSchedule(true)}>Schedule</Btn>
          <Btn icon={<Download size={14} />} onClick={() => show(`Exported to Excel: ${kind}_report.xlsx${readOnly ? " (personal data hidden)" : ""}`)}>Export to Excel</Btn>
        </div>
      </div>
      {readOnly && (
        <div className="rounded-xl border border-shade-bfdbfe bg-shade-f5f8ff px-4 py-2.5 text-sm text-brand">
          View and export only. Click a number to see the records behind it. You can flag odd data, but you cannot change it.
        </div>
      )}

      <div className="grid grid-cols-4 gap-4">
        {d.metrics.map(([l, v, t, up]) => (
          <button key={l} type="button" title="See the records behind this number" onClick={() => go(drill[kind])} className="rounded-2xl text-left transition hover:ring-2 hover:ring-brand/30">
            <MetricCard label={l} value={v} trend={{ label: t, up }} />
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-4">
        {d.charts.map((c) => {
          const data = c.data.map((v) => Math.round(v * (c.fmt || c.type === "line" ? 1 : scale) * 10) / 10)
          return (
            <ChartCard key={c.title} title={c.title} trend={null}>
              {c.type === "bar" ? (
                <BarChart data={data} labels={c.labels} color={c.color} formatter={c.fmt} />
              ) : (
                <LineChart data={data} labels={c.labels} formatter={c.fmt} />
              )}
              <div className="mt-3 flex items-center justify-between border-t border-neutral-bg pt-3">
                <span className={c.quality === "Good" ? "inline-flex items-center gap-1.5 text-xs font-semibold text-success" : "inline-flex items-center gap-1.5 text-xs font-semibold text-shade-b45309"}>
                  <ShieldCheck size={13} /> Data quality: {c.quality}{c.note ? ` · ${c.note}` : ""}
                </span>
                {flagged.includes(c.title) ? (
                  <span className="text-xs font-semibold text-muted">Flagged for review</span>
                ) : (
                  <button onClick={() => { setFlagged([...flagged, c.title]); show("Thanks. The data team will check it.") }} className="inline-flex items-center gap-1 text-xs font-semibold text-muted hover:text-danger">
                    <Flag size={12} /> Flag odd data
                  </button>
                )}
              </div>
            </ChartCard>
          )
        })}
      </div>

      <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
        <table className="w-full">
          <thead>
            <tr className="border-b border-neutral-bg">
              {d.table.head.map((h) => <th key={h} className="px-5 py-3 text-left text-[11px] font-semibold uppercase tracking-wide text-shade-9ca3af">{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {d.table.rows.map((r) => (
              <tr key={r[0]} className="border-b border-neutral-bg last:border-0">
                {r.map((c, i) => <td key={i} className={i === 0 ? "px-5 py-3.5 text-sm font-semibold text-heading" : "px-5 py-3.5 text-sm text-body"}>{c}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {schedule && (
        <Modal title="Schedule this report" sub="We email it as an Excel file." onClose={() => setSchedule(false)}
          footer={<><Btn kind="outline" onClick={() => setSchedule(false)}>Cancel</Btn><Btn onClick={() => { setSchedule(false); show(`Scheduled ${freq.toLowerCase()}. The first email goes out tomorrow 07:00.`) }}>Save Schedule</Btn></>}>
          <div className="flex flex-col gap-3">
            <Field label="How often">
              <select className={inputCls} value={freq} onChange={(e) => setFreq(e.target.value)}><option>Daily</option><option>Weekly</option><option>Monthly</option></select>
            </Field>
            <Field label="Send to"><input className={inputCls} defaultValue="albert@extria.com" /></Field>
            <Text className="text-xs text-muted">Personal data is hidden where it is not needed.</Text>
          </div>
        </Modal>
      )}
      {toast}
    </div>
  )
}
