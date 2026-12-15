import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react"
import { Outlet, useLocation, useNavigate, useParams } from "react-router"
import {
  AlertTriangle, BadgeCheck, Bell, Camera, Check, CheckCircle2, ChevronDown, Clock, FileText, Landmark, LogOut, MapPin,
  Mic, MicOff, MessageSquare, ShieldCheck, Package, PhoneCall, Award, Building2, Search, Smartphone, Pause, Phone, PhoneIncoming, PhoneMissed, PhoneOff, PhoneOutgoing, Play, Plus, Send, Star, Truck, Upload, UserPlus, Wallet,
} from "lucide-react"
import Text from "@/components/ui/Text"
import { notify as toast } from "@/components/ui/Toaster"
import Logo from "@/components/common/Logo"
import Button from "@/components/ui/Button"
import { AIBox, Bar, Btn, Chips, DataTable, DetailShell, Field, Initials, KV, Modal, Panel, Row, SearchBox, Stat, Status, SubTitle, Td, Timeline, Toolbar, TwoLine, inputCls, useToast } from "@/phase2/ui"
import { CodeCheck, MiniMap, UploadBox } from "@/phase2/external/shell"
import { slug } from "@/phase2/data"
import { FleetMap, LiveMap } from "@/phase2/map"
import cn from "@/utils/cn"
import {
  FEE, carrierStore, eur, feeOf, notify, now, updateJob, updatePayout, useCarrier,
  type Call, type Job, type Payout, type Site,
} from "@/phase2/external/carrierStore"

const BASE = "/portal/carrier"
const COMPANY = "Iberia Express Cargo"

/* ============================== Live call (EXTRIA or your own drivers) ============================== */
type Live = { to: string; topic: string; ref: string; started: number }
let live: Live | null = null
const liveSubs = new Set<() => void>()
const liveSub = (f: () => void) => { liveSubs.add(f); return () => { liveSubs.delete(f) } }
const setLive = (l: Live | null) => { live = l; liveSubs.forEach((f) => f()) }
const useLive = () => useSyncExternalStore(liveSub, () => live)
/** Start a recorded call to the EXTRIA team. */
export const callExtria = (topic = "General question", ref = "") => setLive({ to: "EXTRIA", topic, ref, started: Date.now() })
/** Start a recorded call to one of your own drivers. Carriers never call customers. */
export const callDriver = (name: string, topic = "About a delivery", ref = "") => setLive({ to: name, topic, ref, started: Date.now() })
const mmss = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`
const isExtria = (c: Call) => c.who.includes("EXTRIA")

function CallBar() {
  const c = useLive()
  const go = useNavigate()
  const [t, setT] = useState(Date.now())
  const [muted, setMuted] = useState(false)
  const [held, setHeld] = useState(false)
  const [saved, setSaved] = useState<string | null>(null)
  useEffect(() => {
    if (!c) return
    const i = setInterval(() => setT(Date.now()), 1000)
    return () => clearInterval(i)
  }, [c])
  if (!c && saved) {
    return (
      <div className="fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-4 rounded-2xl bg-[#0B1020] px-5 py-3 text-white shadow-xl">
        <Text className="text-sm">Call saved in Calls with recording, transcript and summary.</Text>
        <button className="text-sm font-bold text-shade-c7d7fd" onClick={() => { go(`${BASE}/calls/${saved}`); setSaved(null) }}>Open</button>
        <button className="text-sm text-shade-9ca3af" onClick={() => setSaved(null)}>Close</button>
      </div>
    )
  }
  if (!c) return null
  const secs = Math.floor((t - c.started) / 1000)
  const connected = secs >= 3
  const toExtria = c.to === "EXTRIA"
  const first = c.to.split(" ")[0]
  const end = () => {
    const id = "c" + Date.now()
    const call: Call = {
      id, dir: connected ? "Outgoing" : "Missed",
      who: toExtria ? (connected ? "Elena Ruiz · EXTRIA Operations" : "EXTRIA Support") : `${c.to} · your driver`,
      topic: c.topic, ref: c.ref, length: connected ? mmss(Math.max(secs, 1)) : "0:00", when: `Today ${now()}`,
      summary: connected
        ? `You called ${toExtria ? "EXTRIA" : c.to} about ${c.ref ? c.ref + ": " : ""}${c.topic.toLowerCase()}. The AI adds the full summary when the transcript is ready.`
        : toExtria ? "Nobody answered. EXTRIA will call you back." : `${c.to} did not answer. They see a missed call in the driver app.`,
      lines: connected ? [["System", "This call is recorded."], toExtria ? ["Elena", "Hello Lucía, Elena from EXTRIA. How can I help?"] : [first, "Hello Lucía, I’m on the road. Go ahead."], ["You", c.topic + (c.ref ? ` (${c.ref})` : "")]] : [],
      actions: connected ? [] : [toExtria ? "Wait for EXTRIA to call back" : `Try ${first} again or send a message in the Transport Room`],
    }
    carrierStore.set((s) => ({ ...s, calls: [call, ...s.calls] }))
    setLive(null); setMuted(false); setHeld(false); setSaved(id)
  }
  return (
    <div className="fixed bottom-6 left-1/2 z-50 flex w-[620px] -translate-x-1/2 items-center gap-4 rounded-2xl bg-[#0B1020] px-5 py-3 text-white shadow-2xl">
      {toExtria ? <div className="grid size-10 place-items-center rounded-full bg-brand"><Phone size={17} /></div> : <Initials name={c.to} square={false} size={40} />}
      <div className="min-w-0 flex-1">
        <Text className="truncate text-sm font-bold">{toExtria ? "EXTRIA team" : `${c.to} · your driver`} · {c.topic}{c.ref ? ` · ${c.ref}` : ""}</Text>
        <Text className="text-xs text-shade-9ca3af">{connected ? (held ? "On hold" : `On call · ${mmss(secs)}`) : `Calling ${toExtria ? "EXTRIA" : first}…`} · <span className="text-danger">● This call is recorded</span></Text>
      </div>
      <button aria-label={muted ? "Unmute" : "Mute"} onClick={() => setMuted(!muted)} className={muted ? "grid size-10 place-items-center rounded-full bg-white text-[#0B1020]" : "grid size-10 place-items-center rounded-full bg-white/10"}>{muted ? <MicOff size={17} /> : <Mic size={17} />}</button>
      <button aria-label={held ? "Resume" : "Hold"} disabled={!connected} onClick={() => setHeld(!held)} className={held ? "grid size-10 place-items-center rounded-full bg-white text-[#0B1020]" : "grid size-10 place-items-center rounded-full bg-white/10 disabled:opacity-40"}>{held ? <Play size={17} /> : <Pause size={17} />}</button>
      <button aria-label="End call" onClick={end} className="grid size-10 place-items-center rounded-full bg-danger"><PhoneOff size={17} /></button>
    </div>
  )
}

/* ============================== Sign-in pages (same split look as the admin sign-in) ============================== */
const SIGNUP_STEPS: [string, string][] = [
  ["Password", "Your login"],
  ["Company", "Details from your call"],
  ["Company papers", "Registration, licence, insurance"],
  ["Owner ID", "ID card and selfie"],
  ["Bank account", "Where we pay you"],
  ["Vans", "At least one van"],
]

function AuthShell({ side, wide, children }: { side?: ReactNode; wide?: boolean; children: ReactNode }) {
  return (
    <div className="flex h-full">
      <div className={cn("hidden shrink-0 flex-col justify-between p-10 lg:flex", "bg-sidebar!", "preserve-25")}>
        <div className="flex items-center gap-3">
          <Logo />
          <span className="rounded-md bg-white/10 px-2 py-0.5 text-[11px] font-bold tracking-wide text-white/70">CARRIER</span>
        </div>
        {side ?? (
          <div>
            <Text className={cn("text-white!", "preserve-39")}>Get job offers, run deliveries and get paid.</Text>
            <Text className={cn("preserve-27")}>Accept jobs matched to your vans, follow every delivery with your drivers, and choose how you want to be paid.</Text>
          </div>
        )}
        {side ? <span /> : (
          <div className="flex gap-8">
            {[["1 day", "Paid early with Pay me now"], ["No fee", "When the customer has paid"], ["EU", "Spain and the EU"]].map(([n, l]) => (
              <div key={l}><Text className={cn("text-brand!", "preserve-40")}>{n}</Text><Text className={cn("preserve-41")}>{l}</Text></div>
            ))}
          </div>
        )}
      </div>
      <div className="flex flex-1 justify-center overflow-auto bg-white! p-8">
        <div className={cn("my-auto", wide ? "w-full max-w-[560px]" : "preserve-29")}>
          <div className="mb-8 lg:hidden"><Logo dark /></div>
          {children}
        </div>
      </div>
    </div>
  )
}

const AuthTitle = ({ title, sub }: { title: string; sub: string }) => (
  <>
    <Text className={cn("text-heading!", "preserve-30")}>{title}</Text>
    <Text className={cn("text-muted!", "preserve-31")}>{sub}</Text>
  </>
)

export function CarrierLogin() {
  const go = useNavigate()
  const [email, setEmail] = useState("lucia@iberiaexpress.es")
  const [pw, setPw] = useState("")
  const [show, setShow] = useState(false)
  const [step, setStep] = useState(0)
  const [err, setErr] = useState("")
  return (
    <AuthShell>
      {step === 0 ? (
        <>
          <AuthTitle title="Welcome back" sub="Sign in to your EXTRIA carrier account." />
          <div className="flex flex-col gap-4">
            <Field label="Email"><input className={inputCls} type="email" value={email} onChange={(e) => { setEmail(e.target.value); setErr("") }} /></Field>
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <Text className="text-xs font-semibold uppercase tracking-wide text-body">Password</Text>
                <button className="text-[13px] font-medium text-brand" onClick={() => go(`${BASE}/forgot`)}>Forgot password?</button>
              </div>
              <div className="relative">
                <input className={inputCls + " pr-16"} type={show ? "text" : "password"} value={pw} onChange={(e) => { setPw(e.target.value); setErr("") }} placeholder="Your password" />
                <button className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-muted" onClick={() => setShow(!show)}>{show ? "Hide" : "Show"}</button>
              </div>
            </div>
            <Btn className="mt-1 h-11 w-full justify-center" onClick={() => (!email.includes("@") ? setErr("Please enter your email.") : !pw ? setErr("Please enter your password.") : setStep(1))}>Sign In</Btn>
            {err && <Text role="alert" className="text-sm font-semibold text-danger">{err}</Text>}
          </div>
          <div className="mt-6 rounded-xl bg-surface px-4 py-3 text-center text-sm text-body">
            First time here? <button className="font-semibold text-brand" onClick={() => go(`${BASE}/signup`)}>Open your invitation</button>
          </div>
        </>
      ) : (
        <>
          <AuthTitle title="Check it’s you" sub="For your safety we sent a code to the phone ending in 421." />
          <CodeCheck to="your phone" onDone={() => go(BASE)} />
          <button className="mt-5 text-sm font-semibold text-muted hover:text-heading" onClick={() => setStep(0)}>← Use a different account</button>
        </>
      )}
      <Text className={cn("text-shade-9ca3af!", "preserve-46")}>Carrier accounts are opened from an EXTRIA invitation.</Text>
    </AuthShell>
  )
}

export function CarrierForgot() {
  const go = useNavigate()
  const [step, setStep] = useState(0)
  const [pw, setPw] = useState("")
  return (
    <AuthShell>
      {step === 0 && (
        <>
          <AuthTitle title="Reset your password" sub="We send a code to your email to check it is you." />
          <div className="flex flex-col gap-4">
            <Field label="Email"><input className={inputCls} defaultValue="lucia@iberiaexpress.es" /></Field>
            <CodeCheck to="your email" onDone={() => setStep(1)} />
          </div>
        </>
      )}
      {step === 1 && (
        <>
          <AuthTitle title="Choose a new password" sub="Use at least 8 characters." />
          <div className="flex flex-col gap-4">
            <Field label="New password"><input className={inputCls} type="password" value={pw} onChange={(e) => setPw(e.target.value)} placeholder="At least 8 characters" /></Field>
            <Btn className="h-11 w-full justify-center" disabled={pw.length < 8} onClick={() => setStep(2)}>Save New Password</Btn>
          </div>
        </>
      )}
      {step === 2 && (
        <div className="flex flex-col items-start gap-4">
          <div className="grid size-14 place-items-center rounded-2xl bg-success-bg text-success"><CheckCircle2 size={28} /></div>
          <AuthTitle title="Password changed" sub="You can now sign in with your new password." />
          <Btn className="h-11 w-full justify-center" onClick={() => go(`${BASE}/login`)}>Back to Sign In</Btn>
        </div>
      )}
      {step < 2 && <button className="mt-6 text-sm font-semibold text-muted hover:text-heading" onClick={() => go(`${BASE}/login`)}>← Back to sign in</button>}
    </AuthShell>
  )
}

/* ============================== Layout (same sidebar as the EXTRIA admin) ============================== */
const NAV: { label: string; items: { to: string; text: string; icon: typeof Truck }[] }[] = [
  { label: "Main", items: [{ to: "", text: "Jobs", icon: Package }, { to: "/tracking", text: "Live Tracking", icon: MapPin }, { to: "/calls", text: "Calls", icon: PhoneCall }] },
  { label: "Fleet", items: [{ to: "/fleet", text: "Vans & Drivers", icon: Truck }, { to: "/report", text: "Report Card", icon: Award }] },
  { label: "Finance & Account", items: [{ to: "/payments", text: "Payments", icon: Wallet }, { to: "/account", text: "Account & Documents", icon: Building2 }] },
]
const sectionOf = (path: string) => {
  const seg = path.replace(BASE, "").split("/")[1] || ""
  return NAV.flatMap((g) => g.items).find((i) => i.to === (seg ? "/" + seg : "")) || NAV[0].items[0]
}

/* Page frame used inside the layout: the page name sits in the top bar, like the admin pages. */
function PortalPage({ title, sub, right, children }: { title: string; sub?: string; right?: ReactNode; children: ReactNode }) {
  const loc = useLocation()
  const isDetail = loc.pathname.replace(BASE, "").split("/").filter(Boolean).length > 1
  return (
    <div className="flex flex-col gap-5 p-6">
      <div className="flex min-h-9 items-center justify-between gap-4">
        <div>
          {isDetail ? <Text as="h2" className="text-xl font-bold text-heading">{title}</Text> : <Text as="h2" className="sr-only">{title}</Text>}
          {sub && <Text className={cn("text-sm text-muted", isDetail && "mt-0.5")}>{sub}</Text>}
        </div>
        {right && <div className="flex items-center gap-2">{right}</div>}
      </div>
      {children}
    </div>
  )
}

export function CarrierLayout() {
  const go = useNavigate()
  const loc = useLocation()
  const s = useCarrier()
  const [bell, setBell] = useState(false)
  const [menu, setMenu] = useState(false)
  const unread = s.notifs.filter((n) => !n.read).length
  const current = sectionOf(loc.pathname)
  const badges: Record<string, number> = {
    "": s.jobs.filter((j) => j.status === "Offer").length,
    "/payments": s.payouts.filter((p) => ["Choose how to be paid", "Upload your invoice", "On Hold"].includes(p.status)).length,
    "/calls": s.calls.filter((c) => c.dir === "Missed").length,
  }
  const close = () => { setBell(false); setMenu(false) }
  return (
    <div className="extria-shell">
      <aside className="extria-sidebar">
        <div className="extria-logo-block"><Logo /></div>
        <div className="extria-nav-section extria-nav-scroll">
          {NAV.map((g) => (
            <div key={g.label} className="extria-nav-group">
              <Text className="extria-nav-label">{g.label}</Text>
              <nav className="extria-nav">
                {g.items.map(({ to, text, icon: Icon }) => {
                  const active = current.to === to
                  const count = badges[to] || 0
                  return (
                    <Button key={to} onClick={() => { close(); go(`${BASE}${to}`) }} className={active ? "extria-nav-item extria-nav-item--active" : "extria-nav-item"}>
                      <Icon size={17} />
                      {text}
                      {count > 0 && <span className={active ? "extria-badge extria-badge--active" : to === "/calls" ? "extria-badge extria-badge--alert" : "extria-badge"}>{count}</span>}
                    </Button>
                  )
                })}
              </nav>
            </div>
          ))}
        </div>
        <div className="extria-profile-area">
          <div className="extria-profile-divider" />
          <Button className={menu ? "extria-profile-btn extria-profile-btn--open" : "extria-profile-btn"} onClick={() => { setMenu(!menu); setBell(false) }}>
            <div className="extria-avatar">LN</div>
            <div className="extria-profile-text">
              <Text className="extria-profile-name">Lucía Navarro</Text>
              <Text className="extria-profile-role">Carrier owner</Text>
            </div>
            <ChevronDown size={14} className={`shrink-0 text-white/40 transition-transform ${menu ? "rotate-180" : ""}`} />
          </Button>
          {menu && (
            <div className="extria-account-menu">
              <Button className="extria-account-item" onClick={() => { close(); go(`${BASE}/account`) }}><Building2 size={15} /> Account & Documents</Button>
              <Button className="extria-account-item" onClick={() => { close(); go("/portal/carrier-app") }}><Smartphone size={15} /> Carrier Phone App</Button>
              <div className="extria-menu-divider" />
              <Button className="extria-account-item extria-account-item--danger" onClick={() => { close(); go(`${BASE}/login`) }}><LogOut size={15} /> Log out</Button>
            </div>
          )}
        </div>
      </aside>

      <div className="extria-main">
        <header className="extria-topbar">
          <div className="extria-topbar-title"><Text as="h1" className="extria-page-title">{current.text}</Text></div>
          <div className="preserve-265" />
          <div className="extria-search-wrap">
            <Search size={14} className="extria-search-icon" />
            <input type="text" placeholder="Go to a section..." aria-label="Go to a section" className="extria-search-input"
              onKeyDown={(e) => {
                if (e.key !== "Enter") return
                const q = e.currentTarget.value.trim().toLowerCase()
                const hit = NAV.flatMap((g) => g.items).find((i) => i.text.toLowerCase().includes(q))
                if (q && hit) { go(`${BASE}${hit.to}`); e.currentTarget.value = "" } else toast("No section matches that. Try Jobs, Payments or Calls.")
              }} />
          </div>
          <div className="relative">
            <Button className="extria-bell-btn" aria-label="Notifications" onClick={() => { setBell(!bell); setMenu(false) }}>
              <Bell size={18} />
              {unread > 0 && <span className="extria-bell-dot" />}
            </Button>
            {bell && (
              <div className="absolute right-0 top-11 z-40 w-96 rounded-2xl border border-border bg-white p-2 shadow-xl">
                <div className="flex items-center justify-between px-3 py-2">
                  <Text className="font-bold text-heading">Notifications</Text>
                  <button className="text-xs font-semibold text-brand" onClick={() => carrierStore.set((x) => ({ ...x, notifs: x.notifs.map((n) => ({ ...n, read: true })) }))}>Mark all as read</button>
                </div>
                {s.notifs.map((n) => (
                  <button key={n.id} onClick={() => { carrierStore.set((x) => ({ ...x, notifs: x.notifs.map((m) => (m.id === n.id ? { ...m, read: true } : m)) })); setBell(false); go(n.link) }}
                    className={cn("flex w-full gap-3 rounded-xl px-3 py-2.5 text-left hover:bg-surface", !n.read && "bg-shade-f8faff")}>
                    <span className={cn("mt-1.5 size-2 shrink-0 rounded-full", n.read ? "bg-transparent" : "bg-brand")} />
                    <span className="flex-1"><Text className="text-sm text-heading">{n.text}</Text><Text className="text-xs text-muted">{n.when}</Text></span>
                  </button>
                ))}
              </div>
            )}
          </div>
          <Button className="extria-topbar-avatar" onClick={() => { setMenu(!menu); setBell(false) }}>LN</Button>
          <div className="preserve-266">
            <Button onClick={() => callExtria()} className={cn("flex items-center gap-1.5 rounded-lg bg-brand px-4 py-2.5 text-sm font-bold text-white transition-all hover:bg-brand-hover", "preserve-264")}>
              <Phone size={15} /> Call EXTRIA
            </Button>
          </div>
        </header>
        <main className="extria-content bg-canvas" onClick={() => { if (bell || menu) close() }}>
          <Outlet />
          <CallBar />
        </main>
      </div>
    </div>
  )
}

/* ============================== Sign-up from the invitation ============================== */
export function CarrierSignup() {
  const go = useNavigate()
  const [step, setStep] = useState(0)
  const [vans, setVans] = useState(["4821 KLM"])
  const [checking, setChecking] = useState(false)
  const [up, setUp] = useState<Record<string, boolean>>({})
  const [photos, setPhotos] = useState(false)
  const [iban, setIban] = useState("ES76 2100 0418 4502 0005 4410")
  const [holder, setHolder] = useState("Iberia Express Cargo S.L.")
  const papers = ["Company registration", "Transport licence", "Goods-in-transit insurance"]
  const holderOk = holder.trim().toLowerCase().startsWith("iberia express cargo")
  const done = step === 7
  const Head = ({ title, sub }: { title: string; sub: string }) => (
    <div className="mb-6">
      <Text className="text-xs font-bold uppercase tracking-wide text-brand">Step {step} of {SIGNUP_STEPS.length}</Text>
      <Text className="mt-1.5 text-2xl font-extrabold text-heading">{title}</Text>
      <Text className="mt-1 text-sm leading-relaxed text-muted">{sub}</Text>
    </div>
  )
  const Foot = ({ next, label = "Continue", disabled, icon }: { next?: () => void; label?: string; disabled?: boolean; icon?: ReactNode }) => (
    <div className="mt-8 flex items-center justify-between border-t border-border pt-5">
      <Btn kind="outline" onClick={() => setStep(step - 1)}>Back</Btn>
      {next && <Btn disabled={disabled} icon={icon} onClick={next}>{label}</Btn>}
    </div>
  )
  const side = (
    <div className="flex flex-col gap-8">
      <div>
        <Text className="text-[26px] font-extrabold leading-tight text-white">{done ? "You’re all set" : "Join the EXTRIA carrier network"}</Text>
        <Text className="mt-2 text-sm leading-relaxed text-white/50">Invitation for {COMPANY} S.L. · lucia@iberiaexpress.es</Text>
      </div>
      <div className="flex flex-col">
        {SIGNUP_STEPS.map(([name, hint], i) => {
          const n = i + 1
          const state = done || step > n ? "done" : step === n ? "now" : "next"
          return (
            <div key={name} className="flex gap-3">
              <div className="flex flex-col items-center">
                <div className={cn("grid size-8 shrink-0 place-items-center rounded-full text-xs font-bold",
                  state === "done" ? "bg-success text-white" : state === "now" ? "bg-brand text-white" : "bg-white/10 text-white/50")}>
                  {state === "done" ? <Check size={15} /> : n}
                </div>
                {i < SIGNUP_STEPS.length - 1 && <div className={cn("my-1 h-6 w-px", state === "done" ? "bg-success/60" : "bg-white/15")} />}
              </div>
              <div className="pt-1">
                <Text className={cn("text-sm font-semibold", state === "next" ? "text-white/50" : "text-white")}>{name}</Text>
                <Text className="text-xs text-white/40">{hint}</Text>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
  return (
    <AuthShell side={side} wide>
      {step === 0 && (
        <div>
          <span className="rounded-full bg-brand-light px-3 py-1 text-xs font-bold text-brand">You’re invited</span>
          <Text className="mt-4 text-[28px] font-extrabold leading-tight text-heading">Welcome to EXTRIA, Lucía</Text>
          <Text className="mt-2 text-sm leading-relaxed text-body">EXTRIA invited {COMPANY} S.L. to join as a carrier. Finish these steps to start receiving job offers. Your answers from the onboarding call are already filled in.</Text>
          <div className="mt-6 rounded-2xl border border-border p-5">
            <Text className="text-xs font-bold uppercase tracking-wide text-muted">Have these ready</Text>
            <div className="mt-3 grid grid-cols-2 gap-3">
              {([[FileText, "Company papers", "Registration, licence, insurance"], [Camera, "Your ID card", "And a phone for a selfie"], [Landmark, "Company bank account", "IBAN in the company’s name"], [Truck, "Van papers", "For at least one van"]] as const).map(([Icon, t, d]) => (
                <div key={t} className="flex gap-3 rounded-xl bg-surface p-3">
                  <div className="grid size-9 shrink-0 place-items-center rounded-lg bg-white text-brand"><Icon size={17} /></div>
                  <div><Text className="text-sm font-semibold text-heading">{t}</Text><Text className="text-xs text-muted">{d}</Text></div>
                </div>
              ))}
            </div>
          </div>
          <Btn className="mt-8 h-11 w-full justify-center" onClick={() => setStep(1)}>Start</Btn>
          <Text className="mt-4 text-center text-xs text-muted">Already have an account? <button className="font-semibold text-brand" onClick={() => go(`${BASE}/login`)}>Sign in</button></Text>
        </div>
      )}
      {step === 1 && (
        <div>
          <Head title="Create your password" sub="You sign in with your email and this password. We then send a code to your phone each time." />
          <div className="flex flex-col gap-4">
            <Field label="Email"><input className={inputCls} defaultValue="lucia@iberiaexpress.es" disabled /></Field>
            <Field label="Password"><input type="password" className={inputCls} defaultValue="secretpass" /></Field>
            <label className="flex items-center gap-2 text-sm text-body"><input type="checkbox" defaultChecked /> I accept the Carrier Terms</label>
            <CodeCheck to="your email" onDone={() => setStep(2)} />
          </div>
          <Foot />
        </div>
      )}
      {step === 2 && (
        <div>
          <Head title="Company details" sub="Filled in from your onboarding call. Please check them." />
          <div className="grid grid-cols-2 gap-4">
            <Field label="Company"><input className={inputCls} defaultValue="Iberia Express Cargo S.L." /></Field>
            <Field label="Tax number (CIF)"><input className={inputCls} defaultValue="B-87451230" /></Field>
            <Field label="Base"><input className={inputCls} defaultValue="Madrid, Spain" /></Field>
            <Field label="Office phone"><input className={inputCls} defaultValue="+34 910 552 140" /></Field>
            <Field label="Service area"><input className={inputCls} defaultValue="Spain, France, Germany" /></Field>
            <Field label="Vehicle types"><input className={inputCls} defaultValue="Van, Light Commercial, Refrigerated" /></Field>
          </div>
          <Foot next={() => setStep(3)} label="Looks Right" />
        </div>
      )}
      {step === 3 && (
        <div>
          <Head title="Company papers" sub="The AI reads the expiry dates and reminds you 30 and 7 days before they run out." />
          <div className="flex flex-col gap-3">
            {papers.map((n) => <UploadBox key={n} label={n} done={up[n]} onDone={() => setUp({ ...up, [n]: true })} />)}
          </div>
          <Foot next={() => setStep(4)} disabled={papers.some((p) => !up[p])} />
        </div>
      )}
      {step === 4 && (
        <div>
          <Head title="Owner ID check" sub="A photo of your ID card or passport and a selfie. We check they match." />
          <div className="grid grid-cols-2 gap-4">
            {["ID card or passport", "Selfie"].map((n) => (
              <div key={n} className={cn("flex h-40 flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed", photos ? "border-shade-a7f3d0 bg-shade-ecfdf5 text-success" : "border-border bg-surface text-muted")}>
                {photos ? <CheckCircle2 size={26} /> : <Camera size={26} />}<Text className="text-sm font-semibold">{n}{photos ? " · taken" : ""}</Text>
              </div>
            ))}
          </div>
          {photos ? <Foot next={() => setStep(5)} /> : <Foot next={() => setPhotos(true)} label="Take Photos" icon={<Camera size={14} />} />}
        </div>
      )}
      {step === 5 && (
        <div>
          <Head title="Bank account for your payouts" sub="The account must be in the company’s name. We check the owner of the account matches your company." />
          <div className="flex flex-col gap-4">
            <Field label="IBAN"><input className={inputCls} value={iban} onChange={(e) => setIban(e.target.value)} /></Field>
            <Field label="Account holder"><input className={inputCls} value={holder} onChange={(e) => setHolder(e.target.value)} /></Field>
            <div className={cn("flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold", holderOk ? "bg-success-bg text-shade-15803d" : "bg-danger-bg text-danger")}>
              {holderOk ? <><CheckCircle2 size={16} /> The account holder matches {COMPANY} S.L.</> : <><AlertTriangle size={16} /> The account holder must be the company. Please use the company’s bank account.</>}
            </div>
          </div>
          <Foot next={() => setStep(6)} disabled={!holderOk || iban.replace(/\s/g, "").length < 15} />
        </div>
      )}
      {step === 6 && (
        <div>
          <Head title="Add your vans" sub="You need at least one van to receive jobs. You can add more vans and your drivers later." />
          <div className="flex flex-col gap-4">
            {vans.map((v, i) => (
              <div key={i} className="rounded-2xl border border-border p-4">
                <Text className="mb-3 text-sm font-bold text-heading">Van {i + 1}</Text>
                <div className="grid grid-cols-3 gap-3">
                  <Field label="Plate"><input className={inputCls} value={v} onChange={(e) => setVans(vans.map((x, j) => (j === i ? e.target.value : x)))} placeholder="e.g. 7310 HJP" /></Field>
                  <Field label="Type"><select className={inputCls}><option>Light Commercial</option><option>Refrigerated van</option><option>Van</option><option>Box truck</option></select></Field>
                  <Field label="Max load"><input className={inputCls} defaultValue="3.5 t" /></Field>
                </div>
                <div className="mt-3"><UploadBox label="Vehicle papers" done={!!v.trim()} hint="Tap to upload" /></div>
              </div>
            ))}
            <Btn kind="outline" className="w-fit" icon={<Plus size={14} />} onClick={() => setVans([...vans, ""])}>Add Another Van</Btn>
          </div>
          <Foot next={() => { setStep(7); setChecking(true); window.setTimeout(() => setChecking(false), 1800) }} label="Finish" disabled={!vans.some((v) => v.trim())} />
        </div>
      )}
      {step === 7 && checking && (
        <div>
          <Text className="text-2xl font-extrabold text-heading">Checking your papers…</Text>
          <Text className="mt-1 text-sm text-muted">Until every check passes, the account stays inactive and gets no job offers.</Text>
          <div className="mt-6 flex flex-col gap-2">
            {["Company registration and owners", "Owner ID and selfie", "Sanctions lists", "Transport licence and insurance", "Bank account owner"].map((n) => (
              <div key={n} className="flex items-center gap-3 rounded-xl border border-border px-4 py-3 text-sm text-body"><span className="h-4 w-4 animate-spin rounded-full border-2 border-brand border-t-transparent" />{n}</div>
            ))}
          </div>
        </div>
      )}
      {step === 7 && !checking && (
        <div className="flex flex-col items-center text-center">
          <div className="grid size-16 place-items-center rounded-full bg-success-bg text-success"><BadgeCheck size={32} /></div>
          <Text className="mt-4 text-2xl font-extrabold text-heading">You’re verified and active</Text>
          <Text className="mt-2 max-w-md text-sm leading-relaxed text-muted">Job offers arrive by notification and email. Next, add your drivers (each gets their own app login and ID check) and a dispatcher login for your office.</Text>
          <div className="mt-6 flex w-full gap-3">
            <Btn kind="outline" className="h-11 flex-1 justify-center" onClick={() => go(`${BASE}/fleet`)}>Add Drivers</Btn>
            <Btn className="h-11 flex-1 justify-center" onClick={() => go(BASE)}>Go to Jobs</Btn>
          </div>
        </div>
      )}
    </AuthShell>
  )
}

/* ============================== Live tracking (all your vans on the road) ============================== */
const trackOf = (j: Job) => (j.problem ? "problem" : j.risk ? "delay" : j.status === "Delivered" ? "done" : j.status === "Assigned" ? "waiting" : "ok") as "problem" | "delay" | "done" | "waiting" | "ok"
const statusOf = (j: Job) => (j.problem ? "Problem" : j.risk ? "At Risk" : j.status === "On the Road" || j.status === "Picked Up" ? "On Time" : j.status)

export function CarrierTracking() {
  const go = useNavigate()
  const s = useCarrier()
  const live = s.jobs.filter((j) => ["Assigned", "Picked Up", "On the Road"].includes(j.status))
  const POS: [number, number][] = [[585, 345], [150, 495], [745, 228], [330, 400], [820, 175]]
  return (
    <PortalPage title="Live tracking" sub="All your vans on a delivery right now. Positions come from the driver app. Click a van to open its delivery.">
      <div className="grid grid-cols-4 gap-4">
        <Stat label="On a delivery" value={live.length} sub="Vans with a job now" />
        <Stat label="On time" value={live.filter((j) => !j.risk && !j.problem).length} sub="No delay expected" subColor="var(--color-success)" />
        <Stat label="At risk" value={live.filter((j) => j.risk).length} sub="Running late" subColor="#D97706" />
        <Stat label="Problems" value={live.filter((j) => j.problem).length} sub="EXTRIA is helping" subColor="var(--color-danger)" />
      </div>
      <div className="grid grid-cols-3 gap-5">
        <div className="col-span-2">
          <FleetMap height={540} onOpen={(id) => go(`${BASE}/jobs/${id}`)}
            items={live.map((j, i) => ({
              id: j.id, ref: j.ref, state: (j.problem ? "problem" : j.risk ? "delay" : "ok") as "problem" | "delay" | "ok", pos: POS[i] || [500, 300],
              label: `${j.ref} · ${j.problem ? "Stopped" : j.status === "Assigned" ? "Pickup " + j.pickup.replace(/^(Today|Tomorrow) /, "") : "ETA " + j.eta.replace(/^(Today|Tomorrow) /, "")}`,
            }))} />
        </div>
        <div className="flex flex-col gap-3">
          {live.length === 0 && <Panel><Text className="text-sm text-muted">No vans on a delivery right now.</Text></Panel>}
          {live.map((j) => (
            <div key={j.id} className="rounded-2xl bg-white p-4 preserve-2">
              <button onClick={() => go(`${BASE}/jobs/${j.id}`)} className="w-full text-left">
                <div className="flex items-center justify-between gap-2"><Text className="font-bold text-heading">{j.ref}</Text><Status value={statusOf(j)} /></div>
                <Text className="mt-1 text-sm text-body">{j.from.split(",")[0]} → {j.to.split(",")[0]}</Text>
                <Text className="mt-0.5 text-xs text-muted">Van {j.van} · {j.driver || "No driver yet"} · {j.status === "Assigned" ? `Pickup ${j.pickup}` : `Arriving ${j.eta}`}</Text>
                {(j.problem || j.risk) && <Text className={cn("mt-2 text-xs font-semibold", j.problem ? "text-danger" : "text-shade-d97706")}>{j.problem || j.risk}</Text>}
                <div className="mt-3"><Bar value={Math.round(j.progress * 100)} color={j.problem ? "var(--color-danger)" : j.risk ? "var(--color-warning)" : "var(--color-brand)"} /></div>
              </button>
              <div className="mt-3 flex gap-2">
                {j.driver && <Btn kind="outline" icon={<Phone size={14} />} onClick={() => callDriver(j.driver, "About this delivery", j.ref)}>Call {j.driver.split(" ")[0]}</Btn>}
                <Btn kind="soft" onClick={() => go(`${BASE}/jobs/${j.id}`)}>Open</Btn>
              </div>
            </div>
          ))}
        </div>
      </div>
    </PortalPage>
  )
}

/* ============================== Jobs ============================== */
const declineReasons = ["No van free", "No driver free", "Route not covered", "Price too low", "Other"]

export function CarrierHome() {
  const go = useNavigate()
  const s = useCarrier()
  const [tab, setTab] = useState<"In progress" | "Delivered">("In progress")
  const [q, setQ] = useState("")
  const offers = s.jobs.filter((j) => j.status === "Offer")
  const running = s.jobs.filter((j) => j.status !== "Offer" && j.status !== "Delivered")
  const done = s.jobs.filter((j) => j.status === "Delivered")
  const toChoose = s.payouts.filter((p) => p.status === "Choose how to be paid" || p.status === "Upload your invoice")
  const owed = s.payouts.filter((p) => !["Paid", "Paid Early", "Delivery running"].includes(p.status)).reduce((a, p) => a + p.amount, 0)
  const list = (tab === "Delivered" ? done : running).filter((a) => !q.trim() || [a.ref, a.from, a.to, a.customer, a.driver, a.van].join(" ").toLowerCase().includes(q.trim().toLowerCase()))
  const attention = running.filter((r) => r.risk || r.problem).length
  return (
    <PortalPage title="Jobs" sub="New offers matched to your vans, and your deliveries." right={<Btn kind="outline" icon={<MapPin size={14} />} onClick={() => go(`${BASE}/tracking`)}>Live Tracking</Btn>}>
      <div className="grid grid-cols-4 gap-4">
        <Stat label="New offers" value={offers.length} sub="Reply before they expire" pill={offers.length ? "New" : undefined} onClick={() => document.getElementById("offers")?.scrollIntoView({ behavior: "smooth" })} />
        <Stat label="On the road" value={running.length} sub={attention ? `${attention} needs attention` : "All on time"} subColor={attention ? "#D97706" : "var(--color-success)"} onClick={() => go(`${BASE}/tracking`)} />
        <Stat label="Choose how to be paid" value={toChoose.length} sub="After delivery" subColor={toChoose.length ? "#D97706" : undefined} onClick={() => go(`${BASE}/payments`)} />
        <Stat label="Money owed to you" value={eur(owed)} sub="See Payments" onClick={() => go(`${BASE}/payments`)} />
      </div>
      {toChoose.length > 0 && (
        <div className="flex items-center gap-3 rounded-2xl border border-shade-fde68a bg-warning-bg px-5 py-3">
          <Wallet size={18} className="text-shade-d97706" />
          <Text className="flex-1 text-sm text-heading"><b>{toChoose.length} delivered {toChoose.length === 1 ? "job needs" : "jobs need"} your action</b> to get paid: upload the invoice or choose Pay me now or Wait.</Text>
          <Btn onClick={() => go(`${BASE}/payments/${toChoose[0].id}`)}>Open</Btn>
        </div>
      )}
      <div id="offers"><Panel title={`New job offers (${offers.length})`}>
        <div className="flex flex-col gap-3">
          {offers.length === 0 && <Text className="py-6 text-center text-sm text-muted">No new offers right now. We send a notification when one arrives.</Text>}
          {offers.map((o) => (
            <div key={o.id} className="flex items-center gap-5 rounded-xl border border-border p-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-light text-brand"><Truck size={20} /></div>
              <div className="flex-1">
                <Text className="font-bold text-heading">{o.from} → {o.to}</Text>
                <Text className="mt-0.5 text-xs text-muted">{o.ref} · Pickup {o.pickup} · {o.goods}</Text>
                <span className="mt-1.5 inline-block rounded-full bg-neutral-bg px-2.5 py-0.5 text-xs font-semibold text-body">{o.category} · needs {o.needs}</span>
              </div>
              <div className="text-right"><Text className="text-xl font-extrabold text-heading">{eur(o.price)}</Text><Text className="flex items-center justify-end gap-1 text-xs font-semibold text-shade-d97706"><Clock size={12} /> {o.expires} min left</Text></div>
              <div className="flex gap-2">
                <Btn kind="outline" onClick={() => go(`${BASE}/jobs/${o.id}`)}>See Details</Btn>
                <Btn onClick={() => go(`${BASE}/jobs/${o.id}`)}>Accept</Btn>
              </div>
            </div>
          ))}
        </div>
      </Panel></div>
      <Toolbar>
        <Chips options={["In progress", "Delivered"] as const} value={tab} onChange={setTab} counts={{ "In progress": running.length, Delivered: done.length }} />
        <SearchBox value={q} onChange={setQ} placeholder="Search by reference, city, customer, driver or van" />
      </Toolbar>
      <DataTable head={["Reference", "Route", "Customer", "Driver", "Van", tab === "Delivered" ? "Delivered" : "Arrival", "Status"]} isEmpty={list.length === 0} empty="Nothing here.">
        {list.map((a) => (
          <Row key={a.id} onClick={() => go(`${BASE}/jobs/${a.id}`)}>
            <Td className="font-bold text-heading">{a.ref}</Td><Td>{a.from.split(",")[0]} → {a.to.split(",")[0]}</Td><Td>{a.customer}</Td>
            <Td>{a.driver || <span className="font-semibold text-shade-d97706">Add a driver</span>}</Td><Td>{a.van || "—"}</Td><Td>{a.eta}</Td>
            <Td><Status value={statusOf(a)} /></Td>
          </Row>
        ))}
      </DataTable>
    </PortalPage>
  )
}

/* ============================== One job (same page layout as the admin delivery page) ============================== */
function SiteCard({ title, site }: { title: string; site: Site }) {
  return (
    <div className="rounded-2xl border border-border p-5">
      <Text className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-muted"><MapPin size={13} /> {title}</Text>
      <Text className="mt-1 text-lg font-bold text-heading">{site.name}</Text>
      <div className="mt-3"><KV cols={1} items={[["Goods entrance", site.entrance], ["Check-in", site.checkin], ["Opening hours", site.hours], ["Safety", site.safety]]} /></div>
    </div>
  )
}

function JobHeader({ j }: { j: Job }) {
  return (
    <div className="flex items-center gap-5">
      <div className="grid size-16 shrink-0 place-items-center rounded-2xl bg-brand-light text-brand"><Truck size={28} /></div>
      <div className="flex-1">
        <Text as="h2" className="text-xl font-bold text-heading">{j.from} → {j.to}</Text>
        <Text className="mt-1 text-sm text-muted">{j.customer} · {j.goods}</Text>
        <span className="mt-2 inline-block rounded-full bg-neutral-bg px-2.5 py-0.5 text-xs font-semibold text-body">{j.category} · needs {j.needs}</span>
      </div>
      {[[eur(j.price), "You get paid"], [j.pickup.replace(/^(Today|Tomorrow) /, (m) => m), "Pickup"], [j.deliverBy, "Deliver by"]].map(([v, k]) => (
        <div key={k} className="rounded-xl bg-shade-eff6ff px-5 py-3 text-center">
          <Text className="text-lg font-extrabold text-brand">{v}</Text>
          <Text className="text-xs font-semibold text-muted">{k}</Text>
        </div>
      ))}
    </div>
  )
}

export function CarrierJob() {
  const { id } = useParams()
  return <JobPage key={id} />
}

function JobPage() {
  const { id } = useParams()
  const go = useNavigate()
  const s = useCarrier()
  const j = s.jobs.find((x) => x.id === id)
  const [tab, setTab] = useState("overview")
  const [van, setVan] = useState("")
  const [driver, setDriver] = useState("")
  const [decline, setDecline] = useState(false)
  const [reason, setReason] = useState("")
  const [problem, setProblem] = useState(false)
  const [pKind, setPKind] = useState("Van broke down")
  const [pText, setPText] = useState("")
  const [msg, setMsg] = useState("")
  const [addDriver, setAddDriver] = useState(false)
  const [extra, setExtra] = useState(false)
  const [toast, show] = useToast()
  const roomEnd = useRef<HTMLDivElement>(null)
  if (!j) return <PortalPage title="Job not found"><Btn className="w-fit" onClick={() => go(BASE)}>Back to Jobs</Btn></PortalPage>
  const payout = s.payouts.find((p) => p.jobId === j.id)
  const vanOk = (v: (typeof s.vans)[number]) => v.papers !== "Expired" && v.papers !== "Checking" && v.status !== "Maintenance" && v.status !== "Not available today"
  const steps = ["Assigned", "Picked Up", "On the Road", "Delivered"]
  const at = steps.indexOf(j.status)
  const sendMsg = () => {
    if (!msg.trim()) return
    updateJob(j.id, { room: [...j.room, { who: "Lucía Navarro (you)", text: msg.trim(), time: now() }] })
    setMsg("")
    window.setTimeout(() => roomEnd.current?.scrollIntoView({ behavior: "smooth" }), 50)
  }

  /* ----- Offer: accept with van & driver, or decline ----- */
  if (j.status === "Offer") {
    const chosenVan = s.vans.find((v) => v.plate === van)
    return (
      <DetailShell backLabel="Jobs" onBack={() => go(BASE)} crumb={j.ref} status={<Status value="New offer" />}
        tabs={[["overview", "Accept the Job"], ["sites", "Pickup & Drop-off"], ["documents", "Documents"]]} tab={tab} setTab={setTab}
        actions={<>
          <Btn kind="outline" icon={<Phone size={14} />} onClick={() => callExtria("Question about a job offer", j.ref)}>Call EXTRIA</Btn>
          <Btn kind="danger" onClick={() => setDecline(true)}>Decline</Btn>
        </>}
        header={<JobHeader j={j} />}>
        {tab === "overview" && (
          <div className="flex flex-col gap-5">
            <div className="flex items-center gap-2 rounded-xl bg-warning-bg px-4 py-3 text-sm font-semibold text-shade-92400e"><Clock size={15} /> This offer expires in {j.expires} minutes. After that it goes to the next carrier.</div>
            <div className="grid grid-cols-2 gap-5">
              <div>
                <SubTitle>1. Choose the van</SubTitle>
                <Text className="mb-3 text-xs text-muted">This job needs a {j.needs}. Vans with papers being checked or not available can’t be chosen.</Text>
                <div className="flex flex-col gap-2">
                  {s.vans.map((v) => {
                    const ok = vanOk(v)
                    return (
                      <label key={v.plate} className={cn("flex cursor-pointer items-center gap-3 rounded-xl border p-3", !ok && "cursor-not-allowed opacity-50", van === v.plate ? "border-brand bg-shade-f8faff" : "border-border")}>
                        <input type="radio" name="van" disabled={!ok} checked={van === v.plate} onChange={() => setVan(v.plate)} />
                        <div className="grid size-9 place-items-center rounded-lg bg-brand-light text-brand"><Truck size={17} /></div>
                        <div className="flex-1"><Text className="text-sm font-bold text-heading">{v.plate}</Text><Text className="text-xs text-muted">{v.type} · {v.capacity}</Text></div>
                        <Status value={ok ? (v.type === j.needs ? "Good match" : v.status) : v.papers !== "Valid" && v.papers !== "Expiring Soon" ? v.papers : v.status} />
                      </label>
                    )
                  })}
                </div>
                {chosenVan && chosenVan.type !== j.needs && <Text className="mt-2 text-xs font-semibold text-shade-d97706">This van is not a {j.needs}. EXTRIA may ask you to change it.</Text>}
              </div>
              <div>
                <SubTitle>2. Choose the driver (or add later)</SubTitle>
                <Text className="mb-3 text-xs text-muted">Only drivers who finished the ID check in the driver app can be chosen. You can add or change the driver until pickup.</Text>
                <div className="flex flex-col gap-2">
                  {s.drivers.map((d) => {
                    const ok = d.account === "Active"
                    return (
                      <label key={d.name} className={cn("flex cursor-pointer items-center gap-3 rounded-xl border p-3", !ok && "cursor-not-allowed opacity-50", driver === d.name ? "border-brand bg-shade-f8faff" : "border-border")}>
                        <input type="radio" name="driver" disabled={!ok} checked={driver === d.name} onChange={() => setDriver(d.name)} />
                        <Initials name={d.name} square={false} size={36} />
                        <div className="flex-1"><Text className="text-sm font-bold text-heading">{d.name}</Text><Text className="text-xs text-muted">{d.language} · {d.trips} trips</Text></div>
                        <Status value={ok ? d.status : d.account} />
                      </label>
                    )
                  })}
                  <label className={cn("flex cursor-pointer items-center gap-3 rounded-xl border p-3", driver === "" ? "border-brand bg-shade-f8faff" : "border-border")}>
                    <input type="radio" name="driver" checked={driver === ""} onChange={() => setDriver("")} />
                    <Text className="text-sm font-semibold text-body">Add the driver later</Text>
                  </label>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between rounded-2xl border border-border p-5">
              <TwoLine top={van ? `Van ${van}${driver ? ` · ${driver}` : " · driver added later"}` : "Choose a van to accept"} bottom={`You get paid ${eur(j.price)} · pickup ${j.pickup}`} />
              <Btn icon={<Check size={14} />} disabled={!van} onClick={() => {
                updateJob(j.id, { status: "Assigned", van, driver, progress: 0.03, eta: j.deliverBy, expires: undefined, cmr: [["Sender (customer)", "Waiting"], ["Carrier (you)", "Waiting"], ["Receiver", "At delivery"]],
                  room: [{ who: "AI Helper", text: `Job confirmed with van ${van}${driver ? ` and ${driver}` : ""}. The customer and EXTRIA are in this room.`, time: now() }] },
                  `You accepted the job with van ${van}${driver ? ` and ${driver}` : ""}`)
                carrierStore.set((x) => ({ ...x, payouts: [...x.payouts, { id: "p" + Date.now(), jobId: j.id, ref: j.ref, customer: j.customer, amount: j.price, terms: "30 days", due: "After delivery", customerPaid: false, choice: "Not chosen", fee: FEE, status: "Delivery running", invoice: false, proof: false, history: [] }] }))
                setTab("overview")
                show(driver ? `Job accepted. ${driver} gets the job in the driver app.` : "Job accepted. Add the driver before pickup.")
              }}>Accept Job</Btn>
            </div>
          </div>
        )}
        {tab === "sites" && <div className="grid grid-cols-2 gap-5"><SiteCard title="Pickup" site={j.pickupSite} /><SiteCard title="Drop-off" site={j.dropSite} /></div>}
        {tab === "documents" && <AIBox title="Documents the driver must carry">{j.docs.join(" · ")}. They are already checked by EXTRIA and will be in the driver’s app.</AIBox>}
        {decline && (
          <Modal title="Decline this job" sub="Tell us why, so we send you better offers." onClose={() => setDecline(false)}
            footer={<><Btn kind="outline" onClick={() => setDecline(false)}>Cancel</Btn><Btn kind="danger" disabled={!reason} onClick={() => { carrierStore.set((x) => ({ ...x, jobs: x.jobs.filter((y) => y.id !== j.id) })); go(BASE) }}>Decline Job</Btn></>}>
            <div className="flex flex-col gap-2">
              {declineReasons.map((r) => <label key={r} className={cn("flex items-center gap-2 rounded-xl border px-3 py-3 text-sm font-semibold", reason === r ? "border-brand bg-shade-f8faff text-heading" : "border-border text-body")}><input type="radio" checked={reason === r} onChange={() => setReason(r)} /> {r}</label>)}
              <Text className="text-xs text-muted">The offer goes to the next carrier. Declining often lowers your report card a little.</Text>
            </div>
          </Modal>
        )}
        {toast}
      </DetailShell>
    )
  }

  /* ----- Accepted job: running or delivered ----- */
  const delivered = j.status === "Delivered"
  const etaShort = j.problem ? "Stopped" : delivered ? "Delivered" : j.status === "Assigned" ? "Pickup " + j.pickup.replace(/^(Today|Tomorrow) /, "") : j.eta.replace(/^(Today|Tomorrow) /, "")
  const driverPanel = (
    <Panel title="Driver" className="border border-border shadow-none!">
      {j.driver ? (
        <>
          <div className="flex items-center gap-3">
            <Initials name={j.driver} square={false} size={48} />
            <div className="flex-1">
              <button className="text-left font-bold text-heading hover:text-brand" onClick={() => go(`${BASE}/fleet/driver/${slug(j.driver)}`)}>{j.driver}</button>
              <Text className="text-xs text-muted">Van {j.van} · {delivered ? "Did this trip" : j.status === "Assigned" ? "Has the job in the driver app" : "Sharing location"}</Text>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2">
            <Btn kind="outline" icon={<Phone size={14} />} onClick={() => callDriver(j.driver, "About this delivery", j.ref)}>Call</Btn>
            <Btn kind="outline" icon={<MessageSquare size={14} />} onClick={() => setTab("room")}>Message</Btn>
          </div>
          {j.status === "Assigned" && <Btn kind="ghost" className="mt-2 w-full justify-center" onClick={() => { setDriver(j.driver); setVan(j.van); setAddDriver(true) }}>Change Driver or Van</Btn>}
        </>
      ) : (
        <div className="flex flex-col gap-3">
          <Text className="text-sm text-muted">No driver yet. Pickup is {j.pickup}.</Text>
          <Btn icon={<UserPlus size={14} />} onClick={() => { setDriver(""); setVan(j.van); setAddDriver(true) }}>Add Driver</Btn>
        </div>
      )}
    </Panel>
  )
  return (
    <DetailShell backLabel="Jobs" onBack={() => go(BASE)} crumb={j.ref} status={<Status value={statusOf(j)} />}
      tabs={[["overview", "Overview"], ["tracking", "Live Tracking"], ["room", `Transport Room (${j.room.length})`], ["sites", "Pickup & Drop-off"], ["documents", "Documents"], ["history", "History"]]}
      tab={tab} setTab={setTab}
      actions={<>
        <Btn kind="outline" icon={<Phone size={14} />} onClick={() => callExtria("About this job", j.ref)}>Call EXTRIA</Btn>
        {!delivered && <Btn kind="danger" icon={<AlertTriangle size={14} />} onClick={() => setProblem(true)}>Report a Problem</Btn>}
        {delivered && <Btn kind="outline" onClick={() => setExtra(true)}>Ask for an Extra</Btn>}
      </>}
      header={<JobHeader j={j} />}>
      {j.problem && <div className="mb-5 flex items-center gap-2 rounded-xl bg-danger-bg px-4 py-3 text-sm text-danger"><AlertTriangle size={16} /><span><b>Problem reported:</b> {j.problem}. EXTRIA is arranging help and will call you.</span></div>}

      {tab === "overview" && (
        <div className="grid grid-cols-3 gap-5">
          <div className="col-span-2 flex flex-col gap-5">
            <div className="grid grid-cols-4 gap-2">
              {steps.map((st, i) => (
                <div key={st}><div className={cn("h-1.5 rounded-full", i < at || delivered ? "bg-success" : i === at ? "bg-brand" : "bg-neutral-bg")} /><Text className={cn("mt-1.5 text-xs font-semibold", i <= at ? "text-heading" : "text-shade-9ca3af")}>{st}</Text></div>
              ))}
            </div>
            {!delivered ? (
              <div className="overflow-hidden rounded-2xl border border-border">
                <Button className="block w-full" onClick={() => setTab("tracking")} title="Open live tracking"><LiveMap compact height={220} state={trackOf(j)} progress={j.progress} /></Button>
                <div className="flex items-center justify-between p-4">
                  <TwoLine top={j.status === "Assigned" ? `Pickup ${j.pickup}` : j.risk ? `Arriving ${j.eta} · ${j.risk}` : `Arriving ${j.eta}`} bottom={`Live GPS · van ${j.van || "—"} · ${j.driver ? "updated 1 min ago" : "no driver yet"}`} />
                  <Btn kind="soft" onClick={() => setTab("tracking")}>Open Live Tracking</Btn>
                </div>
              </div>
            ) : (
              <Panel title="Proof of delivery" className="border border-border shadow-none!">
                <div className="flex items-center gap-4">
                  <div className="flex gap-2">{Array.from({ length: j.pod?.photos || 0 }, (_, i) => <button key={i} onClick={() => show(`Photo ${i + 1} opened`)} className="grid size-16 place-items-center rounded-lg bg-neutral-bg text-muted hover:ring-2 hover:ring-brand"><Camera size={18} /></button>)}</div>
                  <KV cols={2} items={[["Signed by", j.pod?.signedBy || "—"], ["Delivered", j.pod?.time || "—"], ["Driver", j.driver], ["Van", j.van]]} />
                </div>
              </Panel>
            )}
            <Panel title="Latest in the Transport Room" className="border border-border shadow-none!" right={<Btn kind="ghost" onClick={() => setTab("room")}>Open</Btn>}>
              {j.room.slice(-2).map((m, i) => <div key={i} className="border-b border-neutral-bg py-2 last:border-0"><Text className="text-xs font-bold text-muted">{m.who} · {m.time}</Text><Text className="mt-0.5 text-sm text-body">{m.text}</Text></div>)}
              {j.room.length === 0 && <Text className="text-sm text-muted">No messages yet.</Text>}
            </Panel>
            {delivered && j.rating && (
              <Panel title="Customer rating" className="border border-border shadow-none!">
                <div className="flex items-center gap-1">{Array.from({ length: 5 }, (_, i) => <Star key={i} size={18} className={i < j.rating!.stars ? "fill-warning text-warning" : "text-neutral-bg"} />)}</div>
                <Text className="mt-2 text-sm text-body">“{j.rating.text}”</Text>
                <Text className="mt-1 text-xs text-muted">The customer rates your company. You can see that {j.driver} did this trip.</Text>
              </Panel>
            )}
          </div>
          <div className="flex flex-col gap-5">
            {driverPanel}
            <Panel title="Payment" className="border border-border shadow-none!">
              {payout ? (
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between"><Text className="text-xl font-bold text-heading">{eur(payout.amount)}</Text><Status value={payout.status} /></div>
                  <Text className="text-xs text-muted">{delivered ? "Choose how to be paid on the payment page." : "After delivery you choose: Pay me now (small fee) or Wait (full amount)."}</Text>
                  <Btn kind={payout.status === "Choose how to be paid" || payout.status === "Upload your invoice" ? "primary" : "outline"} onClick={() => go(`${BASE}/payments/${payout.id}`)}>Open Payment</Btn>
                </div>
              ) : <Text className="text-sm text-muted">{eur(j.price)}</Text>}
            </Panel>
          </div>
        </div>
      )}

      {tab === "tracking" && (
        <div className="grid grid-cols-3 gap-5">
          <div className="col-span-2 overflow-hidden rounded-2xl border border-border">
            <LiveMap height={540} state={trackOf(j)} progress={j.progress} from={j.from.split(",")[0]} to={j.to.split(",")[0]} eta={etaShort}>
              <div className="absolute bottom-4 left-4 right-4 flex items-center gap-4 rounded-2xl bg-white p-4 shadow-lg">
                <div className={cn("flex h-12 w-12 items-center justify-center rounded-xl", j.problem ? "bg-danger-bg text-danger" : "bg-brand-light text-brand")}><Truck size={22} /></div>
                <div className="flex-1">
                  <Text className="text-xs font-semibold uppercase tracking-wide text-muted">{delivered ? "Delivered" : j.problem ? "Van stopped" : j.status === "Assigned" ? "Waiting for pickup" : "Arriving"}</Text>
                  <Text className="text-2xl font-extrabold text-heading">{delivered ? j.pod?.time || j.eta : j.problem ? j.problem : j.status === "Assigned" ? j.pickup : j.eta}</Text>
                  {j.risk && !j.problem && <Text className="text-xs font-semibold text-shade-d97706">{j.risk}</Text>}
                </div>
                <Status value={statusOf(j)} />
              </div>
            </LiveMap>
          </div>
          <div className="flex flex-col gap-5">
            {driverPanel}
            <Panel title="Trip" className="border border-border shadow-none!">
              <KV cols={1} items={[["Pickup", `${j.pickupSite.name} · ${j.pickup}`], ["Drop-off", `${j.dropSite.name} · by ${j.deliverBy}`], ["Progress", `${Math.round(j.progress * 100)}%`]]} />
            </Panel>
          </div>
        </div>
      )}

      {tab === "room" && (
        <Panel title="Transport Room" className="border border-border shadow-none!" right={<Text className="text-xs text-muted">You, your driver, the customer and EXTRIA. Phone numbers stay hidden.</Text>}>
          <div className="flex max-h-[420px] flex-col overflow-auto">
            {j.room.length === 0 && <Text className="py-3 text-sm text-muted">No messages yet.</Text>}
            {j.room.map((m, i) => (
              <div key={i} className="border-b border-neutral-bg py-3 last:border-0"><Text className="text-xs font-bold text-muted">{m.who} · {m.time}</Text><Text className="mt-0.5 text-sm text-body">{m.text}</Text></div>
            ))}
            <div ref={roomEnd} />
          </div>
          {!delivered && (
            <div className="mt-3 flex gap-2">
              <input className={inputCls} value={msg} onChange={(e) => setMsg(e.target.value)} onKeyDown={(e) => e.key === "Enter" && sendMsg()} placeholder="Write a message… (translated for everyone)" />
              <Btn icon={<Send size={14} />} disabled={!msg.trim()} onClick={sendMsg}>Send</Btn>
            </div>
          )}
        </Panel>
      )}

      {tab === "sites" && <div className="grid grid-cols-2 gap-5"><SiteCard title="Pickup" site={j.pickupSite} /><SiteCard title="Drop-off" site={j.dropSite} /></div>}

      {tab === "documents" && (
        <div className="grid grid-cols-2 gap-5">
          <Panel title="Documents" className="border border-border shadow-none!">
            {j.docs.map((d) => <div key={d} className="flex items-center gap-2 border-b border-neutral-bg py-2.5 text-sm text-body last:border-0"><FileText size={14} className="text-brand" /> {d} <CheckCircle2 size={15} className="ml-auto text-success" /></div>)}
          </Panel>
          <Panel title="CMR signatures" className="border border-border shadow-none!">
            {j.cmr.map(([k, v]) => <div key={k} className="mt-2 flex items-center justify-between rounded-lg bg-surface px-3 py-2.5 text-sm first:mt-0"><span className="text-body">{k}</span><Status value={v} /></div>)}
          </Panel>
        </div>
      )}

      {tab === "history" && <Panel className="border border-border shadow-none!"><Timeline items={[...j.history].reverse()} /></Panel>}

      {addDriver && (
        <Modal title={j.driver ? "Change driver or van" : "Add the driver"} sub="The driver gets the job in their driver app and joins the Transport Room." onClose={() => setAddDriver(false)}
          footer={<><Btn kind="outline" onClick={() => setAddDriver(false)}>Cancel</Btn><Btn disabled={!driver || !van} onClick={() => {
            updateJob(j.id, { driver, van, room: [...j.room, { who: "AI Helper", text: `${driver} is the driver now (van ${van}).`, time: now() }] }, j.driver ? `Changed to ${driver} and van ${van}` : `${driver} added as driver`)
            setAddDriver(false); show(`${driver} has the job in the driver app`)
          }}>Save</Btn></>}>
          <div className="flex flex-col gap-3">
            <Field label="Driver"><select className={inputCls} value={driver} onChange={(e) => setDriver(e.target.value)}><option value="">Choose a driver…</option>{s.drivers.map((d) => <option key={d.name} value={d.name} disabled={d.account !== "Active"}>{d.name} · {d.account === "Active" ? d.status : "ID check not finished"}</option>)}</select></Field>
            <Field label="Van"><select className={inputCls} value={van} onChange={(e) => setVan(e.target.value)}>{s.vans.map((v) => <option key={v.plate} value={v.plate} disabled={!vanOk(v) && v.plate !== j.van}>{v.plate} · {v.type}</option>)}</select></Field>
            <Text className="text-xs text-muted">No driver in the list? <button className="font-semibold text-brand" onClick={() => go(`${BASE}/fleet/driver/new`)}>Add a new driver</button></Text>
          </div>
        </Modal>
      )}
      {problem && (
        <Modal title="Report a problem" sub="EXTRIA is alerted straight away and helps you. The customer is kept informed by EXTRIA." onClose={() => setProblem(false)}
          footer={<><Btn kind="outline" onClick={() => setProblem(false)}>Cancel</Btn><Btn kind="danger" onClick={() => {
            updateJob(j.id, { problem: pKind, room: [...j.room, { who: "Lucía Navarro (you)", text: `Problem: ${pKind}.${pText ? " " + pText : ""}`, time: now() }, { who: "AI Helper", text: "EXTRIA has been alerted. A person is arranging help and will call you.", time: now() }] }, `Problem reported: ${pKind}`)
            setProblem(false); setPText(""); show("Problem sent to EXTRIA. They will call you.")
          }}>Send Report</Btn></>}>
          <div className="grid grid-cols-2 gap-2">
            {["Van broke down", "Delay / traffic", "Accident", "Goods damaged", "Can’t reach the customer", "Other"].map((p) => (
              <label key={p} className={cn("flex items-center gap-2 rounded-xl border px-3 py-3 text-sm font-semibold", pKind === p ? "border-danger bg-danger-bg text-danger" : "border-border text-body")}><input type="radio" checked={pKind === p} onChange={() => setPKind(p)} /> {p}</label>
            ))}
          </div>
          <textarea value={pText} onChange={(e) => setPText(e.target.value)} placeholder="What happened? (optional)" className="mt-3 h-20 w-full rounded-xl border border-border p-3 text-sm outline-none focus:border-brand" />
        </Modal>
      )}
      {extra && <ExtraModal refs={[j.ref]} onClose={() => setExtra(false)} onSent={() => show("Sent to EXTRIA Finance. You see the answer in Payments › Extras.")} />}
      {toast}
    </DetailShell>
  )
}

/* ============================== Ask for an extra (waiting time, extra stop, damage claim reply) ============================== */
function ExtraModal({ refs, onClose, onSent }: { refs: string[]; onClose: () => void; onSent: () => void }) {
  const [ref, setRef] = useState(refs[0] || "")
  const [kind, setKind] = useState("Waiting time")
  const [amount, setAmount] = useState("")
  const [text, setText] = useState("")
  return (
    <Modal title="Ask for an extra payment" sub="For example waiting time, an extra stop or extra kilometres. EXTRIA Finance checks it with the proof." onClose={onClose}
      footer={<><Btn kind="outline" onClick={onClose}>Cancel</Btn><Btn disabled={!ref || !amount || !text.trim()} onClick={() => {
        carrierStore.set((s) => ({ ...s, extras: [{ id: "x" + Date.now(), ref, kind, amount: Number(amount), text: text.trim(), status: "Sent", when: "Today" }, ...s.extras] }))
        onClose(); onSent()
      }}>Send</Btn></>}>
      <div className="flex flex-col gap-3">
        <Field label="Delivery"><select className={inputCls} value={ref} onChange={(e) => setRef(e.target.value)}>{refs.map((r) => <option key={r}>{r}</option>)}</select></Field>
        <Field label="What for"><select className={inputCls} value={kind} onChange={(e) => setKind(e.target.value)}>{["Waiting time", "Extra stop", "Extra kilometres", "Other"].map((k) => <option key={k}>{k}</option>)}</select></Field>
        <Field label="Amount (€)"><input className={inputCls} value={amount} onChange={(e) => setAmount(e.target.value.replace(/[^0-9]/g, ""))} placeholder="e.g. 80" /></Field>
        <Field label="Why"><textarea className={inputCls + " h-24 py-2"} value={text} onChange={(e) => setText(e.target.value)} placeholder="e.g. The driver waited 2 hours at pickup." /></Field>
        <Text className="text-xs text-muted">Waiting time is checked against the driver app arrival and departure times.</Text>
      </div>
    </Modal>
  )
}

/* ============================== Payments ============================== */
const paidStates = ["Paid", "Paid Early"]
const branding = [
  { month: "November 2026", vans: 2, km: 18420, rate: "€0.04 / km", bonus: 736.8, status: "Being paid" },
  { month: "October 2026", vans: 2, km: 17105, rate: "€0.04 / km", bonus: 684.2, status: "Paid" },
]

export function CarrierPayments() {
  const go = useNavigate()
  const s = useCarrier()
  const [tab, setTab] = useState<"Payouts" | "Extras & Disputes" | "Branding Bonus">("Payouts")
  const [extra, setExtra] = useState(false)
  const [toast, show] = useToast()
  const act = s.payouts.filter((p) => p.status === "Choose how to be paid" || p.status === "Upload your invoice" || p.status === "On Hold")
  const owed = s.payouts.filter((p) => !paidStates.includes(p.status) && p.status !== "Delivery running").reduce((a, p) => a + p.amount, 0)
  const paid = s.payouts.filter((p) => paidStates.includes(p.status)).reduce((a, p) => a + p.amount - feeOf(p), 0)
  return (
    <PortalPage title="Payments" sub="Only the owner sees this page. Click a line to open it." right={<Btn kind="outline" icon={<Phone size={14} />} onClick={() => callExtria("Question about a payment")}>Call EXTRIA Finance</Btn>}>
      <div className="grid grid-cols-4 gap-4">
        <Stat label="Needs your action" value={act.length} sub="Choose, upload or reply" subColor={act.length ? "#D97706" : undefined} pill={act.length ? "Action" : undefined} pillVariant="warning" />
        <Stat label="To be paid" value={eur(owed)} sub="Delivered, not paid yet" />
        <Stat label="Paid this month" value={eur(paid)} sub="To your CaixaBank account" subColor="var(--color-success)" />
        <Stat label="Branding bonus · Nov" value={eur(736.8)} sub="18,420 km · 2 branded vans" />
      </div>
      <AIBox title="How you get paid">
        After delivery, the proof is checked and you upload your invoice. <b>If the customer has already paid, you get the full amount with no fee.</b> If not, you choose: <b>Pay me now</b> (paid within 1 working day, small fee, about {FEE}%) or <b>Wait</b> (the full amount on the day the customer pays, after 30 or 60 days).
      </AIBox>
      <Toolbar><Chips options={["Payouts", "Extras & Disputes", "Branding Bonus"] as const} value={tab} onChange={setTab} counts={{ Payouts: s.payouts.length, "Extras & Disputes": s.extras.length }} /></Toolbar>
      {tab === "Payouts" && (
        <DataTable head={["Delivery", "Customer", "Amount", "Customer pays", "Your choice", "Status", ""]}>
          {s.payouts.map((p) => (
            <Row key={p.id} onClick={() => go(`${BASE}/payments/${p.id}`)}>
              <Td className="font-bold text-heading">{p.ref}</Td><Td>{p.customer}</Td><Td className="font-semibold">{eur(p.amount)}</Td>
              <Td><TwoLine top={p.customerPaid ? "Already paid" : p.terms === "On delivery" ? "On delivery" : `In ${p.terms}`} bottom={p.customerPaid ? "No fee for you" : p.due} /></Td>
              <Td>{p.customerPaid ? "Full amount" : p.choice === "Pay now" ? `Pay me now · ${p.fee}%` : p.choice === "Wait" ? "Wait" : "—"}</Td>
              <Td><Status value={p.status} /></Td>
              <Td>{(p.status === "Choose how to be paid" || p.status === "Upload your invoice" || p.status === "On Hold") && <Btn kind="soft">{p.status === "Choose how to be paid" ? "Choose" : p.status === "On Hold" ? "Reply" : "Upload"}</Btn>}</Td>
            </Row>
          ))}
        </DataTable>
      )}
      {tab === "Extras & Disputes" && (
        <div className="flex flex-col gap-4">
          <div className="flex justify-end"><Btn icon={<Plus size={14} />} onClick={() => setExtra(true)}>Ask for an Extra</Btn></div>
          <DataTable head={["Delivery", "What for", "Amount", "Why", "Status", "Answer"]} isEmpty={s.extras.length === 0} empty="No extras asked yet.">
            {s.extras.map((x) => (
              <Row key={x.id}><Td className="font-bold text-heading">{x.ref}</Td><Td>{x.kind}</Td><Td className="font-semibold">{eur(x.amount)}</Td><Td><span className="text-sm text-body">{x.text}</span></Td><Td><Status value={x.status === "Sent" ? "Checking" : x.status} /></Td><Td><span className="text-sm text-muted">{x.answer || "EXTRIA Finance is checking"}</span></Td></Row>
            ))}
          </DataTable>
        </div>
      )}
      {tab === "Branding Bonus" && (
        <div className="flex flex-col gap-4">
          <AIBox title="EXTRIA branding">Vans with EXTRIA branding earn €0.04 for every kilometre driven, paid every month. 2 of your vans are branded.</AIBox>
          <DataTable head={["Month", "Branded vans", "Kilometres", "Rate", "Bonus", "Status"]}>
            {branding.map((b) => <Row key={b.month}><Td className="font-semibold text-heading">{b.month}</Td><Td>{b.vans}</Td><Td>{b.km.toLocaleString()}</Td><Td>{b.rate}</Td><Td className="font-semibold">{eur(b.bonus)}</Td><Td><Status value={b.status} /></Td></Row>)}
          </DataTable>
        </div>
      )}
      {extra && <ExtraModal refs={s.payouts.filter((p) => p.status !== "Delivery running").map((p) => p.ref)} onClose={() => setExtra(false)} onSent={() => show("Sent to EXTRIA Finance")} />}
      {toast}
    </PortalPage>
  )
}

export function CarrierPayout() {
  const { id } = useParams()
  const go = useNavigate()
  const s = useCarrier()
  const p = s.payouts.find((x) => x.id === id)
  const [tab, setTab] = useState("overview")
  const [pick, setPick] = useState<"" | "Pay now" | "Wait">("")
  const [confirm, setConfirm] = useState(false)
  const [reply, setReply] = useState("")
  const [signed, setSigned] = useState(false)
  const [extra, setExtra] = useState(false)
  const [toast, show] = useToast()
  if (!p) return <PortalPage title="Payment not found"><Btn className="w-fit" onClick={() => go(`${BASE}/payments`)}>Back to Payments</Btn></PortalPage>
  const fee = Math.round(p.amount * FEE) / 100
  const steps = ["Delivered", "Proof checked", "Your invoice", "How you’re paid", "Paid"]
  const at = p.status === "Delivery running" ? 0 : !p.proof ? 1 : !p.invoice ? 2 : paidStates.includes(p.status) ? 5 : p.status === "Choose how to be paid" ? 3 : 4
  const choose = (c: "Pay now" | "Wait") => {
    if (c === "Pay now") {
      updatePayout(p.id, { choice: "Pay now", fee: FEE, status: "Waiting for EXTRIA" }, `You chose Pay me now · fee ${FEE}% (${eur(fee)}) · you get ${eur(p.amount - fee)}`)
      notify(`${p.ref}: EXTRIA is arranging your early payment`, `${BASE}/payments/${p.id}`)
      show("Done. EXTRIA pays you within 1 working day.")
    } else {
      updatePayout(p.id, { choice: "Wait", fee: 0, status: "Scheduled", due: p.due === "After delivery" ? "9 Jan 2027" : p.due }, `You chose Wait · full ${eur(p.amount)} when the customer pays`)
      show(`Done. You get the full ${eur(p.amount)} on ${p.due === "After delivery" ? "9 Jan 2027" : p.due}.`)
    }
    setConfirm(false); setPick("")
  }
  return (
    <DetailShell backLabel="Payments" onBack={() => go(`${BASE}/payments`)} crumb={`Payment · ${p.ref}`} status={<Status value={p.status} />}
      tabs={[["overview", "Overview"], ["history", `History (${p.history.length})`]]} tab={tab} setTab={setTab}
      actions={<>{p.jobId && <Btn kind="outline" onClick={() => go(`${BASE}/jobs/${p.jobId}`)}>Open Job</Btn>}<Btn kind="outline" icon={<Phone size={14} />} onClick={() => callExtria("Question about a payment", p.ref)}>Call EXTRIA Finance</Btn></>}
      header={
        <div className="flex items-center gap-5">
          <div className="grid size-16 shrink-0 place-items-center rounded-2xl bg-brand-light text-brand"><Wallet size={28} /></div>
          <div className="flex-1"><Text as="h2" className="text-xl font-bold text-heading">Payment for {p.ref}</Text><Text className="mt-1 text-sm text-muted">{p.customer} · paid to {s.bank.bank} · {s.bank.iban.slice(-4)}</Text></div>
          {[[eur(p.amount), "Delivery amount"], [p.customerPaid ? "Already paid" : p.terms === "On delivery" ? "On delivery" : `In ${p.terms}`, "Customer pays"], [p.due, "Customer’s due date"]].map(([v, k]) => (
            <div key={k} className="rounded-xl bg-shade-eff6ff px-5 py-3 text-center"><Text className="text-lg font-extrabold text-brand">{v}</Text><Text className="text-xs font-semibold text-muted">{k}</Text></div>
          ))}
        </div>
      }>
      {tab === "overview" && (<div className="flex flex-col gap-5">
      <div className="grid grid-cols-5 gap-2">
        {steps.map((st, i) => <div key={st}><div className={cn("h-1.5 rounded-full", i < at ? "bg-success" : i === at ? "bg-brand" : "bg-neutral-bg")} /><Text className={cn("mt-1.5 text-xs font-semibold", i <= at ? "text-heading" : "text-shade-9ca3af")}>{st}</Text></div>)}
      </div>
      <div className="grid grid-cols-3 gap-5">
        <div className="col-span-2 flex flex-col gap-5">
          {p.status === "Delivery running" && <Panel><Text className="text-sm text-body">The delivery is still on the road. After delivery and the proof check, you choose how you want to be paid.</Text></Panel>}

          {p.status === "Upload your invoice" && (
            <Panel title="Upload your invoice">
              <div className="flex flex-col gap-3">
                <Text className="text-sm text-body">Your invoice for {eur(p.amount)} to EXTRIA. The AI checks the amount and the delivery number.</Text>
                <UploadBox label={`Invoice for ${p.ref}`} onDone={() => {
                  if (p.customerPaid) { updatePayout(p.id, { invoice: true, status: "Being paid" }, "Invoice uploaded · the customer already paid, so you get the full amount with no fee"); show("Invoice uploaded. You get the full amount, no fee.") }
                  else { updatePayout(p.id, { invoice: true, status: "Choose how to be paid" }, "Invoice uploaded"); show("Invoice uploaded. Now choose how you want to be paid.") }
                }} />
                {p.customerPaid && <Text className="text-sm font-semibold text-success">Good news: the customer has already paid. You get the full {eur(p.amount)}, no fee.</Text>}
              </div>
            </Panel>
          )}

          {p.status === "Choose how to be paid" && (
            <Panel title="How do you want to be paid?">
              <Text className="mb-4 text-sm text-muted">The customer pays EXTRIA {p.terms === "On delivery" ? "on delivery" : `in ${p.terms}`}{p.due !== "After delivery" ? ` (on ${p.due})` : ""}. Choose what suits you.</Text>
              <div className="grid grid-cols-2 gap-4">
                {([["Pay now", "Pay me now", `You get ${eur(p.amount - fee)}`, `Within 1 working day. Fee ${FEE}% (${eur(fee)}).`], ["Wait", "Wait", `You get ${eur(p.amount)}`, `The full amount on ${p.due === "After delivery" ? "9 Jan 2027" : p.due}, when the customer pays. No fee.`]] as const).map(([k, t, big, small]) => (
                  <button key={k} onClick={() => setPick(k)} className={cn("rounded-2xl border-2 p-5 text-left transition", pick === k ? "border-brand bg-shade-f8faff" : "border-border hover:border-brand/50")}>
                    <Text className="text-sm font-bold uppercase tracking-wide text-muted">{t}</Text>
                    <Text className="mt-2 text-2xl font-extrabold text-heading">{big}</Text>
                    <Text className="mt-1 text-sm text-body">{small}</Text>
                  </button>
                ))}
              </div>
              <Btn className="mt-4 w-fit" disabled={!pick} onClick={() => setConfirm(true)}>Continue</Btn>
            </Panel>
          )}

          {p.status === "Waiting for EXTRIA" && (
            <Panel title="Early payment on its way">
              <Text className="text-sm text-body">You chose <b>Pay me now</b>. EXTRIA pays you {eur(p.amount - feeOf(p))} within 1 working day, from its own funds or through its finance partner Transcash. You don’t need to do anything.</Text>
              <Btn kind="outline" className="mt-4 w-fit" onClick={() => { updatePayout(p.id, { choice: "Wait", fee: 0, status: "Scheduled", due: p.due === "After delivery" ? "9 Jan 2027" : p.due }, "You changed to Wait"); show("Changed to Wait. No fee.") }}>Change to Wait (no fee)</Btn>
            </Panel>
          )}

          {p.status === "Scheduled" && (
            <Panel title="Full payment scheduled">
              <Text className="text-sm text-body">You get the full <b>{eur(p.amount)}</b> on <b>{p.due}</b>, when the customer pays. If the customer pays earlier, you are paid earlier.</Text>
              <Btn kind="outline" className="mt-4 w-fit" onClick={() => { setPick("Pay now"); setConfirm(true) }}>Need it sooner? Pay Me Now</Btn>
            </Panel>
          )}

          {(p.status === "Paid Early" || p.status === "Paid" || p.status === "Being paid") && (
            <Panel title={p.status === "Being paid" ? "Being paid" : "Paid"}>
              <div className="flex items-center gap-4">
                <div className="grid size-12 place-items-center rounded-full bg-success-bg text-success"><CheckCircle2 size={24} /></div>
                <div>
                  <Text className="text-2xl font-extrabold text-heading">{eur(p.amount - feeOf(p))}</Text>
                  <Text className="text-sm text-muted">{p.status === "Paid Early" ? `Paid early on ${p.paidOn}${p.paidBy === "Transcash" ? " by Transcash, EXTRIA’s finance partner" : " by EXTRIA"} · fee ${p.fee}% (${eur(feeOf(p))})` : p.status === "Paid" ? `Paid in full on ${p.paidOn} · no fee` : "Full amount, no fee · arrives within 1 working day"}</Text>
                </div>
              </div>
              <Btn kind="outline" className="mt-4 w-fit" icon={<FileText size={14} />} onClick={() => show("Payment note downloaded (PDF)")}>Download Payment Note</Btn>
            </Panel>
          )}

          {p.status === "On Hold" && (
            <Panel title="Payment on hold">
              <div className="rounded-xl bg-danger-bg px-4 py-3 text-sm text-danger"><b>Why:</b> {p.reason}</div>
              <div className="mt-4 flex flex-col gap-3">
                <UploadBox label="Signed delivery note (optional)" done={signed} onDone={() => setSigned(true)} />
                <Field label="Your reply to EXTRIA Finance"><textarea value={reply} onChange={(e) => setReply(e.target.value)} placeholder="For example: the driver has added the signed delivery note." className={inputCls + " h-24 py-2"} /></Field>
                <Btn className="w-fit" disabled={!reply.trim() && !signed} onClick={() => { updatePayout(p.id, { status: "Checking", proof: signed || p.proof }, `You replied${signed ? " and uploaded the signed delivery note" : ""}`); setReply(""); show("Sent to EXTRIA Finance. They will check again.") }}>Send Reply</Btn>
              </div>
            </Panel>
          )}
          {p.status === "Checking" && <Panel title="Being checked"><Text className="text-sm text-body">EXTRIA Finance is checking your reply. Your choice ({p.choice === "Wait" ? "Wait" : "Pay me now"}) stays the same.</Text></Panel>}
        </div>
        <div className="flex flex-col gap-4">
          <Panel title="Details">
            <KV cols={1} items={[["Amount", eur(p.amount)], ["Customer pays", p.customerPaid ? "Already paid" : p.terms === "On delivery" ? "On delivery" : `In ${p.terms}`], ["Customer’s due date", p.due], ["Proof of delivery", p.proof ? "Checked" : "Missing"], ["Your invoice", p.invoice ? "Received" : "Not uploaded"], ["Paid to", `${s.bank.bank} · ${s.bank.iban.slice(-4)}`]]} />
          </Panel>
          {p.status !== "Delivery running" && <Btn kind="outline" onClick={() => setExtra(true)}>Ask for an Extra</Btn>}
        </div>
      </div>
      </div>)}
      {tab === "history" && <Panel className="border border-border shadow-none!">{p.history.length ? <Timeline items={[...p.history].reverse()} /> : <Text className="text-sm text-muted">Nothing yet.</Text>}</Panel>}
      {confirm && pick && (
        <Modal title={pick === "Pay now" ? "Pay me now" : "Wait for the full amount"} onClose={() => setConfirm(false)}
          footer={<><Btn kind="outline" onClick={() => setConfirm(false)}>Cancel</Btn><Btn onClick={() => choose(pick)}>Confirm</Btn></>}>
          <KV cols={1} items={pick === "Pay now"
            ? [["Delivery amount", eur(p.amount)], [`Fee (${FEE}%)`, `− ${eur(fee)}`], ["You get", <b>{eur(p.amount - fee)}</b>], ["When", "Within 1 working day"]]
            : [["You get", <b>{eur(p.amount)}</b>], ["Fee", "None"], ["When", `${p.due === "After delivery" ? "9 Jan 2027" : p.due}, when the customer pays`]]} />
        </Modal>
      )}
      {extra && <ExtraModal refs={[p.ref]} onClose={() => setExtra(false)} onSent={() => show("Sent to EXTRIA Finance")} />}
      {toast}
    </DetailShell>
  )
}

/* ============================== Vans, drivers & logins ============================== */
const VAN_TYPES = ["Van", "Light Commercial", "Refrigerated van", "Box truck"]
const VAN_PAPERS: { name: string; hint: string; expiry: string }[] = [
  { name: "Vehicle registration", hint: "The registration certificate (permiso de circulación)", expiry: "No expiry" },
  { name: "Technical inspection (ITV)", hint: "The latest ITV report", expiry: "20 Oct 2027" },
  { name: "Insurance", hint: "The policy page with the plate and the dates", expiry: "31 Mar 2027" },
]
const DRIVER_APP_STEPS = ["Invite sent by SMS", "Driver app installed", "Driving licence and ID check", "Ready for jobs"]
const driverStep = (account: string) => (account === "Active" ? 4 : account === "ID Check" ? 2 : 1)

/** Numbered steps across the top, used by Add Van and Add Driver. */
function StepBar({ steps, at }: { steps: string[]; at: number }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl bg-white p-5 preserve-2">
      {steps.map((st, i) => {
        const n = i + 1
        const state = n < at ? "done" : n === at ? "now" : "next"
        return (
          <div key={st} className="flex flex-1 items-center gap-3">
            <div className={cn("grid size-9 shrink-0 place-items-center rounded-full text-sm font-bold", state === "done" ? "bg-success text-white" : state === "now" ? "bg-brand text-white" : "bg-neutral-bg text-muted")}>
              {state === "done" ? <Check size={16} /> : n}
            </div>
            <div className="min-w-0">
              <Text className="text-xs font-semibold uppercase tracking-wide text-muted">Step {n}</Text>
              <Text className={cn("truncate text-sm font-bold", state === "next" ? "text-muted" : "text-heading")}>{st}</Text>
            </div>
            {i < steps.length - 1 && <div className={cn("h-0.5 flex-1 rounded-full", state === "done" ? "bg-success" : "bg-neutral-bg")} />}
          </div>
        )
      })}
    </div>
  )
}

/** Progress of a driver's own setup in the driver app. */
function DriverSetup({ account }: { account: string }) {
  const at = driverStep(account)
  return (
    <div className="flex flex-col">
      {DRIVER_APP_STEPS.map((st, i) => {
        const done = i < at || account === "Active"
        const now_ = i === at && account !== "Active"
        return (
          <div key={st} className="flex gap-3">
            <div className="flex flex-col items-center">
              <div className={cn("grid size-7 shrink-0 place-items-center rounded-full text-xs font-bold", done ? "bg-success text-white" : now_ ? "bg-brand text-white" : "bg-neutral-bg text-muted")}>{done ? <Check size={14} /> : i + 1}</div>
              {i < DRIVER_APP_STEPS.length - 1 && <div className={cn("my-1 h-5 w-px", done ? "bg-success" : "bg-border")} />}
            </div>
            <div className="pt-0.5">
              <Text className={cn("text-sm font-semibold", done || now_ ? "text-heading" : "text-muted")}>{st}</Text>
              {now_ && <Text className="text-xs text-shade-d97706">Waiting for the driver</Text>}
            </div>
          </div>
        )
      })}
    </div>
  )
}

export function CarrierFleet() {
  const go = useNavigate()
  const s = useCarrier()
  const [tab, setTab] = useState<"Vans" | "Drivers" | "Logins">("Vans")
  const [q, setQ] = useState("")
  const [addUser, setAddUser] = useState(false)
  const [f, setF] = useState({ name: "", email: "" })
  const [toast, show] = useToast()
  const has = (t: string) => !q.trim() || t.toLowerCase().includes(q.trim().toLowerCase())
  const avg = (name: string) => { const r = s.jobs.filter((j) => j.driver === name && j.rating); return r.length ? (r.reduce((a, j) => a + j.rating!.stars, 0) / r.length).toFixed(1) : "—" }
  const ready = s.vans.filter((v) => (v.papers === "Valid" || v.papers === "Expiring Soon") && v.status !== "Maintenance").length
  const renew = s.vans.filter((v) => v.papers === "Expiring Soon" || v.papers === "Expired").length
  const action = tab === "Vans" ? <Btn icon={<Plus size={14} />} onClick={() => go(`${BASE}/fleet/van/new`)}>Add Van</Btn>
    : tab === "Drivers" ? <Btn icon={<UserPlus size={14} />} onClick={() => go(`${BASE}/fleet/driver/new`)}>Add Driver</Btn>
    : <Btn icon={<UserPlus size={14} />} onClick={() => setAddUser(true)}>Add Dispatcher</Btn>
  return (
    <PortalPage title="Vans & drivers" sub="Your vans, your drivers and who can log in for your company." right={action}>
      <div className="grid grid-cols-4 gap-4">
        <Stat label="Vans" value={s.vans.length} sub={`${s.vans.filter((v) => v.branded).length} with EXTRIA branding`} onClick={() => setTab("Vans")} />
        <Stat label="Ready for jobs" value={ready} sub="Papers valid and available" subColor="var(--color-success)" onClick={() => setTab("Vans")} />
        <Stat label="Papers to renew" value={renew} sub={renew ? "Upload new papers soon" : "All up to date"} subColor={renew ? "#D97706" : "var(--color-success)"} pill={renew ? "Action" : undefined} pillVariant="warning" onClick={() => setTab("Vans")} />
        <Stat label="Drivers" value={s.drivers.length} sub={`${s.drivers.filter((d) => d.account === "Active").length} active · ${s.drivers.filter((d) => d.account !== "Active").length} still setting up`} onClick={() => setTab("Drivers")} />
      </div>
      <Toolbar>
        <Chips options={["Vans", "Drivers", "Logins"] as const} value={tab} onChange={setTab} counts={{ Vans: s.vans.length, Drivers: s.drivers.length, Logins: s.logins.length }} />
        <SearchBox value={q} onChange={setQ} placeholder={tab === "Vans" ? "Search by plate or type" : tab === "Drivers" ? "Search by name or phone" : "Search by name or email"} />
      </Toolbar>
      {tab === "Vans" && (
        <DataTable head={["Plate", "Type", "Capacity", "Vehicle papers", "Papers expire", "EXTRIA branding", "Now"]} isEmpty={!s.vans.some((v) => has(v.plate + v.type))} empty="No vans match.">
          {s.vans.filter((v) => has(v.plate + v.type)).map((v) => (
            <Row key={v.plate} onClick={() => go(`${BASE}/fleet/van/${slug(v.plate)}`)}>
              <Td><div className="flex items-center gap-3"><div className="grid size-9 place-items-center rounded-lg bg-brand-light text-brand"><Truck size={16} /></div><b className="text-heading">{v.plate}</b></div></Td>
              <Td>{v.type}</Td><Td>{v.capacity}</Td><Td><Status value={v.papers} /></Td><Td>{v.expiry}</Td>
              <Td>{v.branded ? <span className="rounded bg-purple-bg px-2 py-0.5 text-xs font-bold text-purple">Branded · earns bonus</span> : "—"}</Td><Td><Status value={v.status} /></Td>
            </Row>
          ))}
        </DataTable>
      )}
      {tab === "Drivers" && (
        <DataTable head={["Driver", "Phone", "App language", "Driver app setup", "Rating on their trips", "Trips", "Now"]} isEmpty={!s.drivers.some((d) => has(d.name + d.phone))} empty="No drivers match.">
          {s.drivers.filter((d) => has(d.name + d.phone)).map((d) => (
            <Row key={d.name} onClick={() => go(`${BASE}/fleet/driver/${slug(d.name)}`)}>
              <Td><div className="flex items-center gap-3"><Initials name={d.name} square={false} size={34} /><b className="text-heading">{d.name}</b></div></Td>
              <Td>{d.phone}</Td><Td>{d.language}</Td>
              <Td><TwoLine top={<Status value={d.account} />} bottom={`${Math.min(driverStep(d.account), 4)} of 4 steps`} /></Td>
              <Td><span className="inline-flex items-center gap-1 font-semibold"><Star size={13} className="fill-warning text-warning" />{avg(d.name)}</span></Td><Td>{d.trips}</Td><Td>{d.account === "Active" ? d.status : "—"}</Td>
            </Row>
          ))}
        </DataTable>
      )}
      {tab === "Logins" && (
        <DataTable head={["Name", "Email", "Role", "Can see", "Status"]} isEmpty={!s.logins.some((l) => has(l.name + l.email))} empty="No logins match.">
          {s.logins.filter((l) => has(l.name + l.email)).map((l) => <Row key={l.email}><Td><div className="flex items-center gap-3"><Initials name={l.name} square={false} size={34} /><b className="text-heading">{l.name}</b></div></Td><Td>{l.email}</Td><Td>{l.role}</Td><Td>{l.role === "Owner" ? "Everything, including payments" : "Jobs, vans, drivers, Transport Rooms (not payments)"}</Td><Td><Status value={l.status} /></Td></Row>)}
        </DataTable>
      )}
      {addUser && (
        <Modal title="Add a dispatcher login" sub="Dispatchers see jobs, vans, drivers and Transport Rooms — not payments." onClose={() => { setAddUser(false); setF({ name: "", email: "" }) }}
          footer={<><Btn kind="outline" onClick={() => { setAddUser(false); setF({ name: "", email: "" }) }}>Cancel</Btn><Btn disabled={!f.name.trim() || !f.email.includes("@")} onClick={() => {
            carrierStore.set((x) => ({ ...x, logins: [...x.logins, { name: f.name.trim(), email: f.email.trim(), role: "Carrier dispatcher", status: "Invited" }] }))
            show(`Invitation email sent to ${f.email}`); setAddUser(false); setF({ name: "", email: "" })
          }}>Send Invitation</Btn></>}>
          <div className="flex flex-col gap-3">
            <Field label="Full name"><input className={inputCls} value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} /></Field>
            <Field label="Email"><input className={inputCls} value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} /></Field>
          </div>
        </Modal>
      )}
      {toast}
    </PortalPage>
  )
}

/* ----- Add a van: 3 clear steps ----- */
export function CarrierAddVan() {
  const go = useNavigate()
  const s = useCarrier()
  const [step, setStep] = useState(1)
  const [plate, setPlate] = useState("")
  const [type, setType] = useState("")
  const [cap, setCap] = useState("")
  const [up, setUp] = useState<Record<string, "reading" | "done">>({})
  const clean = plate.replace(/\s/g, "").toUpperCase()
  const dup = !!clean && s.vans.some((v) => v.plate.replace(/\s/g, "").toUpperCase() === clean)
  const detailsOk = clean.length >= 5 && !dup && !!type && !!cap.trim()
  const papersOk = VAN_PAPERS.every((p) => up[p.name] === "done")
  const upload = (n: string) => { setUp((u) => ({ ...u, [n]: "reading" })); window.setTimeout(() => setUp((u) => ({ ...u, [n]: "done" })), 1100) }
  const finish = () => {
    const pl = plate.trim().toUpperCase()
    carrierStore.set((x) => ({ ...x, vans: [...x.vans, { plate: pl, type, capacity: cap.trim(), papers: "Checking", expiry: "31 Mar 2027", branded: false, status: "Available" }] }))
    window.setTimeout(() => carrierStore.set((x) => ({ ...x, vans: x.vans.map((v) => (v.plate === pl ? { ...v, papers: "Valid" } : v)) })), 3000)
    notify(`Van ${pl} added. EXTRIA is checking the papers.`, `${BASE}/fleet/van/${slug(pl)}`)
    go(`${BASE}/fleet/van/${slug(pl)}`)
  }
  return (
    <PortalPage title="Add a van" sub="Three short steps. The van can get job offers once EXTRIA has checked its papers." right={<Btn kind="outline" onClick={() => go(`${BASE}/fleet`)}>Cancel</Btn>}>
      <StepBar steps={["Van details", "Vehicle papers", "Check and add"]} at={step} />
      <div className="grid grid-cols-3 gap-5">
        <div className="col-span-2 rounded-2xl bg-white p-6 preserve-2">
          {step === 1 && (
            <div className="flex flex-col gap-5">
              <SubTitle>Tell us about the van</SubTitle>
              <Field label="Number plate"><input className={inputCls} value={plate} onChange={(e) => setPlate(e.target.value)} placeholder="e.g. 5521 MNB" /></Field>
              {dup && <Text className="-mt-3 text-xs font-semibold text-danger">This van is already in your list.</Text>}
              <div>
                <Text className="mb-2 text-xs font-semibold uppercase tracking-wide text-body">Type of van</Text>
                <div className="grid grid-cols-2 gap-2">
                  {VAN_TYPES.map((t) => (
                    <label key={t} className={cn("flex cursor-pointer items-center gap-3 rounded-xl border p-3", type === t ? "border-brand bg-shade-f8faff" : "border-border")}>
                      <input type="radio" name="vantype" checked={type === t} onChange={() => { setType(t); if (!cap) setCap(t === "Van" ? "1.2 t" : t === "Box truck" ? "7.5 t" : t === "Refrigerated van" ? "3.5 t · 2–8 °C" : "3.5 t") }} />
                      <Truck size={17} className="text-brand" /><Text className="text-sm font-semibold text-heading">{t}</Text>
                    </label>
                  ))}
                </div>
              </div>
              <Field label="Maximum load"><input className={inputCls} value={cap} onChange={(e) => setCap(e.target.value)} placeholder="e.g. 3.5 t" /></Field>
            </div>
          )}
          {step === 2 && (
            <div className="flex flex-col gap-3">
              <SubTitle>Upload the vehicle papers</SubTitle>
              <Text className="-mt-1 mb-1 text-sm text-muted">A clear photo or PDF of each paper. The AI reads the expiry dates and reminds you 30 and 7 days before they run out.</Text>
              {VAN_PAPERS.map((p) => {
                const st = up[p.name]
                return (
                  <div key={p.name} className={cn("flex items-center gap-4 rounded-xl border-2 border-dashed p-4", st === "done" ? "border-shade-a7f3d0 bg-shade-ecfdf5" : "border-border")}>
                    <div className={cn("grid size-10 shrink-0 place-items-center rounded-lg", st === "done" ? "bg-success-bg text-success" : "bg-brand-light text-brand")}>{st === "done" ? <CheckCircle2 size={19} /> : <FileText size={19} />}</div>
                    <div className="flex-1">
                      <Text className="text-sm font-bold text-heading">{p.name}</Text>
                      <Text className="text-xs text-muted">{st === "done" ? `Uploaded · the AI read: ${p.expiry === "No expiry" ? "no expiry date" : "expires " + p.expiry}` : st === "reading" ? "Reading the paper…" : p.hint}</Text>
                    </div>
                    {st === "reading" ? <span className="h-5 w-5 animate-spin rounded-full border-2 border-brand border-t-transparent" />
                      : <Btn kind={st === "done" ? "outline" : "soft"} icon={<Upload size={14} />} onClick={() => upload(p.name)}>{st === "done" ? "Replace" : "Upload"}</Btn>}
                  </div>
                )
              })}
            </div>
          )}
          {step === 3 && (
            <div className="flex flex-col gap-5">
              <SubTitle right={<Btn kind="ghost" onClick={() => setStep(1)}>Change</Btn>}>Van details</SubTitle>
              <KV items={[["Number plate", plate.trim().toUpperCase()], ["Type", type], ["Maximum load", cap]]} />
              <SubTitle right={<Btn kind="ghost" onClick={() => setStep(2)}>Change</Btn>}>Vehicle papers</SubTitle>
              <div className="flex flex-col gap-2">
                {VAN_PAPERS.map((p) => <div key={p.name} className="flex items-center justify-between rounded-lg bg-surface px-4 py-2.5 text-sm"><span className="flex items-center gap-2 text-body"><CheckCircle2 size={15} className="text-success" /> {p.name}</span><span className="text-muted">{p.expiry === "No expiry" ? "No expiry date" : `Expires ${p.expiry}`}</span></div>)}
              </div>
            </div>
          )}
          <div className="mt-8 flex items-center justify-between border-t border-border pt-5">
            {step > 1 ? <Btn kind="outline" onClick={() => setStep(step - 1)}>Back</Btn> : <span />}
            {step === 1 && <Btn disabled={!detailsOk} onClick={() => setStep(2)}>Continue</Btn>}
            {step === 2 && <Btn disabled={!papersOk} onClick={() => setStep(3)}>Continue</Btn>}
            {step === 3 && <Btn icon={<Check size={14} />} onClick={finish}>Add Van</Btn>}
          </div>
        </div>
        <div className="flex flex-col gap-4">
          <Panel title="What happens next">
            <div className="flex flex-col gap-3 text-sm text-body">
              {[["1", "You add the van and its papers."], ["2", "EXTRIA checks the papers. This usually takes a few minutes."], ["3", "The van shows as Valid and can get job offers that match it."]].map(([n, t]) => (
                <div key={n} className="flex gap-3"><span className="grid size-6 shrink-0 place-items-center rounded-full bg-brand-light text-xs font-bold text-brand">{n}</span><span>{t}</span></div>
              ))}
            </div>
          </Panel>
          <AIBox title="Good to know">If a paper is about to expire, the van can’t get new jobs after that date. Upload the new paper from the van’s page.</AIBox>
        </div>
      </div>
    </PortalPage>
  )
}

/* ----- Add a driver: 3 clear steps (the driver finishes the setup in the driver app) ----- */
export function CarrierAddDriver() {
  const go = useNavigate()
  const s = useCarrier()
  const [step, setStep] = useState(1)
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [lang, setLang] = useState("Spanish")
  const first = name.trim().split(" ")[0] || "the driver"
  const exists = s.drivers.some((d) => d.name.toLowerCase() === name.trim().toLowerCase())
  const ok = name.trim().split(" ").length >= 2 && phone.replace(/\D/g, "").length >= 9 && !exists
  const added = s.drivers.find((d) => d.name === name.trim())
  return (
    <PortalPage title="Add a driver" sub="Each driver has their own login in the driver app and passes an ID check before they can drive for you." right={<Btn kind="outline" onClick={() => go(`${BASE}/fleet`)}>{step === 3 ? "Close" : "Cancel"}</Btn>}>
      <StepBar steps={["Driver details", "Send the app invite", "Driver finishes in the app"]} at={step} />
      <div className="grid grid-cols-3 gap-5">
        <div className="col-span-2 rounded-2xl bg-white p-6 preserve-2">
          {step === 1 && (
            <div className="flex flex-col gap-5">
              <SubTitle>Who is the driver?</SubTitle>
              <Field label="Full name"><input className={inputCls} value={name} onChange={(e) => setName(e.target.value)} placeholder="First name and surname" /></Field>
              {exists && <Text className="-mt-3 text-xs font-semibold text-danger">This driver is already in your list.</Text>}
              <Field label="Mobile number"><input className={inputCls} value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+34 6.." /></Field>
              <Field label="Language for the driver app"><select className={inputCls} value={lang} onChange={(e) => setLang(e.target.value)}>{["Spanish", "English", "Romanian", "French", "Catalan", "Portuguese"].map((l) => <option key={l}>{l}</option>)}</select></Field>
            </div>
          )}
          {step === 2 && (
            <div className="flex flex-col gap-5">
              <SubTitle>Check the invite and send it</SubTitle>
              <div className="rounded-2xl bg-surface p-5">
                <Text className="text-xs font-semibold uppercase tracking-wide text-muted">SMS to {phone} · in {lang}</Text>
                <div className="mt-3 max-w-md rounded-2xl rounded-tl-sm bg-white p-4 text-sm leading-relaxed text-body shadow-sm">
                  Hello {first}, {COMPANY} added you as a driver on EXTRIA. Install the EXTRIA Driver app here and follow the steps: extria.app/d/7KQ2
                </div>
              </div>
              <div>
                <Text className="mb-3 text-sm font-bold text-heading">What {first} does in the driver app</Text>
                <div className="grid grid-cols-2 gap-3">
                  {([[Smartphone, "Installs the app", "From the link in the SMS"], [ShieldCheck, "Sets a password", "Their own login, not yours"], [FileText, "Photos of the driving licence", "Front and back"], [Camera, "ID check", "ID card and a selfie"]] as const).map(([Icon, t, d]) => (
                    <div key={t} className="flex gap-3 rounded-xl border border-border p-3">
                      <div className="grid size-9 shrink-0 place-items-center rounded-lg bg-brand-light text-brand"><Icon size={17} /></div>
                      <div><Text className="text-sm font-semibold text-heading">{t}</Text><Text className="text-xs text-muted">{d}</Text></div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
          {step === 3 && (
            <div className="flex flex-col gap-5">
              <div className="flex items-center gap-3 rounded-xl bg-success-bg px-4 py-3 text-sm font-semibold text-shade-15803d"><CheckCircle2 size={18} /> Invite sent to {name.trim()} at {phone}.</div>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <SubTitle>Setup progress</SubTitle>
                  <DriverSetup account={added?.account || "Invited"} />
                </div>
                <div className="rounded-xl bg-surface p-4 text-sm text-body">
                  You can give jobs to {first} once the ID check is done. We send you a notification when {first} is ready. You can follow the progress on {first}’s page in Vans & Drivers.
                </div>
              </div>
            </div>
          )}
          <div className="mt-8 flex items-center justify-between border-t border-border pt-5">
            {step === 2 ? <Btn kind="outline" onClick={() => setStep(1)}>Back</Btn> : <span />}
            {step === 1 && <Btn disabled={!ok} onClick={() => setStep(2)}>Continue</Btn>}
            {step === 2 && <Btn icon={<Send size={14} />} onClick={() => {
              carrierStore.set((x) => ({ ...x, drivers: [...x.drivers, { name: name.trim(), phone: phone.trim(), language: lang, licence: "Added in the driver app", account: "Invited", status: "Off today", trips: 0 }] }))
              setStep(3)
            }}>Send Invite</Btn>}
            {step === 3 && <div className="flex gap-2"><Btn kind="outline" onClick={() => go(`${BASE}/fleet`)}>Back to Vans & Drivers</Btn><Btn onClick={() => go(`${BASE}/fleet/driver/${slug(name.trim())}`)}>Open {first}’s Page</Btn></div>}
          </div>
        </div>
        <div className="flex flex-col gap-4">
          <Panel title="Why drivers have their own login">
            <Text className="text-sm leading-relaxed text-body">Each driver sees only their own jobs, shares location only during a trip, and does pickup and proof of delivery in the app. Customers rate your company; you see which driver did each trip.</Text>
          </Panel>
        </div>
      </div>
    </PortalPage>
  )
}

/* ----- One van or one driver (same page layout as the admin) ----- */
export function CarrierFleetItem() {
  const { kind, id } = useParams()
  return <FleetItemPage key={`${kind}-${id}`} />
}

function FleetItemPage() {
  const { kind, id } = useParams()
  const go = useNavigate()
  const s = useCarrier()
  const [tab, setTab] = useState("overview")
  const [toast, show] = useToast()
  const van = kind === "van" ? s.vans.find((v) => slug(v.plate) === id) : undefined
  const driver = kind === "driver" ? s.drivers.find((d) => slug(d.name) === id) : undefined
  if (!van && !driver) return <PortalPage title="Not found"><Btn className="w-fit" onClick={() => go(`${BASE}/fleet`)}>Back to Vans & Drivers</Btn></PortalPage>
  const trips = s.jobs.filter((x) => x.status !== "Offer" && ((van && x.van === van.plate) || (driver && x.driver === driver.name)))
  const rated = trips.filter((t) => t.rating)
  const current = trips.find((t) => t.status !== "Delivered")
  const setVan = (patch: Partial<NonNullable<typeof van>>) => carrierStore.set((x) => ({ ...x, vans: x.vans.map((v) => (v.plate === van!.plate ? { ...v, ...patch } : v)) }))
  const tripTable = (
    <DataTable head={["Delivery", "Route", "Customer", driver ? "Van" : "Driver", "Status", "Customer rating"]} isEmpty={trips.length === 0} empty="No trips yet.">
      {trips.map((t) => (
        <Row key={t.id} onClick={() => go(`${BASE}/jobs/${t.id}`)}>
          <Td className="font-bold text-heading">{t.ref}</Td><Td>{t.from.split(",")[0]} → {t.to.split(",")[0]}</Td><Td>{t.customer}</Td><Td>{driver ? t.van : t.driver || "—"}</Td><Td><Status value={statusOf(t)} /></Td>
          <Td>{t.rating ? <span className="inline-flex items-center gap-1 font-semibold"><Star size={13} className="fill-warning text-warning" />{t.rating.stars}</span> : "—"}</Td>
        </Row>
      ))}
    </DataTable>
  )
  const nowCard = current ? (
    <div className="overflow-hidden rounded-2xl border border-border">
      <div className="flex items-center justify-between border-b border-border px-5 py-3">
        <TwoLine top={`${driver ? "Now driving" : "On a delivery"} · ${current.ref}`} bottom={`${current.from.split(",")[0]} → ${current.to.split(",")[0]} · ${driver ? current.van : current.driver || "no driver yet"}`} />
        <Btn kind="outline" onClick={() => go(`${BASE}/jobs/${current.id}`)}>Open Delivery</Btn>
      </div>
      <LiveMap height={280} state={trackOf(current)} progress={current.progress} from={current.from.split(",")[0]} to={current.to.split(",")[0]} eta={current.status === "Assigned" ? "Pickup " + current.pickup.replace(/^(Today|Tomorrow) /, "") : current.eta.replace(/^(Today|Tomorrow) /, "")} />
    </div>
  ) : (
    <Panel title="Now" className="border border-border shadow-none!"><Text className="text-sm text-muted">No delivery right now.</Text></Panel>
  )

  if (van) {
    const papers: [string, string, string][] = [["Vehicle registration", "Valid", "No expiry"], ["Technical inspection (ITV)", van.papers, van.expiry], ["Insurance", van.papers === "Checking" ? "Checking" : "Valid", "31 Mar 2027"]]
    const uploadNew = () => { setVan({ papers: "Checking" }); show("Papers uploaded. The AI is reading the expiry date."); window.setTimeout(() => setVan({ papers: "Valid", expiry: "15 Dec 2027" }), 2500) }
    return (
      <DetailShell backLabel="Vans & Drivers" onBack={() => go(`${BASE}/fleet`)} crumb={van.plate} status={<Status value={van.papers} />}
        tabs={[["overview", "Overview"], ["trips", `Trips (${trips.length})`], ["papers", "Vehicle Papers"]]} tab={tab} setTab={setTab}
        actions={<Btn kind="outline" icon={<Upload size={14} />} onClick={uploadNew}>Upload New Papers</Btn>}
        header={
          <div className="flex items-center gap-5">
            <div className="grid size-16 place-items-center rounded-2xl bg-brand-light text-brand"><Truck size={30} /></div>
            <div className="flex-1">
              <Text as="h2" className="text-xl font-bold text-heading">{van.plate}</Text>
              <Text className="mt-1 text-sm text-muted">{van.type} · {van.capacity}{van.branded ? " · EXTRIA branded" : ""}</Text>
            </div>
            {[[trips.length, "Trips"], [van.expiry, "Papers expire"], [van.status, "Now"]].map(([v, k]) => (
              <div key={k as string} className="rounded-xl bg-shade-eff6ff px-5 py-3 text-center"><Text className="text-lg font-extrabold text-brand">{v}</Text><Text className="text-xs font-semibold text-muted">{k as string}</Text></div>
            ))}
          </div>
        }>
        {van.papers === "Expiring Soon" && <div className="mb-5 flex items-center gap-2 rounded-xl bg-warning-bg px-4 py-3 text-sm font-semibold text-shade-92400e"><AlertTriangle size={16} /> Papers expire on {van.expiry}. After that the van can’t get new jobs. <button className="ml-auto text-brand" onClick={uploadNew}>Upload new papers</button></div>}
        {van.papers === "Checking" && <div className="mb-5 flex items-center gap-2 rounded-xl bg-brand-light px-4 py-3 text-sm font-semibold text-brand"><span className="h-4 w-4 animate-spin rounded-full border-2 border-brand border-t-transparent" /> EXTRIA is checking the papers. The van can get job offers once they are valid.</div>}
        {tab === "overview" && (
          <div className="grid grid-cols-3 gap-5">
            <div className="col-span-2 flex flex-col gap-5">{nowCard}</div>
            <div className="flex flex-col gap-5">
              <Panel title="Details" className="border border-border shadow-none!"><KV cols={1} items={[["Type", van.type], ["Capacity", van.capacity], ["Branding", van.branded ? "EXTRIA branded · earns €0.04 / km" : "Not branded"], ["Owner", `${COMPANY} S.L.`]]} /></Panel>
              <Panel title="Availability" className="border border-border shadow-none!">
                <select className={inputCls} value={van.status} disabled={van.status === "On the Road"} onChange={(e) => { setVan({ status: e.target.value as typeof van.status }); show(`${van.plate}: ${e.target.value}`) }}>
                  {["Available", "Not available today", "Maintenance", ...(van.status === "On the Road" ? ["On the Road"] : [])].map((o) => <option key={o}>{o}</option>)}
                </select>
                <Text className="mt-2 text-xs text-muted">EXTRIA only offers jobs to available vans.</Text>
              </Panel>
            </div>
          </div>
        )}
        {tab === "trips" && tripTable}
        {tab === "papers" && (
          <DataTable head={["Paper", "Status", "Expires", ""]}>
            {papers.map(([n, st, ex]) => <Row key={n}><Td><span className="flex items-center gap-2 font-semibold text-heading"><FileText size={15} className="text-brand" /> {n}</span></Td><Td><Status value={st} /></Td><Td>{ex}</Td><Td><Btn kind="ghost" icon={<Upload size={14} />} onClick={uploadNew}>Upload New</Btn></Td></Row>)}
          </DataTable>
        )}
        {toast}
      </DetailShell>
    )
  }

  const d = driver!
  const first = d.name.split(" ")[0]
  const avgStars = rated.length ? (rated.reduce((a, t) => a + t.rating!.stars, 0) / rated.length).toFixed(1) : "—"
  return (
    <DetailShell backLabel="Vans & Drivers" onBack={() => go(`${BASE}/fleet`)} crumb={d.name} status={<Status value={d.account} />}
      tabs={[["overview", "Overview"], ["trips", `Trips (${trips.length})`], ["ratings", `Trip Ratings (${rated.length})`]]} tab={tab} setTab={setTab}
      actions={<>
        <Btn kind="outline" icon={<Phone size={14} />} onClick={() => callDriver(d.name, "General")}>Call</Btn>
        <Btn kind="outline" icon={<MessageSquare size={14} />} onClick={() => show(`Message sent to ${first} in the driver app`)}>Message</Btn>
        {d.account !== "Active" && <Btn kind="outline" icon={<Send size={14} />} onClick={() => show(`App invite sent again to ${d.phone}`)}>Resend App Invite</Btn>}
      </>}
      header={
        <div className="flex items-center gap-5">
          <Initials name={d.name} square={false} size={64} />
          <div className="flex-1">
            <Text as="h2" className="text-xl font-bold text-heading">{d.name}</Text>
            <Text className="mt-1 text-sm text-muted">Driver for {COMPANY} · {d.phone} · App in {d.language}</Text>
          </div>
          {[[d.trips, "Trips"], [avgStars, "Rating on trips"], [d.account === "Active" ? d.status : "Setting up", "Now"]].map(([v, k]) => (
            <div key={k as string} className="rounded-xl bg-shade-eff6ff px-5 py-3 text-center"><Text className="text-lg font-extrabold text-brand">{v}</Text><Text className="text-xs font-semibold text-muted">{k as string}</Text></div>
          ))}
        </div>
      }>
      {tab === "overview" && (
        <div className="grid grid-cols-3 gap-5">
          <div className="col-span-2 flex flex-col gap-5">
            {d.account !== "Active" ? (
              <div className="flex items-start gap-3 rounded-2xl border border-shade-fde68a bg-warning-bg p-5 text-sm text-heading">
                <Clock size={18} className="mt-0.5 shrink-0 text-shade-d97706" />
                <span><b>Waiting for {first} to finish the setup in the driver app.</b> {first} can’t get jobs until the ID check is done. If {first} did not get the SMS, use Resend App Invite.</span>
              </div>
            ) : nowCard}
            <Panel title="Details" className="border border-border shadow-none!">
              <KV items={[["Mobile", d.phone], ["App language", d.language], ["Driving licence", d.licence], ["Login", "Phone number + one-time code"], ["Location sharing", "Only during a trip"], ["Carrier", `${COMPANY} S.L.`]]} />
            </Panel>
          </div>
          <div className="flex flex-col gap-5">
            <Panel title="Driver app setup" className="border border-border shadow-none!"><DriverSetup account={d.account} /></Panel>
          </div>
        </div>
      )}
      {tab === "trips" && tripTable}
      {tab === "ratings" && (
        <DataTable head={["Delivery", "Customer", "Rating", "Comment"]} isEmpty={rated.length === 0} empty="No ratings yet.">
          {rated.map((t) => <Row key={t.id} onClick={() => go(`${BASE}/jobs/${t.id}`)}><Td className="font-bold text-heading">{t.ref}</Td><Td>{t.customer}</Td><Td><span className="inline-flex items-center gap-1 font-semibold"><Star size={13} className="fill-warning text-warning" />{t.rating!.stars}</span></Td><Td>“{t.rating!.text}”</Td></Row>)}
        </DataTable>
      )}
      {toast}
    </DetailShell>
  )
}

/* ============================== Report card ============================== */
export function CarrierReport() {
  const go = useNavigate()
  const s = useCarrier()
  const rated = s.jobs.filter((j) => j.rating)
  const expiring = s.vans.filter((v) => v.papers === "Expiring Soon")
  return (
    <PortalPage title="Your report card" sub="Only you and EXTRIA see this. A higher score means more job offers.">
      <div className="grid grid-cols-4 gap-4">
        <Stat label="Your score" value="94" sub="+2 since last month" subColor="var(--color-success)" pill="Out of 100" />
        <Stat label="On-time deliveries" value="96%" sub="Last 90 days" />
        <Stat label="Customer rating" value="★ 4.8" sub={`${rated.length} recent ratings`} />
        <Stat label="Problems" value="2" sub="Per 100 deliveries" />
      </div>
      <div className="grid grid-cols-3 gap-5">
        <Panel title="What makes your score" className="col-span-2">
          <div className="flex flex-col gap-4">
            {[["On-time deliveries", 96, "96%"], ["Accepts job offers", 91, "91%"], ["Few problems", 90, "2 per 100"], ["Customer ratings of your company", 96, "★ 4.8"], ["Documents up to date", expiring.length ? 80 : 100, expiring.length ? `${expiring.length} van’s papers expire soon` : "All valid"]].map(([k, v, t]) => (
              <div key={k as string}><div className="mb-1.5 flex justify-between text-sm"><span className="font-semibold text-heading">{k}</span><span className="text-muted">{t}</span></div><Bar value={v as number} color={(v as number) > 85 ? "var(--color-brand)" : "var(--color-warning)"} /></div>
            ))}
          </div>
        </Panel>
        <AIBox title="How to improve">{expiring.length ? `Renew the papers for van ${expiring[0].plate} before ${expiring[0].expiry}, and r` : "R"}eply to offers within 30 minutes — fast replies count for 15% of your score. Ask drivers to call ahead before arrival: it was the only comment in your last ratings.</AIBox>
      </div>
      <SubTitle>Latest customer ratings</SubTitle>
      <DataTable head={["Delivery", "Customer", "Rating", "Comment", "Driver on the trip"]} isEmpty={rated.length === 0} empty="No ratings yet.">
        {rated.map((j) => <Row key={j.id} onClick={() => go(`${BASE}/jobs/${j.id}`)}><Td className="font-bold text-heading">{j.ref}</Td><Td>{j.customer}</Td><Td><span className="inline-flex items-center gap-1 font-semibold"><Star size={13} className="fill-warning text-warning" />{j.rating!.stars}</span></Td><Td><span className="text-sm text-body">“{j.rating!.text}”</span></Td><Td>{j.driver}</Td></Row>)}
      </DataTable>
    </PortalPage>
  )
}

/* ============================== Calls (with EXTRIA and with your own drivers) ============================== */
export function CarrierCalls() {
  const go = useNavigate()
  const s = useCarrier()
  const [f, setF] = useState<"All" | "With EXTRIA" | "With my drivers" | "Missed">("All")
  const [q, setQ] = useState("")
  const [pick, setPick] = useState(false)
  const list = s.calls.filter((c) => (f === "All" || (f === "Missed" ? c.dir === "Missed" : f === "With EXTRIA" ? isExtria(c) : !isExtria(c))) && (!q.trim() || [c.who, c.topic, c.ref].join(" ").toLowerCase().includes(q.trim().toLowerCase())))
  const again = (c: Call) => (isExtria(c) ? callExtria("Calling back", c.ref) : callDriver(c.who.split(" · ")[0], "Calling back", c.ref))
  return (
    <PortalPage title="Calls" sub="Your calls with the EXTRIA team and with your own drivers. Every call is recorded, written down and summarised."
      right={<><Btn kind="outline" icon={<Phone size={14} />} onClick={() => setPick(true)}>Call a Driver</Btn><Btn icon={<Phone size={14} />} onClick={() => callExtria()}>Call EXTRIA</Btn></>}>
      <div className="grid grid-cols-4 gap-4">
        <Stat label="Calls this week" value={s.calls.length} sub="Recorded and summarised" />
        <Stat label="With EXTRIA" value={s.calls.filter(isExtria).length} sub="Support and operations" onClick={() => setF("With EXTRIA")} />
        <Stat label="With my drivers" value={s.calls.filter((c) => !isExtria(c)).length} sub="From this platform" onClick={() => setF("With my drivers")} />
        <Stat label="Missed" value={s.calls.filter((c) => c.dir === "Missed").length} sub="Call back when you can" subColor="var(--color-danger)" onClick={() => setF("Missed")} />
      </div>
      <Toolbar>
        <Chips options={["All", "With EXTRIA", "With my drivers", "Missed"] as const} value={f} onChange={setF} />
        <SearchBox value={q} onChange={setQ} placeholder="Search by person, topic or delivery" />
      </Toolbar>
      <DataTable head={["Direction", "With", "Topic", "Delivery", "Length", "When", ""]} isEmpty={list.length === 0} empty="No calls here.">
        {list.map((c) => (
          <Row key={c.id} onClick={() => go(`${BASE}/calls/${c.id}`)}>
            <Td><span className="inline-flex items-center gap-1.5">{c.dir === "Missed" ? <PhoneMissed size={14} className="text-danger" /> : c.dir === "Incoming" ? <PhoneIncoming size={14} className="text-success" /> : <PhoneOutgoing size={14} className="text-brand" />}{c.dir}</span></Td>
            <Td><div className="flex items-center gap-2">{isExtria(c) ? <div className="grid size-8 place-items-center rounded-full bg-brand text-white"><Phone size={13} /></div> : <Initials name={c.who.split(" · ")[0]} square={false} size={32} />}<TwoLine top={c.who.split(" · ")[0]} bottom={isExtria(c) ? "EXTRIA" : "Your driver"} /></div></Td>
            <Td className="font-semibold text-heading">{c.topic}</Td><Td>{c.ref || "—"}</Td><Td>{c.length}</Td><Td>{c.when}</Td>
            <Td>{c.dir === "Missed" && <span onClick={(e) => e.stopPropagation()}><Btn kind="soft" onClick={() => again(c)}>Call Back</Btn></span>}</Td>
          </Row>
        ))}
      </DataTable>
      {pick && (
        <Modal title="Call a driver" sub="Calls with your drivers are recorded and saved here, like calls with EXTRIA." onClose={() => setPick(false)} footer={<Btn kind="outline" onClick={() => setPick(false)}>Cancel</Btn>}>
          <div className="flex flex-col gap-2">
            {s.drivers.map((d) => (
              <div key={d.name} className="flex items-center gap-3 rounded-xl border border-border p-3">
                <Initials name={d.name} square={false} size={36} />
                <div className="flex-1"><Text className="text-sm font-bold text-heading">{d.name}</Text><Text className="text-xs text-muted">{d.phone} · {d.account === "Active" ? d.status : "Still setting up the app"}</Text></div>
                <Btn kind="soft" icon={<Phone size={14} />} onClick={() => { setPick(false); callDriver(d.name, "General") }}>Call</Btn>
              </div>
            ))}
          </div>
        </Modal>
      )}
    </PortalPage>
  )
}

export function CarrierCallDetail() {
  const { id } = useParams()
  const go = useNavigate()
  const s = useCarrier()
  const c = s.calls.find((x) => x.id === id)
  const [playing, setPlaying] = useState(false)
  const [pos, setPos] = useState(0)
  const [done, setDone] = useState<string[]>([])
  const [tab, setTab] = useState("summary")
  const total = c ? c.length.split(":").reduce((m, x) => m * 60 + Number(x), 0) : 0
  useEffect(() => {
    if (!playing) return
    const t = window.setInterval(() => setPos((p) => (p + 1 >= total ? (setPlaying(false), total) : p + 1)), 1000)
    return () => window.clearInterval(t)
  }, [playing, total])
  if (!c) return <PortalPage title="Call not found"><Btn className="w-fit" onClick={() => go(`${BASE}/calls`)}>Back to Calls</Btn></PortalPage>
  const ext = isExtria(c)
  const person = c.who.split(" · ")[0]
  const again = () => (ext ? callExtria(c.dir === "Missed" ? "Calling back" : c.topic, c.ref) : callDriver(person, c.dir === "Missed" ? "Calling back" : c.topic, c.ref))
  return (
    <DetailShell backLabel="Calls" onBack={() => go(`${BASE}/calls`)} crumb={c.topic} status={<Status value={c.dir === "Missed" ? "Missed" : "Completed"} />}
      tabs={[["summary", "Summary"], ["transcript", "Transcript"]]} tab={tab} setTab={setTab}
      actions={<Btn icon={<Phone size={14} />} onClick={again}>{c.dir === "Missed" ? "Call Back" : "Call Again"}</Btn>}
      header={
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-5">
            {ext ? <div className="grid size-16 place-items-center rounded-2xl bg-brand text-white"><Phone size={26} /></div> : <Initials name={person} square={false} size={64} />}
            <div className="flex-1">
              <Text as="h2" className="text-xl font-bold text-heading">{c.topic}</Text>
              <Text className="mt-1 text-sm text-muted">{c.dir} call · {c.who}{c.ref ? " · " + c.ref : ""}</Text>
            </div>
            {[[c.length, "Length"], [c.when, "When"], [ext ? "EXTRIA" : "Your driver", "With"]].map(([v, k]) => (
              <div key={k} className="rounded-xl bg-shade-eff6ff px-5 py-3 text-center"><Text className="text-lg font-extrabold text-brand">{v}</Text><Text className="text-xs font-semibold text-muted">{k}</Text></div>
            ))}
          </div>
          {c.dir !== "Missed" ? (
            <div className="flex items-center gap-3 rounded-xl bg-surface p-3">
              <Btn kind="soft" icon={playing ? <Pause size={14} /> : <Play size={14} />} onClick={() => { if (pos >= total) setPos(0); setPlaying(!playing) }}>{playing ? "Pause" : "Play Recording"}</Btn>
              <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-shade-c7d7fd"><div className="h-full bg-brand transition-all" style={{ width: `${(pos / (total || 1)) * 100}%` }} /></div>
              <Text className="w-20 text-right text-xs text-muted">{mmss(pos)} / {c.length}</Text>
            </div>
          ) : <div className="rounded-xl bg-surface p-3 text-sm text-muted">No recording. The call was not answered.</div>}
        </div>
      }>
      {tab === "summary" && (
        <div className="grid grid-cols-3 gap-5">
          <div className="col-span-2"><AIBox title="Call summary">{c.summary}</AIBox></div>
          <Panel title="Action points" className="border border-border shadow-none!">
            {c.actions.length === 0 && <Text className="text-sm text-muted">No action points.</Text>}
            {c.actions.map((a) => <label key={a} className="flex items-center gap-2 py-1 text-sm text-body"><input type="checkbox" checked={done.includes(a)} onChange={() => setDone(done.includes(a) ? done.filter((x) => x !== a) : [...done, a])} /> {a}</label>)}
          </Panel>
        </div>
      )}
      {tab === "transcript" && (
        <Panel className="border border-border shadow-none!">
          {c.lines.length === 0 ? <Text className="text-sm text-muted">No transcript.</Text> : (
            <div className="flex flex-col gap-3 text-sm text-body">
              {c.lines.map(([w, t], i) => w === "System" ? <Text key={i} className="text-center text-xs text-muted">{t}</Text> : <div key={i} className={w === "You" ? "ml-auto max-w-[75%] rounded-2xl bg-neutral-bg px-4 py-2.5" : "max-w-[75%] rounded-2xl border border-shade-c7d7fd bg-shade-f0f4ff px-4 py-2.5"}><b>{w}:</b> {t}</div>)}
            </div>
          )}
        </Panel>
      )}
    </DetailShell>
  )
}

/* ============================== Account & documents ============================== */
export function CarrierAccount() {
  const s = useCarrier()
  const [bank, setBank] = useState(false)
  const [nb, setNb] = useState({ iban: "", bank: "", owner: "Iberia Express Cargo S.L." })
  const [pw, setPw] = useState(false)
  const [codeOk, setCodeOk] = useState(false)
  const [toast, show] = useToast()
  const setDoc = (name: string, patch: Partial<(typeof s.docs)[number]>) => carrierStore.set((x) => ({ ...x, docs: x.docs.map((d) => (d.name === name ? { ...d, ...patch } : d)) }))
  const ownerOk = nb.owner.trim().toLowerCase().startsWith("iberia express cargo")
  return (
    <PortalPage title="Account & documents" sub="We remind you 30 and 7 days before any document expires.">
      <div className="grid grid-cols-2 gap-5">
        <Panel title="Company">
          <KV cols={2} items={[["Company", "Iberia Express Cargo S.L."], ["Status", <span className="inline-flex items-center gap-1 font-bold text-success"><BadgeCheck size={14} /> Verified</span>], ["Base", "Madrid, Spain"], ["Service area", "Spain, France, Germany"], ["Owner", "Lucía Navarro"], ["Programme", "Branding Partner"]]} />
          <div className="mt-4 flex gap-2"><Btn kind="outline" onClick={() => setPw(true)}>Change Password</Btn></div>
        </Panel>
        <Panel title="Documents">
          {s.docs.map((d) => (
            <div key={d.name} className="flex items-center justify-between gap-3 border-b border-neutral-bg py-3 last:border-0">
              <TwoLine top={d.name} bottom={d.expiry} />
              <div className="flex items-center gap-2">
                <Status value={d.status} />
                <Btn kind="ghost" onClick={() => { setDoc(d.name, { status: "Checking" }); show(`${d.name} uploaded. The AI is reading it.`); window.setTimeout(() => setDoc(d.name, { status: d.status === "Passed" ? "Passed" : "Valid", expiry: d.status === "Passed" ? "Checked today" : "Expires 15 Dec 2028" }), 2500) }}>Upload New</Btn>
              </div>
            </div>
          ))}
          {s.vans.filter((v) => v.papers === "Expiring Soon").map((v) => <div key={v.plate} className="mt-2 rounded-lg bg-warning-bg px-3 py-2 text-xs font-semibold text-shade-92400e">Van {v.plate} papers expire on {v.expiry}. Upload them in Vans & Drivers.</div>)}
        </Panel>
      </div>
      <Panel title="Bank account for payouts" right={!s.bank.pending ? <Btn kind="outline" onClick={() => setBank(true)}>Change Bank Account</Btn> : undefined}>
        <KV cols={3} items={[["IBAN", s.bank.iban], ["Bank", s.bank.bank], ["Account holder", s.bank.owner]]} />
        {s.bank.pending && (
          <div className="mt-4 flex items-start gap-3 rounded-xl bg-warning-bg px-4 py-3 text-sm text-heading">
            <Clock size={16} className="mt-0.5 text-shade-d97706" />
            <span className="flex-1"><b>New account waiting for EXTRIA approval:</b> {s.bank.pending.iban} · {s.bank.pending.bank} (sent {s.bank.pending.when}). For your safety, payouts go to the old account until EXTRIA Finance checks the change. They may call you on the number they already have.</span>
            <button className="text-sm font-semibold text-brand" onClick={() => { carrierStore.set((x) => ({ ...x, bank: { ...x.bank, pending: null } })); show("Change cancelled") }}>Cancel Change</button>
          </div>
        )}
      </Panel>
      {bank && (
        <Modal title="Change bank account" sub="For your safety, EXTRIA Finance approves every change before money goes to the new account." onClose={() => setBank(false)}
          footer={<><Btn kind="outline" onClick={() => setBank(false)}>Cancel</Btn><Btn disabled={nb.iban.replace(/\s/g, "").length < 15 || !nb.bank.trim() || !ownerOk || !codeOk} onClick={() => {
            carrierStore.set((x) => ({ ...x, bank: { ...x.bank, pending: { iban: nb.iban.replace(/\s/g, "").replace(/^(.{4}).*(.{4})$/, "$1 •••• •••• $2"), bank: nb.bank.trim(), when: "today" } } }))
            setBank(false); setCodeOk(false); setNb({ iban: "", bank: "", owner: "Iberia Express Cargo S.L." }); show("Sent to EXTRIA for approval")
          }}>Send for Approval</Btn></>}>
          <div className="flex flex-col gap-3">
            <Field label="New IBAN"><input className={inputCls} value={nb.iban} onChange={(e) => setNb({ ...nb, iban: e.target.value })} placeholder="ES.." /></Field>
            <Field label="Bank"><input className={inputCls} value={nb.bank} onChange={(e) => setNb({ ...nb, bank: e.target.value })} /></Field>
            <Field label="Account holder"><input className={inputCls} value={nb.owner} onChange={(e) => setNb({ ...nb, owner: e.target.value })} /></Field>
            {!ownerOk && <Text className="text-xs font-semibold text-danger">The account must be in the company’s name.</Text>}
            {codeOk ? <Text className="text-sm font-semibold text-success">✓ Phone code checked</Text> : <CodeCheck to="your phone" onDone={() => setCodeOk(true)} />}
          </div>
        </Modal>
      )}
      {pw && (
        <Modal title="Change password" onClose={() => setPw(false)} footer={<><Btn kind="outline" onClick={() => setPw(false)}>Cancel</Btn><Btn onClick={() => { setPw(false); show("Password changed") }}>Save</Btn></>}>
          <div className="flex flex-col gap-3"><Field label="Current password"><input type="password" className={inputCls} /></Field><Field label="New password"><input type="password" className={inputCls} /></Field></div>
        </Modal>
      )}
      {toast}
    </PortalPage>
  )
}
