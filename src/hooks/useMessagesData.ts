import { useMemo } from "react"
import { useGetMessagesQuery } from "@/services/messagesApi"
import { hasBackend } from "@/services/baseApi"
import * as mock from "@/mock/Messages"
export default function useMessagesData() {
  const { data } = useGetMessagesQuery(undefined, { skip: !hasBackend })
  return useMemo(() => ({ ...mock, ...data }), [data])
}
