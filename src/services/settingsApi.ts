import { baseApi } from "@/services/baseApi"
import type { AutomationData } from "@/types/AutomationData"
import type { SettingsData } from "@/types/SettingsData"
export const settingsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAutomation: builder.query<Partial<AutomationData>, void>({
      query: () => "/settings/automation",
      providesTags: ["Settings"],
    }),
    getSettings: builder.query<Partial<SettingsData>, void>({
      query: () => "/settings/settings",
      providesTags: ["Settings"],
    }),
  }),
})
export const { useGetAutomationQuery, useGetSettingsQuery } = settingsApi
