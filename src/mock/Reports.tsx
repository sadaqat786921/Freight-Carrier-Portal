import type { DatePresetOption, DS } from "@/types/Reports"
export const BASE_12: DS = {
  leads: [18, 22, 19, 24, 28, 25, 30, 35, 32, 38, 42, 47],
  emails: [62, 78, 68, 86, 101, 92, 108, 126, 115, 136, 152, 171],
  replyRate: [4.8, 5.2, 4.9, 5.6, 6.1, 5.8, 6.5, 7.0, 6.7, 7.4, 7.9, 8.4],
  deals: [2, 3, 2, 3, 4, 3, 4, 5, 4, 5, 6, 7],
}
export const ROUTE_DATA: Record<string, DS> = {
  "Rotterdam → Shanghai": {
    leads: [8, 10, 9, 11, 13, 11, 14, 16, 15, 18, 20, 22],
    emails: [28, 35, 31, 39, 46, 42, 49, 57, 52, 62, 69, 77],
    replyRate: [5.8, 6.2, 5.9, 6.7, 7.3, 7.0, 7.8, 8.5, 8.1, 8.9, 9.4, 10.1],
    deals: [1, 2, 1, 2, 2, 2, 2, 3, 2, 3, 4, 4],
  },
  "Hamburg → Singapore": {
    leads: [5, 6, 5, 7, 8, 7, 9, 10, 9, 11, 12, 14],
    emails: [18, 22, 19, 24, 28, 25, 30, 35, 32, 38, 42, 47],
    replyRate: [4.4, 4.8, 4.5, 5.1, 5.6, 5.3, 5.9, 6.4, 6.1, 6.8, 7.2, 7.8],
    deals: [1, 1, 1, 1, 2, 1, 2, 2, 2, 2, 2, 3],
  },
  "Antwerp → Dubai": {
    leads: [5, 6, 5, 6, 7, 7, 7, 9, 8, 9, 10, 11],
    emails: [16, 21, 18, 23, 27, 25, 29, 34, 31, 36, 41, 47],
    replyRate: [3.8, 4.1, 3.9, 4.5, 4.9, 4.7, 5.2, 5.6, 5.3, 5.9, 6.2, 6.8],
    deals: [0, 1, 0, 1, 0, 0, 1, 1, 0, 1, 1, 2],
  },
}
export const INDUSTRY_DATA: Record<string, DS> = {
  "Shipping Lines": {
    leads: [11, 14, 12, 15, 18, 16, 19, 22, 20, 24, 27, 30],
    emails: [38, 48, 42, 53, 62, 57, 66, 77, 71, 83, 93, 105],
    replyRate: [5.5, 5.9, 5.6, 6.3, 6.8, 6.5, 7.2, 7.8, 7.5, 8.2, 8.7, 9.3],
    deals: [1, 2, 1, 2, 3, 2, 3, 3, 3, 4, 4, 5],
  },
  "Freight Forwarding": {
    leads: [5, 6, 5, 6, 7, 6, 8, 9, 8, 10, 11, 12],
    emails: [17, 22, 19, 24, 27, 23, 28, 33, 30, 36, 40, 45],
    replyRate: [4.2, 4.6, 4.3, 4.9, 5.4, 5.1, 5.7, 6.2, 5.9, 6.5, 7.0, 7.5],
    deals: [1, 1, 1, 1, 1, 1, 1, 2, 1, 1, 2, 2],
  },
  Logistics: {
    leads: [2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5],
    emails: [7, 8, 7, 9, 12, 12, 14, 16, 14, 17, 19, 21],
    replyRate: [3.8, 4.0, 3.8, 4.2, 4.6, 4.4, 4.9, 5.2, 5.0, 5.5, 5.8, 6.2],
    deals: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  },
}
export const MONTH_LABELS = [
  "Oct",
  "Nov",
  "Dec",
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
]
export const WEEK_LABELS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
export const DATE_PRESETS: DatePresetOption[] = [
  { id: "last-7", label: "Last 7 days" },
  { id: "last-30", label: "Last 30 days" },
  { id: "quarter", label: "This Quarter" },
  { id: "all", label: "All Time" },
]

export const ReportsData1 = [0.25, 0.5, 0.75, 1]

export const ReportsData2 = [0.25, 0.5, 0.75, 1]

export const ReportsData3 = [
  "Shipment Report",
  "Transportation Report",
] as const
export const ReportsData4 = [
  "Rotterdam → Shanghai",
  "Hamburg → Singapore",
  "Antwerp → Dubai",
]
export const ReportsData5 = [
  "Shipping Lines",
  "Freight Forwarding",
  "Logistics",
]
export const ReportsData6 = ["PDF", "CSV"]
