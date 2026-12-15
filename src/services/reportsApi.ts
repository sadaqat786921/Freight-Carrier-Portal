import { baseApi } from "@/services/baseApi"
import type { DashboardData } from "@/types/DashboardData"
import type { ReportsData } from "@/types/ReportsData"
export const reportsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getDashboard: builder.query<Partial<DashboardData>, void>({
      query: () => "/reports/dashboard",
      providesTags: ["Reports"],
    }),
    getReports: builder.query<Partial<ReportsData>, void>({
      query: () => "/reports/reports",
      providesTags: ["Reports"],
    }),
  }),
})
export const { useGetDashboardQuery, useGetReportsQuery } = reportsApi
