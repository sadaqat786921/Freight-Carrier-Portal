import { notify } from "@/components/ui/Toaster"
import { LoginData1 } from "@/mock/Login"
import cn from "@/utils/cn"
import Button from "@/components/ui/Button"
import Text from "@/components/ui/Text"
import useLoginForm from "@/hooks/useLoginForm"

import Logo from "@/components/common/Logo"
import Field from "@/components/ui/Field"
import DesignInput from "@/components/ui/Input"

import type { Page } from "@/types/navigation"
import EyeIcon from "@/components/common/Login/EyeIcon"
import EyeOffIcon from "@/components/common/Login/EyeOffIcon"
export default function LoginView({
  onNavigate,
}: {
  onNavigate: (page: Page) => void
}) {
  const {
    showPass,
    setShowPass,
    email,
    setEmail,
    password,
    setPassword,
    submit,
    error,
    isLoading,
    stage,
    code,
    verify,
    restart,
    demoCode,
  } = useLoginForm()

  return (
    <div className="flex h-full">
      {/* Left panel */}
      <div
        className={cn(
          "hidden lg:flex flex-col justify-between shrink-0 p-10",
          "bg-sidebar!",
          "preserve-25",
        )}
      >
        <Logo />
        <div>
          <Text className={cn("text-white!", "preserve-39")}>
            Europe's AI-powered transport network.
          </Text>
          <Text className={cn("preserve-27")}>
            Find customers and carriers, then run every delivery with an AI
            helper. Your team always makes the final decision.
          </Text>
        </div>
        <div className="flex gap-8">
          {LoginData1.map(([num, label]) => (
            <div key={label}>
              <Text className={cn("text-brand!", "preserve-40")}>{num}</Text>
              <Text className={cn("preserve-41")}>{label}</Text>
            </div>
          ))}
        </div>
      </div>

      {/* Right panel */}
      <div
        className={cn(
          "flex-1 flex items-center justify-center p-8",
          "bg-white!",
        )}
      >
        <div className={cn("preserve-29")}>
          <div className="lg:hidden mb-8">
            <Logo dark />
          </div>

          {stage === "locked" ? (
            <div className="flex flex-col gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-danger-bg text-2xl">🔒</div>
              <Text className="text-2xl font-bold text-heading">Account locked</Text>
              <Text className="text-sm leading-relaxed text-muted">
                The security code was wrong 3 times, so we locked the account to keep it safe.
                Ask your Admin to unlock it, or try again in 15 minutes. This is saved in the Audit Log.
              </Text>
              <Button type="button" onClick={restart} className="h-11 rounded-lg bg-brand text-sm font-bold text-white">
                Back to log in
              </Button>
            </div>
          ) : stage === "code" ? (
            <div className="flex flex-col gap-4">
              <Text className="text-2xl font-bold text-heading">Enter the 6-digit code</Text>
              <Text className="text-sm leading-relaxed text-muted">
                We sent a security code to {email || "your email"}. It works for 10 minutes.
              </Text>
              <input
                autoFocus
                inputMode="numeric"
                aria-label="Security code"
                value={code}
                maxLength={6}
                onChange={(e) => verify(e.target.value.replace(/\D/g, "").slice(0, 6))}
                className="h-14 w-full rounded-xl border-2 border-border text-center text-2xl font-bold tracking-[0.6em] text-heading outline-none focus:border-brand"
                placeholder="••••••"
              />
              {error && <Text role="alert" className="text-sm text-danger">{error}</Text>}
              <div className="rounded-lg bg-brand-light px-3 py-2 text-xs text-brand">
                Sample code for this working design: <b>{demoCode}</b>
              </div>
              <div className="flex items-center justify-between">
                <Button type="button" onClick={restart} className="text-sm font-semibold text-muted hover:text-heading">← Use a different account</Button>
                <Button type="button" onClick={() => { verify(""); notify("A new code was sent") }} className="text-sm font-semibold text-brand">Send a new code</Button>
              </div>
            </div>
          ) : (
          <>
          <Text className={cn("text-heading!", "preserve-30")}>
            Welcome back
          </Text>
          <Text className={cn("text-muted!", "preserve-31")}>
            Sign in to your Extria admin account.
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

            <div className="flex flex-col gap-[6px]">
              <div className="flex justify-between items-center">
                <Text className={cn("text-body!", "preserve-42")}>
                  PASSWORD
                </Text>
                <Button
                  type="button"
                  onClick={() => onNavigate("forgot-password")}
                  className={cn("text-brand!", "preserve-43")}
                >
                  Forgot password?
                </Button>
              </div>
              <DesignInput
                type={showPass ? "text" : "password"}
                value={password}
                onChange={setPassword}
                placeholder="••••••••"
                suffix={
                  <Button
                    type="button"
                    onClick={() => setShowPass(!showPass)}
                    className={cn("text-shade-9ca3af!", "preserve-44")}
                  >
                    {showPass ? <EyeOffIcon /> : <EyeIcon />}
                  </Button>
                }
              />
            </div>

            <Button
              type="submit"
              disabled={isLoading}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLElement).style.background =
                  "var(--color-brand-hover)")
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLElement).style.background =
                  "var(--color-brand)")
              }
              className={cn("bg-brand", "text-white!", "preserve-45")}
            >
              Log in
            </Button>
            {error && (
              <Text role="alert" className="text-danger text-sm">
                {error}
              </Text>
            )}
          </form>

          </>
          )}

          <Text className={cn("text-shade-9ca3af!", "preserve-46")}>
            Accounts are created by your administrator.
          </Text>
        </div>
      </div>
    </div>
  )
}
