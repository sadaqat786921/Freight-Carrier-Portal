export type DatePreset = "last-7" | "last-30" | "quarter" | "all"
export interface DS {
  leads: number[]
  emails: number[]
  replyRate: number[]
  deals: number[]
}

export interface Trend {
  label: string
  up: boolean
}
export interface FilterChip {
  key: string
  label: string
  clear: () => void
}
export interface DatePresetOption {
  id: DatePreset
  label: string
}
