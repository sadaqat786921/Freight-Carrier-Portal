import { useMemo } from "react"
import { useGetProviderMyLeadsQuery } from "@/services/leadsApi"
import { hasBackend } from "@/services/baseApi"
import * as mock from "@/mock/ProviderMyLeads"
export default function useProviderMyLeadsData() {
  const { data } = useGetProviderMyLeadsQuery(undefined, { skip: !hasBackend })
  return useMemo(() => ({ ...mock, ...data }), [data])
}
