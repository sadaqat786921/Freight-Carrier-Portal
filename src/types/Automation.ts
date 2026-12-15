export type CampaignStatus = "Active" | "Scheduled" | "Completed" | "Paused"
export interface Campaign {
  id: number
  name: string
  contacts: number
  status: CampaignStatus
  openRate: string
  replyRate: string
  sent: number
  startDate: string
}
export type BuilderStep = 1 | 2 | 3
