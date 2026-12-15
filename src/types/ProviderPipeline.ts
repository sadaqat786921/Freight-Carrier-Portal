export type Stage = "Discovered" | "Contacted" | "Engaged" | "Form Sent" | "Onboarded" | "Not Suitable"
export type View = "board" | "onboarded" | "detail" | "email" | "form" | "preview"
export type DetailTab = "overview" | "verified" | "intelligence" | "contacts" | "communication" | "activity"
export type Activity = {
  title: string
  detail: string
  tone?: "blue" | "green" | "amber" | "gray"
}
export type Provider = {
  id: number
  company: string
  location: string
  area: string
  vehicles: string
  capacity: string
  services: string
  score: number
  stage: Stage
  contact: string
  role: string
  email: string
  owner: string
  initials: string
  last: string
  next: string
  added: string
  activity: Activity[]
  formReturned?: boolean
  response?: Record<string, string>
  notSuitableReason?: string
}
