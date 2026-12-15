import { useMemo } from "react"
import { useGetProviderPipelineQuery } from "@/services/pipelineApi"
import { hasBackend } from "@/services/baseApi"
import * as mock from "@/mock/ProviderPipeline"
export default function useProviderPipelineData() {
  const { data } = useGetProviderPipelineQuery(undefined, { skip: !hasBackend })
  return useMemo(() => ({ ...mock, ...data }), [data])
}
