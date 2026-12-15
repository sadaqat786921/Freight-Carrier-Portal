import type { CampaignStatus, Campaign } from "@/types/Automation"
export const campaigns: Campaign[] = [
  {
    id: 1,
    name: "Rotterdam–Shanghai Q4 Outreach",
    contacts: 24,
    status: "Active",
    openRate: "68%",
    replyRate: "14%",
    sent: 72,
    startDate: "Sep 2, 2026",
  },
  {
    id: 2,
    name: "Hamburg–Dubai Freight Intro",
    contacts: 18,
    status: "Active",
    openRate: "54%",
    replyRate: "8%",
    sent: 54,
    startDate: "Sep 4, 2026",
  },
  {
    id: 3,
    name: "Antwerp–Singapore Cold Chain",
    contacts: 12,
    status: "Scheduled",
    openRate: "—",
    replyRate: "—",
    sent: 0,
    startDate: "Sep 10, 2026",
  },
  {
    id: 4,
    name: "EMEA Logistics Q3 Follow-up",
    contacts: 31,
    status: "Completed",
    openRate: "61%",
    replyRate: "11%",
    sent: 93,
    startDate: "Aug 15, 2026",
  },
]
export const statusVariant = (s: CampaignStatus) => {
  if (s === "Active") return "success"
  if (s === "Scheduled") return "brand"
  if (s === "Completed") return "neutral"
  return "warning"
}

export const AutomationData1 = [
  "Rotterdam → Shanghai",
  "Freight Forwarding",
  "Shipping Lines",
  "Score > 70",
  "201–500 employees",
  "VP / Director",
]
export const AutomationData2 = [
  { n: 1, label: "Segment" },
  { n: 2, label: "Email" },
  { n: 3, label: "Sequence" },
]
export const AutomationData3 = [
  {
    label: "Email 1 — Initial outreach",
    day: "Day 0",
    subject: "Freight partnership — {{route}} corridor",
  },
  {
    label: "Email 2 — Follow-up",
    day: "Day 3",
    subject: "Following up on my previous message",
  },
  {
    label: "Email 3 — Value add",
    day: "Day 7",
    subject: "One more thought on {{company}} + our routes",
  },
  {
    label: "Email 4 — Break-up",
    day: "Day 14",
    subject: "Should I close your file?",
  },
]
export const AutomationData4 = ["Emails in sequence", "4"]
export const AutomationData5 = ["Starting", "Immediately"]
export const AutomationData6 = ["Auto-stop rules", "Active"]
export const AutomationData7 = [
  "Campaign",
  "Contacts",
  "Status",
  "Open Rate",
  "Reply Rate",
  "Sent",
  "Started",
  "",
]

export const AutomationData8 = [
  {
    event: "Email opened",
    contact: "Henrik Sørensen · Maersk Line",
    time: "5m ago",
    color: "var(--color-success)",
  },
  {
    event: "Reply received",
    contact: "Sophie Bertrand · Hapag-Lloyd",
    time: "1h ago",
    color: "var(--color-brand)",
  },
  {
    event: "Email delivered (batch)",
    contact: "8 contacts",
    time: "3h ago",
    color: "var(--color-brand)",
  },
  {
    event: "Auto-stop: unsubscribe",
    contact: "Thomas van den Berg · Evergreen",
    time: "6h ago",
    color: "var(--color-danger)",
  },
  {
    event: "Email #2 sent",
    contact: "12 contacts",
    time: "1d ago",
    color: "var(--color-brand)",
  },
]
