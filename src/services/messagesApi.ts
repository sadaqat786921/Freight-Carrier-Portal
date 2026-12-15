import { baseApi } from "@/services/baseApi"
import type { MessagesData } from "@/types/MessagesData"
import type { ProviderMessagesData } from "@/types/ProviderMessagesData"
export const messagesApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getMessages: builder.query<Partial<MessagesData>, void>({
      query: () => "/messages/messages",
      providesTags: ["Messages"],
    }),
    getProviderMessages: builder.query<Partial<ProviderMessagesData>, void>({
      query: () => "/messages/provider-messages",
      providesTags: ["Messages"],
    }),
  }),
})
export const { useGetMessagesQuery, useGetProviderMessagesQuery } = messagesApi
