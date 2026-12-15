import { useMemo } from "react"
import { useGetSettingsQuery } from "@/services/settingsApi"
import { hasBackend } from "@/services/baseApi"
import * as mock from "@/mock/Settings"
export default function useSettingsData() {
  const { data } = useGetSettingsQuery(undefined, { skip: !hasBackend })
  return useMemo(() => ({ ...mock, ...data }), [data])
}
