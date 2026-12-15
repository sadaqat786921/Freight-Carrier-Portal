export type Classification = "Interested" | "Not Interested" | "Quote Requested" | "Wrong Contact" | "Out of Office" | "Unclear"
export interface Message {
  id: number
  sender: string
  company: string
  subject: string
  preview: string
  time: string
  unread: boolean
  classification: Classification
  needsReview: boolean
  thread: MessageThreadEntry[]
  aiReasoning: string
  confidence?: number
}

export interface MessageThreadEntry {
  from: string
  text: string
  time: string
  outbound?: boolean
}
