import { useMemo } from "react"
import { useGetProviderMessagesQuery } from "@/services/messagesApi"
import { hasBackend } from "@/services/baseApi"
import * as mock from "@/mock/ProviderMessages"
export default function useProviderMessagesData() {
  const { data } = useGetProviderMessagesQuery(undefined, { skip: !hasBackend })
  return useMemo(() => ({ ...mock, ...data }), [data])
}
