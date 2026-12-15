import { useMemo } from "react"
import { useGetMyLeadsQuery } from "@/services/leadsApi"
import { hasBackend } from "@/services/baseApi"
import * as mock from "@/mock/MyLeads"
export default function useMyLeadsData() {
  const { data } = useGetMyLeadsQuery(undefined, { skip: !hasBackend })
  return useMemo(() => ({ ...mock, ...data }), [data])
}
