export type DetailTab = "overview" | "evidence" | "contacts" | "activity"
export type Verification = "Verified" | "Unverified" | "Needs Review"
export interface Provider {
  id: number
  company: string
  location: string
  vehicles: string
  capacity: string
  service: string
  area: string
  verification: Verification
  score: number
  contact: string
  role: string
  email: string
}
