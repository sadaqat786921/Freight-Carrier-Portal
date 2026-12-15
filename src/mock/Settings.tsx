import type { SettingsSectionItem } from "@/types/navigation"
import type { User } from "@/types/Settings"
export const sections: SettingsSectionItem[] = [
  { id: "users", label: "Users & Roles" },
  { id: "ai", label: "AI Settings" },
  { id: "automations", label: "Automations" },
  { id: "financing", label: "Payments & Financing" },
  { id: "documents", label: "Document Rules" },
  { id: "email", label: "Email Inbox Connection" },
  { id: "scoring", label: "Scoring Weights" },
  { id: "sequence", label: "Email Sequence" },
  { id: "exclusions", label: "Exclusion Rules" },
  { id: "integrations", label: "Integrations & Data Sources" },
  { id: "suppression", label: "Suppression List" },
  { id: "audit", label: "Audit Log" },
  { id: "workflows", label: "Workflow Monitoring" },
]
export const SIDEBAR_SECTIONS = [
  { id: "dashboard", label: "Dashboard", desc: "Number tiles and recent activity" },
  { id: "today", label: "Today", desc: "AI morning summary of what needs attention" },
  { id: "find-leads", label: "Find Leads", desc: "Search and source new freight leads by route and company" },
  { id: "my-leads", label: "My Leads", desc: "Review, qualify and manage leads" },
  { id: "pipeline", label: "Pipeline", desc: "Deals by stage, invitations to customer and carrier portals" },
  { id: "messages", label: "Messages", desc: "Read, classify and reply to lead emails" },
  { id: "customers", label: "Customers", desc: "Onboarded customers, KYC / KYB, deliveries and invoices" },
  { id: "carriers", label: "Carriers", desc: "Carriers, verification, vans, drivers and report cards" },
  { id: "deliveries", label: "Deliveries", desc: "Every delivery and its Transport Room" },
  { id: "email-orders", label: "Email Orders", desc: "Customer emails the AI turned into delivery drafts" },
  { id: "sites", label: "Site Information", desc: "Goods entrances, hours and driver notes for each site" },
  { id: "alerts", label: "Alerts", desc: "Delay warnings and problems with AI suggestions" },
  { id: "calls", label: "Calls", desc: "AI phone calls, recordings and summaries" },
  { id: "support", label: "Support", desc: "Questions the AI hands over to a person" },
  { id: "payments", label: "Payments", desc: "Carrier payouts, invoices and partner bonuses" },
  { id: "reports", label: "Reports", desc: "Charts for sales, deliveries, carriers, money and AI" },
  { id: "settings-users", label: "Settings › Users & Roles", desc: "Add people, pick roles and switch sections" },
  { id: "settings-ai", label: "Settings › AI Settings", desc: "Which AI is used, instructions, tests and cost limits" },
  { id: "settings-automations", label: "Settings › Automations", desc: "Automatic reminders, approvals and the emergency stop" },
  { id: "settings-financing", label: "Settings › Payments & Financing", desc: "Early pay fee, Transcash and who decides funding" },
  { id: "settings-documents", label: "Settings › Document Rules", desc: "Which documents each type of goods needs" },
  { id: "settings-integrations", label: "Settings › Integrations", desc: "ID-check tool, payments, email and accounting" },
  { id: "settings-audit", label: "Settings › Audit Log", desc: "Every action by people and the AI" },
]
export const ALL_ACCESS = SIDEBAR_SECTIONS.map((s) => s.id)
export const SALES_DEFAULT = ["dashboard", "find-leads", "my-leads", "pipeline", "messages"]
export const ROLE_PRESETS: Record<string, string[]> = {
  Admin: [...ALL_ACCESS],
  "Sales & Lead-Gen": SALES_DEFAULT,
  Dispatcher: ["dashboard", "today", "deliveries", "email-orders", "alerts", "carriers", "calls", "messages"],
  "Operations Manager": ["settings-documents", "dashboard", "today", "deliveries", "email-orders", "alerts", "carriers", "customers", "calls", "support", "sites", "reports", "settings-automations"],
  Support: ["dashboard", "deliveries", "calls", "support", "sites", "messages"],
  Finance: ["dashboard", "payments", "reports", "settings-financing"],
  "AI Admin": ["dashboard", "reports", "settings-ai"],
  "Data Analyst": ["dashboard", "reports"],
  "Security Admin": ["dashboard", "settings-users", "settings-audit", "settings-integrations"],
}
export const ROLE_INFO: Record<string, { group: string; desc: string }> = {
  Admin: { group: "Administration", desc: "Everything, including all of Settings" },
  "Sales & Lead-Gen": { group: "Sales", desc: "Finds leads and moves deals in the Pipeline" },
  Dispatcher: { group: "Operations", desc: "Assigns carriers and watches live deliveries" },
  "Operations Manager": { group: "Operations", desc: "Oversees the network, problems sent to them and automations" },
  Support: { group: "Operations", desc: "Answers questions the AI hands over" },
  Finance: { group: "Finance", desc: "Approves payouts, invoices and bonuses" },
  "AI Admin": { group: "Administration", desc: "Controls what the AI does and what it costs" },
  "Data Analyst": { group: "Administration", desc: "Views and exports reports only" },
  "Security Admin": { group: "Administration", desc: "Access, the Audit Log and connected tools" },
}
export const INIT_USERS: User[] = [
  {
    id: 1,
    name: "Albert Flores",
    email: "albert@extria.com",
    role: "Admin",
    active: true,
    access: [...ALL_ACCESS],
  },
  {
    id: 2,
    name: "Maria Santos",
    email: "m.santos@extria.com",
    role: "Sales & Lead-Gen",
    active: true,
    access: [...SALES_DEFAULT],
  },
  {
    id: 3,
    name: "James Okafor",
    email: "j.okafor@extria.com",
    role: "Sales & Lead-Gen",
    active: true,
    access: [
      "dashboard",
      "find-leads",
      "my-leads",
      "pipeline",
      "messages",
      "reports",
    ],
  },
  {
    id: 4,
    name: "Priya Mehta",
    email: "p.mehta@extria.com",
    role: "Sales & Lead-Gen",
    active: false,
    access: ["dashboard", "find-leads", "pipeline"],
  },
  { id: 5, name: "Raúl Campos", email: "r.campos@extria.com", role: "Dispatcher", active: true, access: [...ROLE_PRESETS.Dispatcher] },
  { id: 6, name: "Elena Ruiz", email: "e.ruiz@extria.com", role: "Operations Manager", active: true, access: [...ROLE_PRESETS["Operations Manager"]] },
  { id: 7, name: "Sofia Marin", email: "s.marin@extria.com", role: "Support", active: true, access: [...ROLE_PRESETS.Support] },
  { id: 8, name: "David Klein", email: "d.klein@extria.com", role: "Finance", active: true, access: [...ROLE_PRESETS.Finance] },
  { id: 9, name: "Nora Haddad", email: "n.haddad@extria.com", role: "AI Admin", active: true, access: [...ROLE_PRESETS["AI Admin"]] },
]
export const F = { fontFamily: "Inter, sans-serif" }
export const heading = {
  ...F,
  fontSize: 20,
  fontWeight: 700,
  color: "var(--color-heading)",
}
export const subtext = {
  ...F,
  fontSize: 14,
  color: "var(--color-muted)",
  marginTop: 4,
}
export const label = {
  ...F,
  fontSize: 12,
  fontWeight: 600,
  color: "var(--color-body)",
  letterSpacing: "0.2px",
  textTransform: "uppercase" as const,
}

export const SettingsData1 = [true, true, false]
export const SettingsData2 = [
  {
    label: "Email 1 — Initial outreach",
    day: 0,
    subject: "Freight partnership — {{route}} corridor",
  },
  {
    label: "Email 2 — Follow-up",
    day: 3,
    subject: "Following up on my previous message",
  },
  {
    label: "Email 3 — Value add",
    day: 7,
    subject: "One more thought on {{company}} + our routes",
  },
  {
    label: "Email 4 — Break-up",
    day: 14,
    subject: "Should I close your file?",
  },
]
export const SettingsData3 = ["Name", "Email", "Role", "Access", "Status", ""]
export const SettingsData4 = ["Rule Type", "Value", "Added", "By", ""]
export const SettingsData5 = [
  {
    type: "Domain",
    value: "@competitor.com",
    added: "Aug 1",
    by: "Albert Flores",
  },
  {
    type: "Company Name",
    value: "Rival Freight Co.",
    added: "Jul 20",
    by: "Albert Flores",
  },
  {
    type: "Country",
    value: "Sanctioned country XY",
    added: "Jun 14",
    by: "Albert Flores",
  },
]
export const SettingsData6 = [
  { name: "Companies House (UK)", status: "healthy", lastSync: "2m ago" },
  { name: "Orbis / BvD Database", status: "healthy", lastSync: "15m ago" },
  { name: "LinkedIn Sales Navigator", status: "healthy", lastSync: "1h ago" },
  { name: "Freight Rate API", status: "unhealthy", lastSync: "3h ago" },
  { name: "Apollo.io Enrichment", status: "healthy", lastSync: "30m ago" },
]
export const SettingsData7 = ["Contact", "Email", "Reason", "Date", ""]
export const SettingsData8 = [
  {
    name: "Thomas van den Berg",
    company: "Evergreen Marine",
    email: "t.vdb@evergreen.com",
    reason: "Unsubscribed",
    date: "Sep 8, 2026",
  },
  {
    name: "Peter Novak",
    company: "DB Schenker",
    email: "p.novak@schenker.com",
    reason: "Bounced",
    date: "Aug 22, 2026",
  },
  {
    name: "Claire Moreau",
    company: "CMA CGM",
    email: "c.moreau@cma-cgm.com",
    reason: "Complained",
    date: "Aug 10, 2026",
  },
]
export const SettingsData9 = ["Timestamp", "User", "Action", "Details"]
export const SettingsData10 = [
  {
    ts: "Sep 8, 2026 14:23",
    user: "Albert Flores",
    action: "Campaign launched",
    detail: "Rotterdam–Shanghai Q4 Outreach",
  },
  {
    ts: "Sep 8, 2026 13:10",
    user: "Albert Flores",
    action: "Lead rejected",
    detail: "DB Schenker — manual review",
  },
  {
    ts: "Sep 8, 2026 12:55",
    user: "Maria Santos",
    action: "Reply classified",
    detail: "Henrik Sørensen → Interested",
  },
  {
    ts: "Sep 7, 2026 17:40",
    user: "Albert Flores",
    action: "Deal marked Won",
    detail: "Kuehne+Nagel — €87K",
  },
  {
    ts: "Sep 7, 2026 16:20",
    user: "Albert Flores",
    action: "Scoring weights updated",
    detail: "Route match: 30→35%",
  },
  {
    ts: "Sep 7, 2026 11:00",
    user: "Albert Flores",
    action: "User invited",
    detail: "Priya Mehta · Sales & Lead-Gen",
  },
]
export const SettingsData11 = [
  "Reply received (any sentiment)",
  "Email bounced (hard or soft)",
  "Unsubscribe link clicked",
  "Spam / complaint received",
]
export const SettingsData12 = [
  "Send on weekdays only",
  "Respect contact timezone",
  "Skip public holidays (EU)",
]
export const SettingsData13 = [
  {
    name: "Lead Sourcing Engine",
    status: "running",
    lastRun: "2m ago",
    info: "Rotterdam → Shanghai batch #14",
  },
  {
    name: "Contact Enrichment Worker",
    status: "running",
    lastRun: "8m ago",
    info: "Processing 12 contacts",
  },
  {
    name: "Email Sequence Dispatcher",
    status: "running",
    lastRun: "4m ago",
    info: "3 active campaigns",
  },
  {
    name: "Reply Classification Engine",
    status: "failed",
    lastRun: "3h ago",
    info: "Timeout on batch #7",
  },
  {
    name: "Duplicate Detection Job",
    status: "idle",
    lastRun: "1h ago",
    info: "Next run in 30m",
  },
]
export const SettingsData14 = [
  "Basic Information",
  "Login Details",
  "Sidebar Access",
  "Review & Create",
]
export const SettingsData15 = ["Admin", "Sales & Lead-Gen", "Dispatcher", "Operations Manager", "Support", "Finance", "AI Admin", "Data Analyst", "Security Admin"] as const
export const SettingsData16 = [
  { name: "Google Workspace / Gmail", icon: "📧" },
  { name: "Microsoft 365 / Outlook", icon: "📮" },
  { name: "IMAP / SMTP (custom)", icon: "🔧" },
]
export const SettingsData17 = [
  "Check API credentials in your provider account",
  "Verify the endpoint URL has not changed",
  "Check provider status page for outages",
  "Re-authenticate if token may have expired",
]

export const SettingsData18 = [215, 260, 142, 25, 340]
