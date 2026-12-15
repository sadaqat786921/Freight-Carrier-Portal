import { baseApi } from "@/services/baseApi"
import type { FindLeadsData } from "@/types/FindLeadsData"
import type { MyLeadsData } from "@/types/MyLeadsData"
import type { ProviderMyLeadsData } from "@/types/ProviderMyLeadsData"
export const leadsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getFindLeads: builder.query<Partial<FindLeadsData>, void>({
      query: () => "/leads/find-leads",
      providesTags: ["Leads"],
    }),
    getMyLeads: builder.query<Partial<MyLeadsData>, void>({
      query: () => "/leads/my-leads",
      providesTags: ["Leads"],
    }),
    getProviderMyLeads: builder.query<Partial<ProviderMyLeadsData>, void>({
      query: () => "/leads/provider-my-leads",
      providesTags: ["Leads"],
    }),
  }),
})
export const {
  useGetFindLeadsQuery,
  useGetMyLeadsQuery,
  useGetProviderMyLeadsQuery,
} = leadsApi
