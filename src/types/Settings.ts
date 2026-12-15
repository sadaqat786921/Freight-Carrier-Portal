export type Role = "Admin" | "Sales & Lead-Gen" | "Dispatcher" | "Operations Manager" | "Support" | "Finance" | "AI Admin" | "Data Analyst" | "Security Admin"
export interface User {
  id: number
  name: string
  email: string
  role: Role
  active: boolean
  access: string[]
}
export interface WizardData {
  name: string
  role: Role
  email: string
  password: string
  access: string[]
}
export type FlowState = { mode: "none" } | {
  mode: "add"
  step: 1 | 2 | 3 | 4
  data: WizardData
} | EditUserFlow | {
  mode: "deactivate"
  userId: number
} | ReactivateUserFlow | UserCreatedFlow

interface EditUserFlow {
  mode: "edit"
  userId: number
  access: string[]
}
interface ReactivateUserFlow {
  mode: "reactivate"
  userId: number
}
interface UserCreatedFlow {
  mode: "success"
  user: User
}
