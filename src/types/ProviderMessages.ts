export type Classification = "Interested" | "Not Suitable" | "Wrong Contact" | "Out of Office" | "Unclear"
export type ProviderMessage = {
  id: number
  sender: string
  company: string
  subject: string
  preview: string
  time: string
  unread: boolean
  classification: Classification
  confidence: number
  body: string
  reasoning: string
}
