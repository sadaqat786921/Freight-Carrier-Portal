import { useMemo } from "react"
import { useGetReportsQuery } from "@/services/reportsApi"
import { hasBackend } from "@/services/baseApi"
import * as mock from "@/mock/Reports"
export default function useReportsData() {
  const { data } = useGetReportsQuery(undefined, { skip: !hasBackend })
  return useMemo(() => ({ ...mock, ...data }), [data])
}
