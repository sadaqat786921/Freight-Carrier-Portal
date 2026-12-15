import { baseApi, hasBackend } from "@/services/baseApi"
import { admin } from "@/mock/auth"
import type { AuthResponse, LoginRequest } from "@/types/auth"
export const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    login: builder.mutation<AuthResponse, LoginRequest>({
      async queryFn(credentials, _api, _options, baseQuery) {
        if (!hasBackend) return { data: { user: admin } }
        const result = await baseQuery({
          url: "/auth/login",
          method: "POST",
          body: credentials,
        })
        return result.error
          ? { error: result.error }
          : { data: result.data as AuthResponse }
      },
    }),
    forgotPassword: builder.mutation<{ sent: boolean }, { email: string }>({
      async queryFn(body, _api, _options, baseQuery) {
        if (!hasBackend) return { data: { sent: true } }
        const result = await baseQuery({
          url: "/auth/forgot-password",
          method: "POST",
          body,
        })
        return result.error
          ? { error: result.error }
          : { data: result.data as { sent: boolean } }
      },
    }),
  }),
})
export const { useLoginMutation, useForgotPasswordMutation } = authApi
