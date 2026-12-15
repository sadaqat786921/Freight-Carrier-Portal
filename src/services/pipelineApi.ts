import { baseApi } from "@/services/baseApi"
import type { PipelineData } from "@/types/PipelineData"
import type { ProviderPipelineData } from "@/types/ProviderPipelineData"
export const pipelineApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getPipeline: builder.query<Partial<PipelineData>, void>({
      query: () => "/pipeline/pipeline",
      providesTags: ["Pipeline"],
    }),
    getProviderPipeline: builder.query<Partial<ProviderPipelineData>, void>({
      query: () => "/pipeline/provider-pipeline",
      providesTags: ["Pipeline"],
    }),
  }),
})
export const { useGetPipelineQuery, useGetProviderPipelineQuery } = pipelineApi
