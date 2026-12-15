import { useMemo } from "react"
import { useGetAutomationQuery } from "@/services/settingsApi"
import { hasBackend } from "@/services/baseApi"
import * as mock from "@/mock/Automation"
export default function useAutomationData() {
  const { data } = useGetAutomationQuery(undefined, { skip: !hasBackend })
  return useMemo(() => ({ ...mock, ...data }), [data])
}
