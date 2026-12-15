import { useMemo } from "react"
import { useGetFindLeadsQuery } from "@/services/leadsApi"
import { hasBackend } from "@/services/baseApi"
import * as mock from "@/mock/FindLeads"
export default function useFindLeadsData() {
  const { data } = useGetFindLeadsQuery(undefined, { skip: !hasBackend })
  return useMemo(() => ({ ...mock, ...data }), [data])
}
