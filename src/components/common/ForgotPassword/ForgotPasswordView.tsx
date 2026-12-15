import cn from "@/utils/cn"
import {
  ArrowLeft as LucideArrowLeft,
  Check as LucideCheck,
} from "lucide-react"
import Button from "@/components/ui/Button"
import Text from "@/components/ui/Text"
import useForgotPasswordForm from "@/hooks/useForgotPasswordForm"

import Logo from "@/components/common/Logo"
import Field from "@/components/ui/Field"
import DesignInput from "@/components/ui/Input"
import type { Page } from "@/types/navigation"
export default function ForgotPasswordView({
  onNavigate,
}: {
  onNavigate: (page: Page) => void
}) {
  const { sent, setSent, email, setEmail, submit, error, isLoading } =
    useForgotPasswordForm()

  return (
    <div className="flex h-full">
      <div
        className={cn(
          "hidden lg:flex flex-col justify-between shrink-0 p-10",
          "bg-sidebar!",
          "preserve-25",
        )}
      >
        <Logo />
        <div>
          <Text className={cn("text-white!", "preserve-26")}>
            Secure access to your platform.
          </Text>
          <Text className={cn("preserve-27")}>
            Reset your password and get back to managing your freight leads in
            minutes.
          </Text>
        </div>
        <Text className={cn("preserve-28")}>
          © 2026 Extria. All rights reserved.
        </Text>
      </div>

      <div
        className={cn(
          "flex-1 flex items-center justify-center p-8",
          "bg-white!",
        )}
      >
        <div className={cn("preserve-29")}>
          {!sent ? (
            <>
              <div
                className={cn(
                  "w-12 h-12 rounded-xl flex items-center justify-center mb-6",
                  "bg-brand-light!",
                )}
              >
                <LucideArrowLeft
                  width="22"
                  height="22"
                  color="var(--color-brand)"
                  strokeWidth={1.7}
                />
              </div>
              <Text className={cn("text-heading!", "preserve-30")}>
                Forgot your password?
              </Text>
              <Text className={cn("text-muted!", "preserve-31")}>
                Enter your email and we'll send you a reset link.
              </Text>
              <form onSubmit={submit} className="flex flex-col gap-4">
                <Field label="EMAIL ADDRESS">
                  <DesignInput
                    type="email"
                    value={email}
                    onChange={setEmail}
                    placeholder="albert@extria.com"
                  />
                </Field>
                <Button
                  type="submit"
                  disabled={isLoading}
                  className={cn("bg-brand!", "text-white!", "preserve-32")}
                >
                  Send reset link
                </Button>
                {error && (
                  <Text role="alert" className="text-danger text-sm">
                    {error}
                  </Text>
                )}
              </form>
              <Button
                onClick={() => onNavigate("login")}
                className={cn("text-brand!", "preserve-33")}
              >
                ← Back to login
              </Button>
            </>
          ) : (
            <>
              <div
                className={cn(
                  "w-14 h-14 rounded-2xl flex items-center justify-center mb-6",
                  "bg-success-bg!",
                )}
              >
                <LucideCheck
                  width="28"
                  height="28"
                  color="var(--color-success)"
                  strokeWidth={1.7}
                />
              </div>
              <Text className={cn("text-heading!", "preserve-30")}>
                Check your email
              </Text>
              <Text className={cn("text-muted!", "preserve-34")}>
                We sent a password reset link to
              </Text>
              <Text className={cn("text-heading!", "preserve-35")}>
                {email || "albert@extria.com"}
              </Text>
              <div
                className={cn(
                  "rounded-[10px] p-4 mb-5",
                  "bg-surface!",
                  "preserve-36",
                )}
              >
                <Text className={cn("text-muted!", "preserve-16")}>
                  Didn't receive it? Check your spam folder, or try resending.
                </Text>
              </div>
              <Button
                onClick={() => setSent(false)}
                className={cn("bg-white!", "text-body!", "preserve-37")}
              >
                Resend email
              </Button>
              <Button
                onClick={() => onNavigate("login")}
                className={cn("text-brand!", "preserve-38")}
              >
                ← Back to login
              </Button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
