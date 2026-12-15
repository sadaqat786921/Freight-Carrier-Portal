export const metrics = [
  {
    label: "New Leads Today",
    value: "47",
    delta: "+12",
    deltaVariant: "success" as const,
    sub: "38 auto-qualified",
    subColor: "var(--color-success)",
  },
  {
    label: "Replies Waiting",
    value: "8",
    delta: "+3",
    deltaVariant: "warning" as const,
    sub: "2 need review",
    subColor: "var(--color-warning)",
  },
  {
    label: "Deals In Progress",
    value: "24",
    delta: "+2",
    deltaVariant: "success" as const,
    sub: "6 in negotiation",
    subColor: "var(--color-brand)",
  },
  {
    label: "This Week's Conversions",
    value: "11",
    delta: "+18%",
    deltaVariant: "success" as const,
    sub: "vs last week",
    subColor: "var(--color-success)",
  },
]
export const activity = [
  {
    dot: "var(--color-success)",
    title: "Maersk Line qualified",
    company: "Maersk Line A/S",
    time: "4m ago",
  },
  {
    dot: "var(--color-brand)",
    title: "Reply received from Hapag-Lloyd",
    company: "Hapag-Lloyd AG",
    time: "18m ago",
  },
  {
    dot: "var(--color-warning)",
    title: "Low-confidence review required",
    company: "CMA CGM Group",
    time: "31m ago",
  },
  {
    dot: "var(--color-success)",
    title: "Deal marked Won",
    company: "Kuehne+Nagel",
    time: "52m ago",
  },
  {
    dot: "var(--color-danger)",
    title: "Lead rejected after review",
    company: "DB Schenker",
    time: "1h ago",
  },
  {
    dot: "var(--color-brand)",
    title: "Sequence started for 12 contacts",
    company: "MSC Mediterranean",
    time: "2h ago",
  },
  {
    dot: "var(--color-success)",
    title: "Contact enrichment complete",
    company: "Nippon Yusen KK",
    time: "3h ago",
  },
]
export const pipeline = [
  { stage: "Qualified", count: 18, color: "var(--color-brand)", pct: 38 },
  {
    stage: "Contacted",
    count: 12,
    color: "var(--color-shade-6b9df3)",
    pct: 26,
  },
  { stage: "Proposal", count: 9, color: "var(--color-shade-93b5f7)", pct: 19 },
  { stage: "Won", count: 8, color: "var(--color-success)", pct: 17 },
]

export const DashboardData1 = [
  { label: "Review 2 low-confidence leads", priority: "warning", done: false },
  {
    label: "Approve Hapag-Lloyd email sequence",
    priority: "brand",
    done: false,
  },
  { label: "Follow up: CMA CGM proposal", priority: "warning", done: false },
  { label: "Qualify 3 new candidates", priority: "neutral", done: true },
  { label: "Update pipeline — Evergreen won", priority: "success", done: true },
]
