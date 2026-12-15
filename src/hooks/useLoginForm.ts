import { useState } from "react"
import { useForm } from "react-hook-form"
import { useLocation, useNavigate } from "react-router"
import { useLoginMutation } from "@/services/authApi"
import { useAppDispatch } from "@/hooks/store"
import { signedIn } from "@/store/authSlice"
import { loginSchema, type LoginValues } from "@/validations/login"
import { routes } from "@/router/routes"

export default function useLoginForm() {
  const form = useForm<LoginValues>({
    defaultValues: { email: "", password: "" },
  })
  const [showPass, setShowPass] = useState(false)
  const [error, setError] = useState("")
  const [stage, setStage] = useState<"password" | "code" | "locked">("password")
  const [code, setCode] = useState("")
  const [tries, setTries] = useState(0)
  const [pending, setPending] = useState<Awaited<ReturnType<ReturnType<typeof login>["unwrap"]>> | null>(null)
  const [login, { isLoading }] = useLoginMutation()
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const location = useLocation()
  const submit = form.handleSubmit(async (values) => {
    const parsed = loginSchema.safeParse(values)
    if (!parsed.success) {
      setError(parsed.error.issues[0].message)
      return
    }
    setError("")
    try {
      const result = await login(parsed.data).unwrap()
      // Step 2: one-time security code (sent by email or SMS by the backend).
      setPending(result)
      setCode("")
      setStage("code")
    } catch {
      setError("Unable to sign in. Please try again.")
    }
  })
  const finish = () => {
    if (!pending) return
    dispatch(signedIn(pending))
    const from = (location.state as { from?: string } | null)?.from
    navigate(from?.startsWith("/") && !from.startsWith("//") ? from : routes.dashboard, { replace: true })
  }

  /** Sample code for the working design. The backend checks the real code. */
  const DEMO_CODE = "482193"
  const verify = (value: string) => {
    setCode(value)
    if (value.length < 6) return
    if (value === DEMO_CODE) {
      setError("")
      finish()
      return
    }
    const next = tries + 1
    setTries(next)
    setCode("")
    if (next >= 3) {
      setStage("locked")
      setError("")
    } else {
      setError(`That code is not right. ${3 - next} ${3 - next === 1 ? "try" : "tries"} left.`)
    }
  }
  const restart = () => {
    setStage("password")
    setTries(0)
    setCode("")
    setError("")
  }

  return {
    stage,
    code,
    verify,
    restart,
    demoCode: DEMO_CODE,
    email: form.watch("email"),
    password: form.watch("password"),
    setEmail: (value: string) => form.setValue("email", value),
    setPassword: (value: string) => form.setValue("password", value),
    showPass,
    setShowPass,
    submit,
    error,
    isLoading,
  }
}
