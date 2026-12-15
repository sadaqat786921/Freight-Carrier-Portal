import type { DatePreset, DS } from "@/types/Reports"
import { MONTH_LABELS, WEEK_LABELS } from "@/mock/Reports"
export function getSlice(ds: DS, preset: DatePreset) {
  if (preset === "last-7") {
    // Synthesise 7-day from last month's value
    const base = ds.leads[11]
    const daily = (n: number, i: number) =>
      Math.round((n / 31) * [4, 5, 4, 6, 5, 3, 2][i])
    return {
      labels: WEEK_LABELS,
      leads: WEEK_LABELS.map((_, i) => daily(ds.leads[11], i)),
      emails: WEEK_LABELS.map((_, i) => daily(ds.emails[11], i)),
      replyRate: WEEK_LABELS.map((_, i) =>
        parseFloat((ds.replyRate[11] + (i * 0.1 - 0.3)).toFixed(1)),
      ),
      deals: WEEK_LABELS.map((_, i) => (i === 4 ? 1 : 0)),
    }
  }
  if (preset === "last-30") {
    const sl = ds.leads.slice(10)
    return {
      labels: MONTH_LABELS.slice(10),
      leads: sl,
      emails: ds.emails.slice(10),
      replyRate: ds.replyRate.slice(10),
      deals: ds.deals.slice(10),
    }
  }
  if (preset === "quarter") {
    return {
      labels: MONTH_LABELS.slice(9),
      leads: ds.leads.slice(9),
      emails: ds.emails.slice(9),
      replyRate: ds.replyRate.slice(9),
      deals: ds.deals.slice(9),
    }
  }
  return { labels: MONTH_LABELS, ...ds }
}
export function mergeDS(a: DS, b: DS): DS {
  return {
    leads: a.leads.map((v, i) => Math.round((v + b.leads[i]) / 2)),
    emails: a.emails.map((v, i) => Math.round((v + b.emails[i]) / 2)),
    replyRate: a.replyRate.map((v, i) =>
      parseFloat(((v + b.replyRate[i]) / 2).toFixed(1)),
    ),
    deals: a.deals.map((v, i) => Math.round((v + b.deals[i]) / 2)),
  }
}
export function toTransportationDS(ds: DS): DS {
  return {
    leads: ds.leads.map((value, index) =>
      Math.round(value * (0.65 + (index % 3) * 0.04)),
    ),
    emails: ds.emails.map((value, index) =>
      Math.round(value * (0.72 + (index % 2) * 0.03)),
    ),
    replyRate: ds.replyRate.map((value, index) =>
      parseFloat((value + 1.2 + (index % 3) * 0.1).toFixed(1)),
    ),
    deals: ds.deals.map((value, index) =>
      Math.max(0, Math.round(value * 0.7 + (index % 4 === 3 ? 1 : 0))),
    ),
  }
}
export function sum(arr: number[]) {
  return arr.reduce((a, b) => a + b, 0)
}
export function pct(now: number[], prev: number[]) {
  const s = sum(now)
  const p = sum(prev)
  if (!p) return null
  const d = Math.round(((s - p) / p) * 100)
  return { val: d, label: `${d >= 0 ? "+" : ""}${d}%` }
}
export function avgRate(arr: number[]) {
  return (arr.reduce((a, b) => a + b, 0) / arr.length).toFixed(1)
}
