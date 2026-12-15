export type Stage = "New Opportunity" | "Contacted" | "Engaged" | "Quote / Proposal" | "Won" | "Lost"
export type PView = "kanban" | "detail" | "email" | "quote"
export type DTab = "overview" | "contacts" | "communication" | "activity"
export interface OContact {
  name: string
  role: string
  email: string
  status: "verified" | "risky" | "invalid" | "generic"
  phone?: string
}
export interface EmailMsg {
  id: number
  from: string
  fromEmail: string
  date: string
  time: string
  subject: string
  body: string
  dir: "out" | "in"
  status?: "sent" | "delivered" | "opened" | "replied" | "bounced"
  aiClass?: string
  aiConf?: number
}
export interface ActItem {
  date: string
  time: string
  action: string
  by: string
  type: "info" | "email" | "reply" | "stage" | "won" | "lost" | "quote"
}
export interface Opp {
  id: number
  company: string
  country: string
  industry: string
  route: string
  score: number
  stage: Stage
  owner: string
  ownerInitials: string
  contact: OContact
  extraContacts: OContact[]
  lastActivity: string
  nextAction: string
  addedDate: string
  addedTime: string
  value?: string
  description: string
  size: string
  website: string
  lostReason?: string
  lostNotes?: string
  emails: EmailMsg[]
  activity: ActItem[]
}
