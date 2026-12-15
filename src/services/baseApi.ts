import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"
import type { RootState } from "@/store"
export const hasBackend = Boolean(import.meta.env.VITE_API_BASE_URL)
export const baseApi = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({
    baseUrl: import.meta.env.VITE_API_BASE_URL || "/api",
    prepareHeaders: (headers, { getState }) => {
      const token = (getState() as RootState).auth.accessToken
      if (token) headers.set("authorization", "Bearer " + token)
      return headers
    },
  }),
  tagTypes: ["Auth", "Leads", "Pipeline", "Messages", "Reports", "Settings"],
  endpoints: () => ({}),
})
