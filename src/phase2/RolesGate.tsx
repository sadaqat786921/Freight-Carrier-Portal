import { useEffect, useState, useSyncExternalStore, type ReactNode } from "react"
import { Lock, LockOpen, ShieldAlert, ShieldCheck, Smartphone } from "lucide-react"
import Text from "@/components/ui/Text"
import { Btn, inputCls, useToast } from "@/phase2/ui"

/*
 * Two-step check for Settings › Users & Roles.
 * A 6-digit code is sent by SMS to the signed-in person's phone. Without it the section stays locked.
 * Sample only: the demo code is 482193. Replace with the real SMS / OTP service.
 */
const DEMO_CODE = "482193"
const PHONE = "+34 6•• ••• 421"
const OPEN_MIN = 15
const MAX_TRIES = 3

type Gate = { state: "locked" | "sent" | "open" | "blocked"; tries: number; openUntil: number; blockedUntil: number }
let gate: Gate = { state: "locked", tries: 0, openUntil: 0, blockedUntil: 0 }
const subs = new Set<() => void>()
const set = (g: Partial<Gate>) => { gate = { ...gate, ...g }; subs.forEach((f) => f()) }
const subscribe = (f: () => void) => { subs.add(f); return () => { subs.delete(f) } }
export const useRolesGate = () => useSyncExternalStore(subscribe, () => gate)

/** Security events for the Audit Log. */
export const securityLog: { ts: string; user: string; action: string; detail: string }[] = []
const now = () => new Date().toLocaleString("en-GB", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" })
const log = (action: string, detail: string) => securityLog.unshift({ ts: now(), user: "Albert Flores", action, detail })

const mmss = (ms: number) => { const s = Math.max(0, Math.ceil(ms / 1000)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}` }

export default function RolesGate({ children }: { children: ReactNode }) {
  const g = useRolesGate()
  const [code, setCode] = useState("")
  const [resendIn, setResendIn] = useState(0)
  const [tick, setTick] = useState(Date.now())
  const [toast, show] = useToast()

  useEffect(() => {
    const t = setInterval(() => {
      const n = Date.now()
      setTick(n)
      setResendIn((r) => Math.max(0, r - 1))
      if (gate.state === "open" && n > gate.openUntil) { set({ state: "locked" }); log("Users & Roles locked", "Locked again after 15 minutes") }
      if (gate.state === "blocked" && n > gate.blockedUntil) set({ state: "locked", tries: 0 })
    }, 1000)
    return () => clearInterval(t)
  }, [])

  const send = () => {
    set({ state: "sent" }); setCode(""); setResendIn(30)
    log("Code sent", `Verification code sent by SMS to ${PHONE}`)
    show(`Code sent to ${PHONE}`)
  }
  const verify = () => {
    if (code === DEMO_CODE) {
      set({ state: "open", tries: 0, openUntil: Date.now() + OPEN_MIN * 60000 })
      log("Users & Roles opened", "Correct code entered. Open for 15 minutes")
      setCode("")
      return
    }
    const tries = g.tries + 1
    if (tries >= MAX_TRIES) {
      set({ state: "blocked", tries, blockedUntil: Date.now() + OPEN_MIN * 60000 })
      log("Users & Roles blocked", "3 wrong codes. Locked for 15 minutes. Account owner told")
    } else {
      set({ tries })
      log("Wrong code", `Wrong verification code (${MAX_TRIES - tries} tries left)`)
    }
    setCode("")
  }

  if (g.state === "open") {
    return (
      <>
        <div className="mb-4 flex items-center gap-3 rounded-xl bg-success-bg px-4 py-2.5 text-sm text-shade-15803d">
          <LockOpen size={16} />
          <span className="flex-1">Unlocked with your phone code. Locks again in <b>{mmss(g.openUntil - tick)}</b>.</span>
          <button className="font-semibold underline" onClick={() => { set({ state: "locked" }); log("Users & Roles locked", "Locked by the user") }}>Lock Now</button>
        </div>
        {children}
      </>
    )
  }

  const blocked = g.state === "blocked"
  return (
    <div className="flex min-h-[70vh] items-center justify-center">
      <div className="w-[440px] rounded-2xl border border-border bg-white p-8 text-center shadow-sm">
        <div className={blocked ? "mx-auto grid size-14 place-items-center rounded-2xl bg-danger-bg text-danger" : "mx-auto grid size-14 place-items-center rounded-2xl bg-shade-eff6ff text-brand"}>
          {blocked ? <ShieldAlert size={26} /> : <Lock size={26} />}
        </div>
        <Text as="h2" className="mt-4 text-xl font-bold text-heading">{blocked ? "Users & Roles is locked" : "Users & Roles is protected"}</Text>

        {blocked ? (
          <>
            <Text className="mt-2 text-sm text-muted">3 wrong codes were entered. For safety this section is disabled for <b className="text-heading">{mmss(g.blockedUntil - tick)}</b>. The account owner has been told.</Text>
            <Btn className="mt-6 w-full" disabled>Locked</Btn>
            <button className="mt-3 text-sm font-semibold text-brand" onClick={() => { log("Unlock requested", "Asked the account owner to unlock Users & Roles"); show("Request sent to the account owner") }}>Ask the Account Owner to Unlock</button>
          </>
        ) : g.state === "locked" ? (
          <>
            <Text className="mt-2 text-sm text-muted">Changing people, roles and access needs a second check. We will send a 6-digit code to your phone.</Text>
            <div className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-surface px-4 py-3 text-sm font-semibold text-heading"><Smartphone size={16} className="text-brand" /> {PHONE}</div>
            <Btn className="mt-5 w-full" onClick={send}>Send Code</Btn>
          </>
        ) : (
          <>
            <Text className="mt-2 text-sm text-muted">Enter the 6-digit code we sent to <b className="text-heading">{PHONE}</b>.</Text>
            <input
              aria-label="Phone code"
              autoFocus
              inputMode="numeric"
              maxLength={6}
              value={code}
              onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
              onKeyDown={(e) => { if (e.key === "Enter" && code.length === 6) verify() }}
              placeholder="••••••"
              className={inputCls + " mt-5 h-14 text-center text-2xl font-bold tracking-[0.5em]"}
            />
            {g.tries > 0 && <Text className="mt-2 text-sm font-semibold text-danger">Wrong code. {MAX_TRIES - g.tries} {MAX_TRIES - g.tries === 1 ? "try" : "tries"} left.</Text>}
            <Btn className="mt-5 w-full" disabled={code.length !== 6} onClick={verify}>Verify and Open</Btn>
            <div className="mt-3 flex justify-between text-sm">
              <button className="font-semibold text-muted" onClick={() => { set({ state: "locked" }); setCode("") }}>Cancel</button>
              <button className="font-semibold text-brand disabled:text-shade-9ca3af" disabled={resendIn > 0} onClick={send}>{resendIn > 0 ? `Send again in ${resendIn}s` : "Send Again"}</button>
            </div>
            <Text className="mt-4 text-xs text-muted">Demo code: 482193</Text>
          </>
        )}
        <div className="mt-6 flex items-center justify-center gap-1.5 text-xs text-muted"><ShieldCheck size={13} /> Every attempt is saved in the Audit Log.</div>
      </div>
      {toast}
    </div>
  )
}
