import { useMemo } from "react"
import { useGetDashboardQuery } from "@/services/reportsApi"
import { hasBackend } from "@/services/baseApi"
import * as mock from "@/mock/Dashboard"
export default function useDashboardData() {
  const { data } = useGetDashboardQuery(undefined, { skip: !hasBackend })
  return useMemo(() => ({ ...mock, ...data }), [data])
}
