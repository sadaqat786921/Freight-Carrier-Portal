import { notify } from "@/components/ui/Toaster"
import { useState, type ReactNode } from "react"
import { useNavigate } from "react-router"
import {
  AlertTriangle, BadgeCheck, Camera, CheckCircle2, ChevronRight, Clock, FileText, Home, Languages, LifeBuoy, MapPin, MessageCircle,
  Mic, Package, Plus, Send, Sparkles, Star, Truck, User, Wallet, XCircle,
} from "lucide-react"
import Text from "@/components/ui/Text"
import Button from "@/components/ui/Button"
import { MBtn, MCard, MHeader, MiniMap, Phone } from "@/phase2/external/shell"
import { Initials } from "@/phase2/ui"
import cn from "@/utils/cn"

/* ---------- Gallery wrapper ---------- */
export function Gallery({ title, sub, screens, at, setAt, children, backTo = "/portal", backLabel = "← All apps" }: {
  title: string; sub: string; screens: [string, string][]; at: string; setAt: (s: string) => void; children: ReactNode; backTo?: string; backLabel?: string
}) {
  const go = useNavigate()
  return (
    <div className="h-full overflow-auto bg-sidebar">
      <div className="mx-auto flex max-w-6xl items-start gap-12 px-8 py-10">
        <div className="flex w-[360px] shrink-0 flex-col gap-5 pt-4">
          <Button onClick={() => go(backTo)} className="w-fit text-sm font-semibold text-white/50 hover:text-white">{backLabel}</Button>
          <div>
            <Text as="h1" className="text-3xl font-bold text-white">{title}</Text>
            <Text className="mt-2 text-sm leading-relaxed text-white/55">{sub}</Text>
          </div>
          <div className="flex flex-col gap-1.5">
            <Text className="text-[10px] font-semibold tracking-widest text-white/30">SCREENS — TAP TO JUMP</Text>
            {screens.map(([id, label], i) => (
              <Button key={id} onClick={() => setAt(id)} className={cn("flex items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-semibold", at === id ? "bg-brand text-white" : "text-white/60 hover:bg-white/5 hover:text-white")}>
                <span className={cn("flex h-6 w-6 items-center justify-center rounded-full text-[11px]", at === id ? "bg-white/25" : "bg-white/10")}>{i + 1}</span>
                {label}
              </Button>
            ))}
          </div>
        </div>
        {children}
      </div>
    </div>
  )
}

export const Pill = ({ children, tone = "brand" }: { children: ReactNode; tone?: "brand" | "success" | "warning" | "danger" }) => (
  <span className={cn("rounded-full px-2 py-0.5 text-[10px] font-bold",
    tone === "brand" && "bg-brand-light text-brand", tone === "success" && "bg-success-bg text-success",
    tone === "warning" && "bg-warning-bg text-shade-b45309", tone === "danger" && "bg-danger-bg text-danger")}>{children}</span>
)
export const AI = ({ children }: { children: ReactNode }) => (
  <div className="rounded-2xl border border-shade-c7d7fd bg-shade-f0f4ff p-3 text-xs leading-relaxed text-body">
    <span className="mr-1.5 rounded bg-brand px-1 py-0.5 text-[9px] font-bold text-white">AI</span>{children}
  </div>
)

/* =====================================================================
   CUSTOMER APP
   ===================================================================== */
export function CustomerApp() {
  const [at, setAt] = useState("home")
  const [stars, setStars] = useState(0)
  const [docOk, setDocOk] = useState(false)
  const [tags, setTags] = useState<string[]>([])
  const [chat, setChat] = useState<string[]>([])
  const [msg, setMsg] = useState("")
  const [paid, setPaid] = useState(false)
  const tab = ["home", "track", "rate"].includes(at) ? (at === "home" ? "home" : "track") : ["new", "docs", "quote"].includes(at) ? "new" : "help"
  return (
    <Gallery
      title="Customer app"
      sub="The same account as the customer website. Book a delivery, upload the documents the AI asks for, track it live, chat in the Transport Room and rate the driver."
      at={at} setAt={setAt}
      screens={[["home", "Home"], ["new", "New delivery — describe goods"], ["docs", "AI documents check"], ["quote", "Price and payment"], ["track", "Live tracking + room"], ["rate", "Rate the driver"], ["help", "Help (AI helper)"]]}
    >
      <Phone tab={tab} onTab={(t) => setAt(t)} tabs={[{ id: "home", label: "Home", icon: Home }, { id: "new", label: "New", icon: Plus }, { id: "track", label: "Track", icon: MapPin }, { id: "help", label: "Help", icon: LifeBuoy }]}>
        {at === "home" && (
          <div className="flex flex-col gap-3 p-4">
            <div className="flex items-center justify-between">
              <div><Text className="text-xs text-muted">Good morning</Text><Text className="text-xl font-bold text-heading">Laura</Text></div>
              <span className="flex items-center gap-1 rounded-full bg-success-bg px-2 py-1 text-[10px] font-bold text-success"><BadgeCheck size={12} /> Verified</span>
            </div>
            <MBtn onClick={() => setAt("new")}><Plus size={16} /> Request a delivery</MBtn>
            <Text className="mt-1 text-xs font-bold uppercase tracking-wide text-muted">On the way</Text>
            {[["Barcelona → Lyon", "Arrives 16:05", "EX-24081", "warning", "+25 min"], ["Valencia → Milan", "Arrives tomorrow 10:00", "EX-24082", "success", "On time"]].map(([r, e, ref, tone, s]) => (
              <MCard key={ref} onClick={() => setAt("track")}>
                <div className="flex items-center justify-between"><Text className="text-sm font-bold text-heading">{r}</Text><Pill tone={tone as "warning"}>{s}</Pill></div>
                <Text className="mt-0.5 text-xs text-muted">{ref} · {e}</Text>
                <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-neutral-bg"><div className="h-full w-3/5 rounded-full bg-brand" /></div>
              </MCard>
            ))}
            <MCard onClick={() => notify("Invoice INV-2026-1184 opened")} className="flex items-center justify-between"><div><Text className="text-sm font-bold text-heading">Invoice to pay</Text><Text className="text-xs text-muted">€4,860 · due 10 Dec</Text></div><ChevronRight size={18} className="text-muted" /></MCard>
          </div>
        )}
        {at === "new" && (
          <div className="flex flex-col">
            <MHeader title="New delivery" sub="Step 2 of 5 · Goods" back={() => setAt("home")} />
            <div className="flex flex-col gap-3 p-4">
              <MCard><Text className="text-xs text-muted">Route</Text><Text className="text-sm font-bold text-heading">Barcelona → Lyon · Tue 08:00–10:00</Text></MCard>
              <Text className="text-xs font-semibold text-body">What are you sending?</Text>
              <div className="rounded-xl border border-border bg-white p-3 text-sm text-heading">Vaccines in insulated boxes, 12 pallets, keep between 2 and 8 °C</div>
              <div className="grid grid-cols-3 gap-2">{[0, 1, 2].map((i) => <div key={i} className="flex h-20 items-center justify-center rounded-xl bg-neutral-bg text-muted"><Camera size={18} /></div>)}</div>
              <MBtn onClick={() => setAt("docs")}><Sparkles size={15} /> Check my goods</MBtn>
            </div>
          </div>
        )}
        {at === "docs" && (
          <div className="flex flex-col">
            <MHeader title="Documents" sub="Step 3 of 5" back={() => setAt("new")} />
            <div className="flex flex-col gap-3 p-4">
              <AI>Your goods are <b>Pharma (2–8 °C)</b>. The law needs these 4 documents. Only refrigerated, pharma-trained carriers will get this job.</AI>
              {[["GDP certificate", docOk ? "ok" : "bad"], ["Temperature log template", "ok"], ["Commercial invoice", "ok"], ["Safety data sheet", "ok"]].map(([n, s]) => (
                <div key={n} className={cn("rounded-xl border bg-white p-3", s === "bad" ? "border-danger" : "border-border")}>
                  <div className="flex items-center gap-2">
                    {s === "ok" ? <CheckCircle2 size={18} className="text-success" /> : <XCircle size={18} className="text-danger" />}
                    <Text className="flex-1 text-sm font-semibold text-heading">{n}</Text>
                    {s === "bad" && <Button onClick={() => setDocOk(true)} className="rounded-lg bg-brand px-2.5 py-1 text-xs font-bold text-white">Re-upload</Button>}
                  </div>
                  {s === "bad" && <Text className="mt-1.5 text-xs font-semibold text-danger">Expired on 20 Nov 2026. Please upload the current one.</Text>}
                </div>
              ))}
              <MBtn kind={docOk ? "primary" : "outline"} onClick={() => docOk && setAt("quote")}>{docOk ? "See the price" : "Fix 1 document to continue"}</MBtn>
            </div>
          </div>
        )}
        {at === "quote" && (
          <div className="flex flex-col">
            <MHeader title="Your price" sub="Step 4 of 5" back={() => setAt("docs")} />
            <div className="flex flex-col gap-3 p-4">
              <MCard className="bg-sidebar!">
                <Text className="text-xs text-white/60">Price approved by EXTRIA</Text>
                <Text className="text-4xl font-extrabold text-white">€1,420</Text>
                <Text className="mt-1 text-xs text-white/60">Valid until today 18:00 · VAT included</Text>
              </MCard>
              <MCard>
                {[["Route", "Barcelona → Lyon"], ["Pickup", "Tue 08:00–10:00"], ["Van", "Refrigerated · 2–8 °C"], ["Arrives", "Tue around 15:40"]].map(([k, v]) => (
                  <div key={k} className="flex justify-between py-1.5 text-sm"><span className="text-muted">{k}</span><b className="text-heading">{v}</b></div>
                ))}
              </MCard>
              {paid ? (
                <>
                  <div className="flex items-center gap-2 rounded-xl bg-success-bg p-3 text-sm font-semibold text-success"><CheckCircle2 size={18} /> Paid. Booking confirmed — we sent an email too.</div>
                  <MBtn onClick={() => setAt("track")}>Follow my delivery</MBtn>
                </>
              ) : (
                <>
                  <MBtn onClick={() => { setPaid(true); notify("Payment received") }}>Accept and pay €1,420</MBtn>
                  <MBtn kind="outline" onClick={() => setAt("help")}>Ask a question first</MBtn>
                </>
              )}
            </div>
          </div>
        )}
        {at === "track" && (
          <div className="flex flex-col">
            <div className="relative">
              <MiniMap progress={0.6} h={300} />
              <span className="absolute left-4 top-4 rounded-full bg-sidebar px-3 py-1.5 text-xs font-bold text-white shadow">EX-24081 · live</span>
            </div>
            <div className="-mt-5 flex flex-col gap-3 rounded-t-3xl bg-canvas p-4">
              <MCard>
                <div className="flex items-center justify-between"><div><Text className="text-xs text-muted">Arriving</Text><Text className="text-2xl font-bold text-heading">16:05</Text></div><Pill tone="warning">+25 min traffic</Pill></div>
                <div className="mt-3 flex items-center gap-3 border-t border-neutral-bg pt-3"><Initials name="Carlos Romero" square={false} size={36} /><div className="flex-1"><Text className="text-sm font-bold text-heading">Carlos Romero</Text><Text className="text-xs text-muted">Iberia Express · 7310 HJP · 4 °C</Text></div></div>
              </MCard>
              <MCard>
                <div className="mb-2 flex items-center gap-1.5"><MessageCircle size={14} className="text-brand" /><Text className="text-sm font-bold text-heading">Transport Room</Text></div>
                <Text className="text-xs text-body"><b>Carlos (driver):</b> Pickup done, 12 pallets, temperature 4 °C.</Text>
                <Text className="mt-1 text-[10px] italic text-muted"><Languages size={10} className="mr-1 inline" />Translated from Spanish</Text>
                {chat.map((c, i) => <div key={i} className="ml-auto mt-2 w-fit max-w-[85%] rounded-2xl bg-brand px-3 py-1.5 text-xs text-white">{c}</div>)}
                <div className="mt-3 flex gap-2"><input value={msg} onChange={(e) => setMsg(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && msg.trim()) { setChat([...chat, msg]); setMsg("") } }} placeholder="Message…" className="h-9 flex-1 rounded-lg bg-surface px-3 text-xs outline-none" /><Button aria-label="Send" disabled={!msg.trim()} onClick={() => { setChat([...chat, msg]); setMsg("") }} className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand text-white disabled:opacity-50"><Send size={14} /></Button></div>
              </MCard>
            </div>
          </div>
        )}
        {at === "rate" && (
          <div className="flex flex-col items-center gap-4 p-6 pt-10 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-success-bg text-success"><CheckCircle2 size={32} /></div>
            <Text className="text-xl font-bold text-heading">Delivered at 16:02</Text>
            <div className="w-full overflow-hidden rounded-2xl bg-neutral-bg"><div className="flex h-28 items-center justify-center text-muted"><Camera size={22} /></div><Text className="bg-white p-2 text-xs text-muted">Received by Jordi Puig · signed</Text></div>
            <Initials name="Carlos Romero" square={false} size={56} />
            <Text className="text-base font-bold text-heading">How was Carlos?</Text>
            <div className="flex gap-1.5">{[1, 2, 3, 4, 5].map((n) => <Button key={n} onClick={() => setStars(n)}><Star size={34} className={n <= stars ? "fill-warning text-warning" : "text-shade-d1d5db"} /></Button>)}</div>
            {stars > 0 && <div className="flex flex-wrap justify-center gap-1.5">{["On time", "Careful", "Friendly", "Called ahead"].map((t) => <Button key={t} onClick={() => setTags(tags.includes(t) ? tags.filter((x) => x !== t) : [...tags, t])} className={cn("rounded-full border px-2.5 py-1 text-xs font-semibold", tags.includes(t) ? "border-brand bg-brand-light text-brand" : "border-border bg-white text-body")}>{t}</Button>)}</div>}
            <MBtn onClick={() => { if (stars) notify("Thank you! Your rating was sent."); setAt("home") }}>{stars ? "Send rating" : "Skip"}</MBtn>
          </div>
        )}
        {at === "help" && (
          <div className="flex h-full flex-col">
            <MHeader title="Help" sub="Answers 24/7 · your language" />
            <div className="flex flex-1 flex-col gap-2.5 p-4">
              <AI>Hi Laura! I can tell you where a delivery is, send invoices or documents, or connect you to our team.</AI>
              <div className="ml-auto max-w-[80%] rounded-2xl bg-brand px-3 py-2 text-xs text-white">Can I change the drop-off address?</div>
              <AI>Changing an address can change the price, so I've passed this to our support team. Sofia will reply here.</AI>
              <div className="mx-auto rounded-full bg-neutral-bg px-3 py-1 text-[10px] font-semibold text-muted">Sofia from EXTRIA joined</div>
            </div>
          </div>
        )}
      </Phone>
    </Gallery>
  )
}

/* =====================================================================
   CARRIER APP
   ===================================================================== */
export function CarrierApp() {
  const [at, setAt] = useState("offers")
  const [declined, setDeclined] = useState<string[]>([])
  const [asking, setAsking] = useState<string | null>(null)
  const [problem, setProblem] = useState("Van broke down")
  const [invoiceUp, setInvoiceUp] = useState(false)
  const [van, setVan] = useState("")
  const [drv, setDrv] = useState("")
  const tab = at === "offers" || at === "assign" ? "jobs" : at === "active" || at === "problem" ? "active" : at
  return (
    <Gallery
      title="Carrier app"
      sub="For the carrier owner and their dispatcher. Accept job offers, choose the van and driver, follow deliveries, report problems and see payments."
      at={at} setAt={setAt}
      screens={[["offers", "Job offers"], ["assign", "Accept — choose van & driver"], ["active", "Active delivery + room"], ["problem", "Report a problem"], ["pay", "Payments (owner)"], ["card", "Report card"]]}
    >
      <Phone tab={tab} onTab={(t) => setAt(t === "jobs" ? "offers" : t)} tabs={[{ id: "jobs", label: "Offers", icon: Package }, { id: "active", label: "Active", icon: Truck }, { id: "pay", label: "Payments", icon: Wallet }, { id: "card", label: "Score", icon: Star }]}>
        {at === "offers" && (
          <div className="flex flex-col">
            <MHeader title="Job offers" sub={`Iberia Express Cargo · ${2 - declined.length} new`} />
            <div className="flex flex-col gap-3 p-4">
              {[["Barcelona → Munich", "Tomorrow 09:00 · Lithium batteries", "€1,690", 42], ["Valencia → Marseille", "Wed 06:00 · Chilled food", "€1,240", 118]].filter(([r]) => !declined.includes(r as string)).map(([r, s, p, m]) => (
                <MCard key={r as string}>
                  <div className="flex items-start justify-between"><div><Text className="text-sm font-bold text-heading">{r}</Text><Text className="mt-0.5 text-xs text-muted">{s}</Text></div><Text className="text-lg font-extrabold text-heading">{p}</Text></div>
                  <Text className="mt-2 flex items-center gap-1 text-xs font-semibold text-shade-d97706"><Clock size={12} /> {m} min left to reply</Text>
                  {asking === r ? (
                    <div className="mt-3 flex flex-col gap-1.5">
                      <Text className="text-xs font-semibold text-body">Why are you declining?</Text>
                      {["No van free", "No driver free", "Route not covered", "Price too low"].map((why) => (
                        <Button key={why} onClick={() => { setDeclined([...declined, r as string]); setAsking(null); notify(`Declined: ${why}. EXTRIA has been told.`) }} className="rounded-lg border border-border bg-white px-3 py-2 text-left text-xs font-semibold text-heading hover:border-brand">{why}</Button>
                      ))}
                      <Button onClick={() => setAsking(null)} className="py-1 text-xs font-semibold text-muted">Cancel</Button>
                    </div>
                  ) : (
                    <div className="mt-3 grid grid-cols-2 gap-2"><MBtn kind="outline" className="h-10" onClick={() => setAsking(r as string)}>Decline</MBtn><MBtn className="h-10" onClick={() => setAt("assign")}>Accept</MBtn></div>
                  )}
                </MCard>
              ))}
            </div>
          </div>
        )}
        {at === "assign" && (
          <div className="flex flex-col">
            <MHeader title="Assign the job" sub="Barcelona → Munich · EX-24083" back={() => setAt("offers")} />
            <div className="flex flex-col gap-2 p-4">
              <Text className="text-xs font-bold uppercase tracking-wide text-muted">Choose a van</Text>
              {[["4821 KLM", "Light Commercial · 3.5 t · free"], ["1209 GTR", "Van · 1.2 t · papers expire soon"]].map(([p, d]) => (
                <Button key={p} onClick={() => setVan(p)} className={cn("flex items-center gap-3 rounded-xl border bg-white p-3 text-left", van === p ? "border-brand" : "border-border")}><Truck size={18} className="text-brand" /><div className="flex-1"><Text className="text-sm font-bold text-heading">{p}</Text><Text className="text-xs text-muted">{d}</Text></div>{van === p && <CheckCircle2 size={18} className="text-brand" />}</Button>
              ))}
              <Text className="mt-2 text-xs font-bold uppercase tracking-wide text-muted">Choose a driver</Text>
              {[["Andrei Popa", "Romanian · ★ 4.7 · available"], ["Hugo Martín", "Spanish · ★ 4.6 · off today"]].map(([n, d]) => (
                <Button key={n} onClick={() => setDrv(n)} className={cn("flex items-center gap-3 rounded-xl border bg-white p-3 text-left", drv === n ? "border-brand" : "border-border")}><Initials name={n} square={false} size={32} /><div className="flex-1"><Text className="text-sm font-bold text-heading">{n}</Text><Text className="text-xs text-muted">{d}</Text></div>{drv === n && <CheckCircle2 size={18} className="text-brand" />}</Button>
              ))}
              <Text className="mt-1 text-[11px] text-muted">The driver gets an SMS with the driver app. The EXTRIA team can also add the driver.</Text>
              <MBtn className="mt-2" onClick={() => { if (!van || !drv) { notify("Choose a van and a driver first"); return } notify(`Job confirmed. ${drv} gets the app invite by SMS.`); setAt("active") }}>Confirm job</MBtn>
            </div>
          </div>
        )}
        {at === "active" && (
          <div className="flex flex-col">
            <MiniMap progress={0.6} h={210} />
            <div className="-mt-5 flex flex-col gap-3 rounded-t-3xl bg-canvas p-4">
              <MCard>
                <div className="flex items-center justify-between"><Text className="text-sm font-bold text-heading">Barcelona → Lyon</Text><Pill tone="warning">+25 min</Pill></div>
                <Text className="mt-0.5 text-xs text-muted">EX-24081 · Carlos Romero · 7310 HJP · 4 °C</Text>
              </MCard>
              <MCard>
                <Text className="mb-2 text-sm font-bold text-heading">Transport Room</Text>
                <AI>Heavy traffic near Perpignan. New arrival time 16:05.</AI>
                <Text className="mt-2 text-xs text-body"><b>Laura (customer):</b> Please call the Lyon warehouse 30 min before.</Text>
              </MCard>
              <MBtn kind="danger" onClick={() => setAt("problem")}><AlertTriangle size={15} /> Report a problem</MBtn>
            </div>
          </div>
        )}
        {at === "problem" && (
          <div className="flex flex-col">
            <MHeader title="Report a problem" sub="EX-24081" back={() => setAt("active")} />
            <div className="flex flex-col gap-2 p-4">
              {["Van broke down", "Delay / traffic", "Accident", "Goods damaged", "Other"].map((p) => (
                <Button key={p} onClick={() => setProblem(p)} className={cn("rounded-xl border bg-white p-3 text-left text-sm font-semibold", problem === p ? "border-danger text-danger" : "border-border text-heading")}>{p}</Button>
              ))}
              <AI>EXTRIA is alerted at once. I'm looking for a backup van nearby — a person will approve it.</AI>
              <MBtn kind="danger" onClick={() => { notify(`Reported: ${problem}. EXTRIA has been alerted.`); setAt("active") }}>Send report</MBtn>
            </div>
          </div>
        )}
        {at === "pay" && (
          <div className="flex flex-col">
            <MHeader title="Payments" sub="Owner only" />
            <div className="flex flex-col gap-3 p-4">
              <MCard className="bg-sidebar!"><Text className="text-xs text-white/60">To be paid</Text><Text className="text-3xl font-bold text-white">€6,240</Text><Text className="text-xs text-white/60">Next payout Friday</Text></MCard>
              {[["EX-24078", "€560", "Being checked", "brand"], ["EX-23977", "€1,330", "Paid 28 Nov", "success"], ["EX-24081", "€1,190", invoiceUp ? "Invoice sent" : "Upload invoice", invoiceUp ? "brand" : "warning"]].map(([r, a, s, t]) => (
                <MCard key={r} onClick={() => { if (s === "Upload invoice") { setInvoiceUp(true); notify("Invoice uploaded and linked to EX-24081") } else notify(`${r}: ${s}`) }} className="flex items-center justify-between"><div><Text className="text-sm font-bold text-heading">{r}</Text><Text className="text-xs text-muted">{a}</Text></div><Pill tone={t as "brand"}>{s}</Pill></MCard>
              ))}
              <MCard className="flex items-center justify-between"><div><Text className="text-sm font-bold text-heading">Branding bonus · Nov</Text><Text className="text-xs text-muted">18,420 km · 2 vans</Text></div><Text className="font-bold text-purple">€736.80</Text></MCard>
            </div>
          </div>
        )}
        {at === "card" && (
          <div className="flex flex-col items-center gap-4 p-6">
            <Text className="self-start text-lg font-bold text-heading">Your report card</Text>
            <div className="flex h-36 w-36 items-center justify-center rounded-full" style={{ background: "conic-gradient(var(--color-brand) 338deg, var(--color-neutral-bg) 0)" }}>
              <div className="flex h-28 w-28 flex-col items-center justify-center rounded-full bg-canvas"><Text className="text-4xl font-extrabold text-heading">94</Text><Text className="text-[10px] text-muted">out of 100</Text></div>
            </div>
            {[["On time", "96%"], ["Accepts offers", "91%"], ["Driver ratings", "★ 4.8"], ["Problems", "2 / 100"]].map(([k, v]) => (
              <div key={k} className="flex w-full justify-between rounded-xl bg-white px-4 py-3 text-sm"><span className="text-body">{k}</span><b className="text-heading">{v}</b></div>
            ))}
          </div>
        )}
      </Phone>
    </Gallery>
  )
}

/* =====================================================================
   DRIVER APP
   ===================================================================== */
export function DriverApp() {
  const [at, setAt] = useState("invite")
  const [ticks, setTicks] = useState<number[]>([])
  const [signed, setSigned] = useState(false)
  const [lang, setLang] = useState("Español")
  const [photo, setPhoto] = useState(false)
  const [podPhoto, setPodPhoto] = useState(false)
  const [docsOpen, setDocsOpen] = useState(false)
  const [issue, setIssue] = useState("Breakdown")
  const [said, setSaid] = useState<string[]>([])
  const [line, setLine] = useState("")
  const loggedIn = !["invite", "code", "lang", "location", "noloc"].includes(at)
  const tab = at === "room" ? "room" : at === "trips" ? "trips" : "job"
  return (
    <Gallery
      title="Driver app"
      sub="Mobile only. The driver joins from a text message, logs in with a phone code, and is guided through pickup, the trip and proof of delivery. Only voice while driving."
      at={at} setAt={setAt}
      screens={[["invite", "SMS invite"], ["code", "Log in with phone code"], ["lang", "Pick language"], ["location", "Allow location"], ["noloc", "Location turned off"], ["job", "Today's job"], ["pickup", "Pickup checklist"], ["drive", "On the road"], ["room", "Transport Room"], ["problem", "Report a problem"], ["pod", "Proof of delivery"], ["done", "Done"], ["trips", "My trips & ratings"]]}
    >
      <Phone dark={at === "drive"} tabs={loggedIn && at !== "drive" ? [{ id: "job", label: "Job", icon: Package }, { id: "room", label: "Room", icon: MessageCircle }, { id: "trips", label: "My trips", icon: User }] : undefined} tab={tab} onTab={setAt}>
        {at === "invite" && (
          <div className="flex h-full flex-col bg-shade-f0f0f0 p-4">
            <Text className="text-center text-xs text-muted">Messages · today 09:30</Text>
            <div className="mt-4 max-w-[85%] rounded-2xl bg-white p-3 text-sm text-heading shadow-sm">Hola Carlos, Iberia Express Cargo te ha añadido a la entrega EX-24081 (Barcelona → Lyon, mañana 08:00). Abre la app: <span className="font-semibold text-brand underline">extria.app/d/7KQ2</span></div>
            <MBtn className="mt-auto" onClick={() => setAt("code")}>Open the link</MBtn>
          </div>
        )}
        {at === "code" && (
          <div className="flex flex-col gap-4 p-6 pt-12">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand text-white"><Truck size={26} /></div>
            <Text className="text-2xl font-bold text-heading">Enter the code</Text>
            <Text className="text-sm text-muted">We sent a 6-digit code to +34 611 204 118. No password needed.</Text>
            <div className="flex gap-2">{"481920".split("").map((c, i) => <div key={i} className="flex h-12 flex-1 items-center justify-center rounded-xl border-2 border-brand bg-white text-xl font-bold text-heading">{c}</div>)}</div>
            <MBtn onClick={() => setAt("lang")}>Continue</MBtn>
          </div>
        )}
        {at === "lang" && (
          <div className="flex flex-col gap-3 p-6 pt-10">
            <Text className="text-2xl font-bold text-heading">Your language</Text>
            <Text className="text-sm text-muted">Every message and instruction will be in this language.</Text>
            {["Español", "English", "Français", "Română", "Italiano", "Deutsch"].map((l) => (
              <Button key={l} onClick={() => setLang(l)} className={cn("flex items-center justify-between rounded-xl border bg-white px-4 py-3 text-left text-sm font-semibold", lang === l ? "border-brand text-brand" : "border-border text-heading")}>{l}{lang === l && <CheckCircle2 size={18} />}</Button>
            ))}
            <MBtn onClick={() => setAt("location")}>Continue</MBtn>
          </div>
        )}
        {at === "location" && (
          <div className="flex flex-col items-center gap-4 p-6 pt-14 text-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-brand-light text-brand"><MapPin size={36} /></div>
            <Text className="text-2xl font-bold text-heading">Share your location during the trip</Text>
            <Text className="text-sm text-muted">Only while a trip is active. It lets the customer see the arrival time and helps us warn you early about delays.</Text>
            <MBtn onClick={() => setAt("job")}>Allow while on a trip</MBtn>
            <Button onClick={() => setAt("noloc")} className="text-sm font-semibold text-muted">Not now — the trip can't start without it</Button>
          </div>
        )}
        {at === "noloc" && (
          <div className="flex flex-col items-center gap-4 p-6 pt-14 text-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-danger-bg text-danger"><MapPin size={36} /></div>
            <Text className="text-2xl font-bold text-heading">You can't start the trip yet</Text>
            <Text className="text-sm text-muted">Location is off. Iberia Express Cargo and EXTRIA have been told you are not ready. Turn it on to continue.</Text>
            <MBtn onClick={() => setAt("job")}>Turn on location</MBtn>
          </div>
        )}
        {at === "job" && (
          <div className="flex flex-col">
            <MHeader title="Today's job" sub="EX-24081 · Iberia Express Cargo" />
            <div className="flex flex-col gap-3 p-4">
              <MCard>
                {[["Pickup", "08:00 · Carrer de la Indústria 88, Barcelona", "#0B1020"], ["Drop-off", "~15:40 · Rue de Gerland 120, Lyon", "#2E9E5B"]].map(([k, v, c]) => (
                  <div key={k} className="flex gap-3 py-2"><span className="mt-1 h-3 w-3 shrink-0 rounded-full" style={{ background: c }} /><div><Text className="text-xs text-muted">{k}</Text><Text className="text-sm font-semibold text-heading">{v}</Text></div></div>
                ))}
              </MCard>
              <MCard><Text className="text-xs text-muted">Goods</Text><Text className="text-sm font-bold text-heading">Vaccines · 12 pallets · keep 2–8 °C</Text><Text className="mt-1 text-xs text-muted">Van 7310 HJP (refrigerated)</Text></MCard>
              <AI>Leave by 07:35 to reach the pickup on time. Call the Lyon warehouse 30 minutes before arrival. Check the fridge shows 2–8 °C before loading.</AI>
              <MCard onClick={() => setDocsOpen(!docsOpen)}>
                <div className="flex items-center gap-2"><FileText size={16} className="text-brand" /><Text className="flex-1 text-sm font-semibold text-heading">4 documents for this load</Text><ChevronRight size={16} className={cn("text-muted transition-transform", docsOpen && "rotate-90")} /></div>
                {docsOpen && <div className="mt-2 flex flex-col gap-1 border-t border-neutral-bg pt-2">{["GDP certificate", "Temperature log", "Commercial invoice", "Safety data sheet"].map((x) => <Text key={x} className="flex items-center gap-2 text-xs text-body"><CheckCircle2 size={13} className="text-success" />{x}</Text>)}</div>}
              </MCard>
              <MBtn onClick={() => setAt("pickup")}>Start trip</MBtn>
            </div>
          </div>
        )}
        {at === "pickup" && (
          <div className="flex flex-col">
            <MHeader title="At pickup" sub="Tick each item" back={() => setAt("job")} />
            <div className="flex flex-col gap-2 p-4">
              {["Counted 12 pallets", "Fridge shows 2–8 °C", "Documents in the van", "Goods look undamaged"].map((c, i) => (
                <Button key={c} onClick={() => setTicks(ticks.includes(i) ? ticks.filter((x) => x !== i) : [...ticks, i])} className={cn("flex items-center gap-3 rounded-xl border bg-white p-3.5 text-left text-sm font-semibold", ticks.includes(i) ? "border-success text-heading" : "border-border text-body")}>
                  <span className={cn("flex h-6 w-6 items-center justify-center rounded-md border-2", ticks.includes(i) ? "border-success bg-success text-white" : "border-shade-d1d5db")}>{ticks.includes(i) && "✓"}</span>{c}
                </Button>
              ))}
              <Button onClick={() => setPhoto(true)} className={cn("flex h-28 items-center justify-center gap-2 rounded-xl border-2 text-sm font-semibold", photo ? "border-success bg-shade-ecfdf5 text-success" : "border-dashed border-border bg-white text-muted")}>{photo ? <><CheckCircle2 size={18} /> Photo added</> : <><Camera size={18} /> Take a photo of the goods</>}</Button>
              <MBtn className="mt-1" kind={ticks.length === 4 && photo ? "primary" : "outline"} onClick={() => ticks.length === 4 && photo ? setAt("drive") : notify("Tick every item and add a photo first")}>{ticks.length === 4 && photo ? "Picked up — drive" : `Tick all items (${ticks.length}/4) and add a photo`}</MBtn>
            </div>
          </div>
        )}
        {at === "drive" && (
          <div className="flex h-full flex-col">
            <div className="relative flex-1">
              <div className="absolute inset-0"><MiniMap progress={0.6} h="100%" /></div>
              <div className="absolute inset-x-4 top-4 rounded-2xl bg-white/95 p-4">
                <Text className="text-xs text-muted">Next</Text>
                <Text className="text-lg font-bold text-heading">Keep right · A-9 to Perpignan</Text>
              </div>
            </div>
            <div className="flex flex-col gap-3 bg-sidebar p-4">
              <div className="flex items-center justify-between text-white"><div><Text className="text-xs text-white/50">Arrive</Text><Text className="text-2xl font-bold">16:05</Text></div><div className="text-right"><Text className="text-xs text-white/50">Fridge</Text><Text className="text-2xl font-bold text-shade-6ee7b7">4 °C</Text></div></div>
              <div className="flex items-center gap-2 rounded-xl bg-white/10 px-3 py-2.5 text-xs text-white/80"><Mic size={15} /> Voice only while moving. Say "message EXTRIA" to talk.</div>
              <div className="grid grid-cols-2 gap-2"><MBtn kind="danger" className="h-11" onClick={() => setAt("problem")}><AlertTriangle size={15} /> Problem</MBtn><MBtn kind="success" className="h-11" onClick={() => setAt("pod")}>Arrived</MBtn></div>
            </div>
          </div>
        )}
        {at === "room" && (
          <div className="flex h-full flex-col">
            <MHeader title="Transport Room" sub="EX-24081 · in Español" />
            <div className="flex flex-1 flex-col gap-2.5 p-4">
              <AI>Tráfico denso cerca de Perpiñán. Nueva hora de llegada 16:05.</AI>
              <div className="max-w-[80%] rounded-2xl bg-white px-3 py-2 text-xs text-body shadow-sm"><b>Laura (cliente):</b> Por favor, llama al almacén de Lyon 30 minutos antes.<Text className="mt-1 text-[10px] italic text-muted">Traducido del inglés</Text></div>
              <div className="ml-auto max-w-[80%] rounded-2xl bg-brand px-3 py-2 text-xs text-white">Recogida hecha, 12 palés, 4 °C.</div>
              {said.map((m, i) => <div key={i} className="ml-auto max-w-[80%] rounded-2xl bg-brand px-3 py-2 text-xs text-white">{m}</div>)}
            </div>
            <div className="flex gap-2 border-t border-border bg-white p-3"><Button aria-label="Voice message" onClick={() => setSaid([...said, "🎤 Mensaje de voz (0:06)"])} className="flex h-10 w-10 items-center justify-center rounded-full bg-brand text-white"><Mic size={16} /></Button><input value={line} onChange={(e) => setLine(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && line.trim()) { setSaid([...said, line]); setLine("") } }} placeholder="Mensaje…" className="h-10 flex-1 rounded-lg bg-surface px-3 text-xs outline-none" /></div>
          </div>
        )}
        {at === "problem" && (
          <div className="flex flex-col">
            <MHeader title="Report a problem" back={() => setAt("drive")} />
            <div className="grid grid-cols-2 gap-2 p-4">
              {[["Breakdown", Truck], ["Delay", Clock], ["Accident", AlertTriangle], ["Goods damaged", Package], ["Can't find address", MapPin], ["Other", MessageCircle]].map(([l, I]) => {
                const Ic = I as typeof Truck
                return <Button key={l as string} onClick={() => setIssue(l as string)} className={cn("flex h-24 flex-col items-center justify-center gap-2 rounded-2xl border bg-white text-sm font-semibold", issue === l ? "border-danger text-danger" : "border-border text-heading")}><Ic size={22} />{l as string}</Button>
              })}
            </div>
            <div className="flex flex-col gap-3 px-4">
              <AI>Your team and EXTRIA are alerted now. Stay safe — we may send a backup van.</AI>
              <MBtn kind="danger" onClick={() => { notify(`Reported: ${issue}. Your team and EXTRIA are alerted.`); setAt("drive") }}>Send — or hold to speak</MBtn>
            </div>
          </div>
        )}
        {at === "pod" && (
          <div className="flex flex-col">
            <MHeader title="Proof of delivery" sub="Rue de Gerland 120, Lyon" />
            <div className="flex flex-col gap-3 p-4">
              <Button onClick={() => setPodPhoto(true)} className={cn("flex h-32 items-center justify-center gap-2 rounded-2xl border-2 text-sm font-semibold", podPhoto ? "border-success bg-shade-ecfdf5 text-success" : "border-dashed border-border bg-white text-muted")}>{podPhoto ? <><CheckCircle2 size={18} /> Photo added</> : <><Camera size={18} /> Take a photo of the delivered goods</>}</Button>
              <Button onClick={() => setSigned(true)} className={cn("flex h-32 items-center justify-center rounded-2xl border-2 bg-white", signed ? "border-success" : "border-dashed border-border")}>
                {signed ? <span className="font-[cursive] text-3xl text-heading">J. Puig</span> : <Text className="text-sm font-semibold text-muted">Customer signs here</Text>}
              </Button>
              <div className="rounded-xl border border-border bg-white px-3 py-3 text-sm text-heading">Received by: <b>Jordi Puig</b></div>
              {(!signed || !podPhoto) && <Text className="text-center text-xs font-semibold text-danger">Still missing: {[!podPhoto && "photo", !signed && "signature"].filter(Boolean).join(" and ")}</Text>}
              <MBtn kind={signed && podPhoto ? "success" : "outline"} onClick={() => signed && podPhoto ? setAt("done") : notify("Add the photo and the signature first")}>Finish delivery</MBtn>
            </div>
          </div>
        )}
        {at === "done" && (
          <div className="flex flex-col items-center gap-4 p-6 pt-20 text-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-success-bg text-success"><CheckCircle2 size={40} /></div>
            <Text className="text-2xl font-bold text-heading">Delivered — thank you!</Text>
            <Text className="text-sm text-muted">Location sharing has stopped. The customer can now rate your delivery.</Text>
            <MBtn onClick={() => setAt("trips")}>See my trips</MBtn>
          </div>
        )}
        {at === "trips" && (
          <div className="flex flex-col">
            <MHeader title="My trips" sub="Carlos Romero" />
            <div className="flex flex-col gap-3 p-4">
              <MCard className="flex items-center justify-between"><div><Text className="text-xs text-muted">Your rating</Text><Text className="text-3xl font-bold text-heading">★ 4.9</Text></div><div className="text-right"><Text className="text-xs text-muted">Trips</Text><Text className="text-3xl font-bold text-heading">64</Text></div></MCard>
              {[["Barcelona → Lyon", "Today · ★★★★★", "\"Very careful with the cold chain.\""], ["Barcelona → Madrid", "Fri · ★★★★★", ""], ["Madrid → Bordeaux", "Wed · ★★★★☆", "\"On time, no call before arrival.\""]].map(([r, s, c]) => (
                <MCard key={r}><Text className="text-sm font-bold text-heading">{r}</Text><Text className="mt-0.5 text-xs text-shade-d97706">{s}</Text>{c && <Text className="mt-1 text-xs italic text-muted">{c}</Text>}</MCard>
              ))}
            </div>
          </div>
        )}
      </Phone>
    </Gallery>
  )
}
