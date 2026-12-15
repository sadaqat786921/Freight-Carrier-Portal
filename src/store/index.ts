import { configureStore } from "@reduxjs/toolkit"
import auth from "@/store/authSlice"
import ui from "@/store/uiSlice"
import { baseApi } from "@/services/baseApi"
export const store = configureStore({
  reducer: { auth, ui, [baseApi.reducerPath]: baseApi.reducer },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(baseApi.middleware),
})
export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
