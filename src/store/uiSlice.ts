import { createSlice, type PayloadAction } from "@reduxjs/toolkit"
import type { LeadType } from "@/types/leads"
const uiSlice = createSlice({
  name: "ui",
  initialState: { accountMenuOpen: false, leadType: "shipper" as LeadType, viewAs: "Admin" as string },
  reducers: {
    setAccountMenuOpen(state, action: PayloadAction<boolean>) {
      state.accountMenuOpen = action.payload
    },
    setLeadType(state, action: PayloadAction<LeadType>) {
      state.leadType = action.payload
    },
    setViewAs(state, action: PayloadAction<string>) {
      state.viewAs = action.payload
    },
  },
})
export const { setAccountMenuOpen, setLeadType, setViewAs } = uiSlice.actions
export default uiSlice.reducer
