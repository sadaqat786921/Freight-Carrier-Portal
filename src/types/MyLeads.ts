export interface Lead {
  id: number
  company: string
  country: string
  industry: string
  size: string
  score: number
  status: "Qualified" | "Pending Review" | "Rejected"
  route: string
  contacts: number
  website?: string
  founded?: string
  employees?: string
  revenue?: string
  description?: string
}
export interface Contact {
  id: number
  name: string
  role: string
  email: string
  emailStatus: "verified" | "invalid" | "risky"
  phone: string
  linkedin?: string
}
export type SlideTab = "overview" | "evidence" | "contacts" | "activity"
