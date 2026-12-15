import { createSlice, type PayloadAction } from "@reduxjs/toolkit"
import type { AuthResponse } from "@/types/auth"
interface AuthState {
  user: AuthResponse["user"] | null
  accessToken: string | null
}
const initialState: AuthState = { user: null, accessToken: null }
const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    signedIn(state, action: PayloadAction<AuthResponse>) {
      state.user = action.payload.user
      state.accessToken = action.payload.accessToken || null
    },
    signedOut() {
      return initialState
    },
  },
})
export const { signedIn, signedOut } = authSlice.actions
export default authSlice.reducer
