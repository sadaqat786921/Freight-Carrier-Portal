import { useState } from "react"
import { useForm } from "react-hook-form"
import { useForgotPasswordMutation } from "@/services/authApi"
import {
  forgotPasswordSchema,
  type ForgotPasswordValues,
} from "@/validations/forgotPassword"

export default function useForgotPasswordForm() {
  const form = useForm<ForgotPasswordValues>({ defaultValues: { email: "" } })
  const [sent, setSent] = useState(false)
  const [error, setError] = useState("")
  const [send, { isLoading }] = useForgotPasswordMutation()
  const submit = form.handleSubmit(async (values) => {
    const parsed = forgotPasswordSchema.safeParse(values)
    if (!parsed.success) {
      setError(parsed.error.issues[0].message)
      return
    }
    setError("")
    try {
      await send(parsed.data).unwrap()
      setSent(true)
    } catch {
      setError("Unable to send the reset link. Please try again.")
    }
  })
  return {
    email: form.watch("email"),
    setEmail: (value: string) => form.setValue("email", value),
    sent,
    setSent,
    submit,
    error,
    isLoading,
  }
}
