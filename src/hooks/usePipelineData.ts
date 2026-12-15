import { useMemo } from "react"
import { useGetPipelineQuery } from "@/services/pipelineApi"
import { hasBackend } from "@/services/baseApi"
import * as mock from "@/mock/Pipeline"
export default function usePipelineData() {
  const { data } = useGetPipelineQuery(undefined, { skip: !hasBackend })
  return useMemo(() => ({ ...mock, ...data }), [data])
}
