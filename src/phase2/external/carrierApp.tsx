import { useEffect, useState } from "react"
import { AlertTriangle, CheckCircle2, Clock, Mic, MicOff, Package, Phone as PhoneIcon, PhoneOff, Send, Star, Truck, Wallet } from "lucide-react"
import { notify } from "@/components/ui/Toaster"
import Text from "@/components/ui/Text"
import Button from "@/components/ui/Button"
import { MBtn, MCard, MHeader, MiniMap, Phone } from "@/phase2/external/shell"
import { AI, Gallery, Pill } from "@/phase2/external/mobile"
import { Initials } from "@/phase2/ui"
import cn from "@/utils/cn"
import { FEE, carrierStore, eur, feeOf, now, updateJob, updatePayout, useCarrier } from "@/phase2/external/carrierStore"

/*
 * Carrier phone app (owner and carrier dispatcher). Uses the same data as the carrier website,
 * so a job accepted or a payment choice made here also shows on the website.
 */
const tone = (st: string) => (["Paid", "Paid Early", "Being paid"].includes(st) ? "success" : ["Choose how to be paid", "Upload your invoice", "On Hold"].includes(st) ? "warning" : "brand") as "success" | "warning" | "brand"

export function CarrierApp() {
  const s = useCarrier()
  const [at, setAt] = useState("offers")
  const [jobId, setJobId] = useState("")
  const [asking, setAsking] = useState<string | null>(null)
  const [van, setVan] = useState("")
  const [drv, setDrv] = useState("")
  const [problem, setProblem] = useState("Van broke down")
  const [msg, setMsg] = useState("")
  const [payId, setPayId] = useState("p1")
  const [pick, setPick] = useState<"" | "Pay now" | "Wait">("")
  const [call, setCall] = useState<null | { started: number; muted: boolean }>(null)
  const [t, setT] = useState(Date.now())
  useEffect(() => { if (!call) return; const i = setInterval(() => setT(Date.now()), 1000); return () => clearInterval(i) }, [call])

  const offers = s.jobs.filter((j) => j.status === "Offer" && !j.declined)
  const running = s.jobs.filter((j) => j.status !== "Offer" && j.status !== "Delivered")
  const job = s.jobs.find((j) => j.id === jobId) || running[0]
  const offer = s.jobs.find((j) => j.id === jobId && j.status === "Offer")
  const pay = s.payouts.find((p) => p.id === payId)
  const fee = pay ? Math.round(pay.amount * FEE) / 100 : 0
  const tab = ["offers", "assign"].includes(at) ? "jobs" : ["active", "problem"].includes(at) ? "active" : ["pay", "paydetail"].includes(at) ? "pay" : at === "call" ? "call" : at
  const secs = call ? Math.floor((t - call.started) / 1000) : 0

  const endCall = () => {
    const connected = secs >= 3
    carrierStore.set((x) => ({ ...x, calls: [{ id: "c" + Date.now(), dir: connected ? "Outgoing" : "Missed", who: connected ? "Elena Ruiz · EXTRIA Operations" : "EXTRIA Support", topic: "Call from the phone app", ref: job?.ref || "", length: connected ? `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, "0")}` : "0:00", when: `Today ${now()}`, summary: connected ? "You called EXTRIA from the phone app. The AI adds the summary when the transcript is ready." : "Nobody answered. EXTRIA will call you back.", lines: connected ? [["System", "This call is recorded."]] : [], actions: [] }, ...x.calls] }))
    setCall(null)
    notify("Call saved in Calls with recording and summary")
  }

  return (
    <Gallery
      title="Carrier app"
      sub="For the carrier owner and their dispatcher. Same data as the carrier website: accept offers, choose the van and driver, follow deliveries, report problems, choose how to be paid and call EXTRIA."
      at={at} setAt={setAt} backTo="/portal/carrier" backLabel="← Carrier website"
      screens={[["offers", "Job offers"], ["assign", "Accept — choose van & driver"], ["active", "Active delivery + room"], ["problem", "Report a problem"], ["pay", "Payments (owner)"], ["paydetail", "Pay me now or Wait"], ["call", "Call EXTRIA"], ["card", "Report card"]]}
    >
      <Phone tab={tab} onTab={(x) => setAt(x === "jobs" ? "offers" : x)} tabs={[{ id: "jobs", label: "Offers", icon: Package }, { id: "active", label: "Active", icon: Truck }, { id: "pay", label: "Payments", icon: Wallet }, { id: "call", label: "Call", icon: PhoneIcon }, { id: "card", label: "Score", icon: Star }]}>
        {at === "offers" && (
          <div className="flex flex-col">
            <MHeader title="Job offers" sub={`Iberia Express Cargo · ${offers.length} new`} />
            <div className="flex flex-col gap-3 p-4">
              {offers.length === 0 && <Text className="py-8 text-center text-sm text-muted">No new offers right now.</Text>}
              {offers.map((o) => (
                <MCard key={o.id}>
                  <div className="flex items-start justify-between"><div><Text className="text-sm font-bold text-heading">{o.from.split(",")[0]} → {o.to.split(",")[0]}</Text><Text className="mt-0.5 text-xs text-muted">{o.pickup} · {o.category}</Text></div><Text className="text-lg font-extrabold text-heading">{eur(o.price)}</Text></div>
                  <Text className="mt-2 flex items-center gap-1 text-xs font-semibold text-shade-d97706"><Clock size={12} /> {o.expires} min left to reply</Text>
                  {asking === o.id ? (
                    <div className="mt-3 flex flex-col gap-1.5">
                      <Text className="text-xs font-semibold text-body">Why are you declining?</Text>
                      {["No van free", "No driver free", "Route not covered", "Price too low"].map((why) => (
                        <Button key={why} onClick={() => { carrierStore.set((x) => ({ ...x, jobs: x.jobs.filter((y) => y.id !== o.id) })); setAsking(null); notify(`Declined: ${why}. EXTRIA has been told.`) }} className="rounded-lg border border-border bg-white px-3 py-2 text-left text-xs font-semibold text-heading hover:border-brand">{why}</Button>
                      ))}
                      <Button onClick={() => setAsking(null)} className="py-1 text-xs font-semibold text-muted">Cancel</Button>
                    </div>
                  ) : (
                    <div className="mt-3 grid grid-cols-2 gap-2"><MBtn kind="outline" className="h-10" onClick={() => setAsking(o.id)}>Decline</MBtn><MBtn className="h-10" onClick={() => { setJobId(o.id); setVan(""); setDrv(""); setAt("assign") }}>Accept</MBtn></div>
                  )}
                </MCard>
              ))}
            </div>
          </div>
        )}
        {at === "assign" && (
          !offer ? (
            <div className="flex flex-col gap-3 p-6"><Text className="text-sm text-muted">Pick an offer first.</Text><MBtn onClick={() => setAt("offers")}>See offers</MBtn></div>
          ) : (
            <div className="flex flex-col">
              <MHeader title="Accept the job" sub={`${offer.from.split(",")[0]} → ${offer.to.split(",")[0]} · ${offer.ref}`} back={() => setAt("offers")} />
              <div className="flex flex-col gap-2 p-4">
                <Text className="text-xs font-bold uppercase tracking-wide text-muted">Choose a van · needs {offer.needs}</Text>
                {s.vans.map((v) => {
                  const ok = v.papers !== "Expired" && v.papers !== "Checking" && v.status !== "Maintenance"
                  return <Button key={v.plate} disabled={!ok} onClick={() => setVan(v.plate)} className={cn("flex items-center gap-3 rounded-xl border bg-white p-3 text-left disabled:opacity-50", van === v.plate ? "border-brand" : "border-border")}><Truck size={18} className="text-brand" /><div className="flex-1"><Text className="text-sm font-bold text-heading">{v.plate}</Text><Text className="text-xs text-muted">{v.type} · {ok ? v.status : `papers ${v.papers.toLowerCase()}`}</Text></div>{van === v.plate && <CheckCircle2 size={18} className="text-brand" />}</Button>
                })}
                <Text className="mt-2 text-xs font-bold uppercase tracking-wide text-muted">Choose a driver (or add later)</Text>
                {s.drivers.map((d) => (
                  <Button key={d.name} disabled={d.account !== "Active"} onClick={() => setDrv(drv === d.name ? "" : d.name)} className={cn("flex items-center gap-3 rounded-xl border bg-white p-3 text-left disabled:opacity-50", drv === d.name ? "border-brand" : "border-border")}><Initials name={d.name} square={false} size={32} /><div className="flex-1"><Text className="text-sm font-bold text-heading">{d.name}</Text><Text className="text-xs text-muted">{d.language} · {d.account === "Active" ? d.status : "ID check not finished"}</Text></div>{drv === d.name && <CheckCircle2 size={18} className="text-brand" />}</Button>
                ))}
                <MBtn className="mt-2" onClick={() => {
                  if (!van) { notify("Choose a van first"); return }
                  updateJob(offer.id, { status: "Assigned", van, driver: drv, progress: 0.03, eta: offer.deliverBy, expires: undefined, cmr: [["Sender (customer)", "Waiting"], ["Carrier (you)", "Waiting"], ["Receiver", "At delivery"]], room: [{ who: "AI Helper", text: `Job confirmed with van ${van}${drv ? ` and ${drv}` : ""}.`, time: now() }] }, `You accepted the job in the app with van ${van}${drv ? ` and ${drv}` : ""}`)
                  carrierStore.set((x) => ({ ...x, payouts: [...x.payouts, { id: "p" + Date.now(), jobId: offer.id, ref: offer.ref, customer: offer.customer, amount: offer.price, terms: "30 days", due: "After delivery", customerPaid: false, choice: "Not chosen", fee: FEE, status: "Delivery running", invoice: false, proof: false, history: [] }] }))
                  notify(drv ? `Job accepted. ${drv} has it in the driver app.` : "Job accepted. Add the driver before pickup.")
                  setAt("active")
                }}>Accept job</MBtn>
              </div>
            </div>
          )
        )}
        {at === "active" && (
          !job ? <div className="p-6"><Text className="text-sm text-muted">No deliveries running.</Text></div> : (
            <div className="flex flex-col">
              <MiniMap progress={job.progress} problem={!!job.problem} h={200} />
              <div className="-mt-5 flex flex-col gap-3 rounded-t-3xl bg-canvas p-4">
                {running.length > 1 && (
                  <div className="flex gap-1.5">{running.map((r) => <Button key={r.id} onClick={() => setJobId(r.id)} className={cn("rounded-full px-3 py-1 text-[11px] font-bold", r.id === job.id ? "bg-brand text-white" : "bg-white text-body")}>{r.ref}</Button>)}</div>
                )}
                <MCard>
                  <div className="flex items-center justify-between"><Text className="text-sm font-bold text-heading">{job.from.split(",")[0]} → {job.to.split(",")[0]}</Text>{job.problem ? <Pill tone="danger">Problem</Pill> : job.risk ? <Pill tone="warning">+25 min</Pill> : <Pill>{job.status}</Pill>}</div>
                  <Text className="mt-0.5 text-xs text-muted">{job.ref} · {job.driver || "No driver yet"} · {job.van}</Text>
                </MCard>
                <MCard>
                  <Text className="mb-2 text-sm font-bold text-heading">Transport Room</Text>
                  <div className="flex max-h-40 flex-col gap-1.5 overflow-auto">
                    {job.room.map((m, i) => m.who === "AI Helper" ? <AI key={i}>{m.text}</AI> : <Text key={i} className="text-xs text-body"><b>{m.who.split(" (")[0]}:</b> {m.text}</Text>)}
                  </div>
                  <div className="mt-2 flex gap-1.5">
                    <input value={msg} onChange={(e) => setMsg(e.target.value)} placeholder="Message…" className="h-9 flex-1 rounded-lg border border-border px-2 text-xs outline-none focus:border-brand" />
                    <Button aria-label="Send" onClick={() => { if (!msg.trim()) return; updateJob(job.id, { room: [...job.room, { who: "Lucía Navarro (you)", text: msg.trim(), time: now() }] }); setMsg("") }} className="grid size-9 place-items-center rounded-lg bg-brand text-white"><Send size={14} /></Button>
                  </div>
                </MCard>
                <div className="grid grid-cols-2 gap-2">
                  <MBtn kind="outline" onClick={() => { setCall({ started: Date.now(), muted: false }); setAt("call") }}><PhoneIcon size={15} /> Call EXTRIA</MBtn>
                  <MBtn kind="danger" onClick={() => setAt("problem")}><AlertTriangle size={15} /> Problem</MBtn>
                </div>
              </div>
            </div>
          )
        )}
        {at === "problem" && job && (
          <div className="flex flex-col">
            <MHeader title="Report a problem" sub={job.ref} back={() => setAt("active")} />
            <div className="flex flex-col gap-2 p-4">
              {["Van broke down", "Delay / traffic", "Accident", "Goods damaged", "Other"].map((p) => (
                <Button key={p} onClick={() => setProblem(p)} className={cn("rounded-xl border bg-white p-3 text-left text-sm font-semibold", problem === p ? "border-danger text-danger" : "border-border text-heading")}>{p}</Button>
              ))}
              <AI>EXTRIA is alerted at once and a person arranges help, for example a backup van.</AI>
              <MBtn kind="danger" onClick={() => {
                updateJob(job.id, { problem, room: [...job.room, { who: "Lucía Navarro (you)", text: `Problem: ${problem}.`, time: now() }, { who: "AI Helper", text: "EXTRIA has been alerted. A person is arranging help and will call you.", time: now() }] }, `Problem reported in the app: ${problem}`)
                notify(`Reported: ${problem}. EXTRIA has been alerted.`); setAt("active")
              }}>Send report</MBtn>
            </div>
          </div>
        )}
        {at === "pay" && (
          <div className="flex flex-col">
            <MHeader title="Payments" sub="Owner only" />
            <div className="flex flex-col gap-3 p-4">
              <MCard className="bg-sidebar!"><Text className="text-xs text-white/60">To be paid</Text><Text className="text-3xl font-bold text-white">{eur(s.payouts.filter((p) => !["Paid", "Paid Early", "Delivery running"].includes(p.status)).reduce((a, p) => a + p.amount, 0))}</Text><Text className="text-xs text-white/60">Tap a delivery to choose or see details</Text></MCard>
              {s.payouts.map((p) => (
                <MCard key={p.id} onClick={() => { setPayId(p.id); setPick(""); setAt("paydetail") }} className="flex items-center justify-between">
                  <div><Text className="text-sm font-bold text-heading">{p.ref}</Text><Text className="text-xs text-muted">{eur(p.amount)} · {p.customer}</Text></div>
                  <Pill tone={tone(p.status)}>{p.status === "Choose how to be paid" ? "Choose" : p.status}</Pill>
                </MCard>
              ))}
            </div>
          </div>
        )}
        {at === "paydetail" && pay && (
          <div className="flex flex-col">
            <MHeader title={pay.ref} sub={`${pay.customer} · ${eur(pay.amount)}`} back={() => setAt("pay")} />
            <div className="flex flex-col gap-3 p-4">
              <MCard className="flex items-center justify-between"><Text className="text-xs text-muted">Status</Text><Pill tone={tone(pay.status)}>{pay.status}</Pill></MCard>
              {pay.status === "Choose how to be paid" && (
                <>
                  <Text className="text-xs text-muted">The customer pays in {pay.terms} ({pay.due}).</Text>
                  {([["Pay now", "Pay me now", eur(pay.amount - fee), `Within 1 working day · fee ${FEE}% (${eur(fee)})`], ["Wait", "Wait", eur(pay.amount), `Full amount on ${pay.due} · no fee`]] as const).map(([k, l, big, small]) => (
                    <Button key={k} onClick={() => setPick(k)} className={cn("rounded-2xl border-2 bg-white p-4 text-left", pick === k ? "border-brand" : "border-border")}>
                      <Text className="text-[11px] font-bold uppercase tracking-wide text-muted">{l}</Text>
                      <Text className="mt-1 text-xl font-extrabold text-heading">{big}</Text>
                      <Text className="text-xs text-body">{small}</Text>
                    </Button>
                  ))}
                  <MBtn onClick={() => {
                    if (!pick) { notify("Choose one first"); return }
                    if (pick === "Pay now") updatePayout(pay.id, { choice: "Pay now", fee: FEE, status: "Waiting for EXTRIA" }, `You chose Pay me now in the app · fee ${FEE}%`)
                    else updatePayout(pay.id, { choice: "Wait", fee: 0, status: "Scheduled" }, "You chose Wait in the app")
                    notify(pick === "Pay now" ? "EXTRIA pays you within 1 working day" : `You get the full amount on ${pay.due}`)
                  }}>Confirm</MBtn>
                </>
              )}
              {pay.status === "Upload your invoice" && (
                <MBtn onClick={() => { updatePayout(pay.id, pay.customerPaid ? { invoice: true, status: "Being paid" } : { invoice: true, status: "Choose how to be paid" }, "Invoice uploaded in the app"); notify(pay.customerPaid ? "Invoice uploaded. Full amount, no fee." : "Invoice uploaded. Now choose how to be paid.") }}>Upload invoice (photo)</MBtn>
              )}
              {pay.status === "Waiting for EXTRIA" && <AI>EXTRIA pays you {eur(pay.amount - feeOf(pay))} within 1 working day. Nothing to do.</AI>}
              {pay.status === "Scheduled" && <AI>You get the full {eur(pay.amount)} on {pay.due}.</AI>}
              {["Paid", "Paid Early", "Being paid"].includes(pay.status) && <AI>{pay.status === "Paid Early" ? `Paid early: ${eur(pay.amount - feeOf(pay))} (fee ${pay.fee}%).` : `Full ${eur(pay.amount)}, no fee.`}</AI>}
              {pay.status === "On Hold" && <><AI>On hold: {pay.reason}</AI><MBtn onClick={() => { updatePayout(pay.id, { status: "Checking", proof: true }, "Signed delivery note uploaded in the app"); notify("Sent to EXTRIA Finance") }}>Upload signed delivery note</MBtn></>}
              {pay.status === "Delivery running" && <Text className="text-xs text-muted">You choose how to be paid after delivery.</Text>}
            </div>
          </div>
        )}
        {at === "call" && (
          <div className="flex h-full flex-col items-center justify-between bg-sidebar px-6 py-10 text-white">
            <div className="flex flex-col items-center gap-3">
              <div className="grid size-20 place-items-center rounded-full bg-brand"><PhoneIcon size={30} /></div>
              <Text className="text-xl font-bold text-white">EXTRIA team</Text>
              <Text className="text-sm text-white/60">{call ? (secs >= 3 ? `On call · ${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, "0")}` : "Calling…") : "Free call to EXTRIA, any time"}</Text>
              <Text className="text-xs text-danger">● This call is recorded</Text>
            </div>
            {call ? (
              <div className="flex gap-6">
                <Button aria-label="Mute" onClick={() => setCall({ ...call, muted: !call.muted })} className={cn("grid size-14 place-items-center rounded-full", call.muted ? "bg-white text-sidebar" : "bg-white/10")}>{call.muted ? <MicOff size={22} /> : <Mic size={22} />}</Button>
                <Button aria-label="End call" onClick={endCall} className="grid size-14 place-items-center rounded-full bg-danger"><PhoneOff size={22} /></Button>
              </div>
            ) : (
              <MBtn onClick={() => setCall({ started: Date.now(), muted: false })}><PhoneIcon size={15} /> Call EXTRIA</MBtn>
            )}
          </div>
        )}
        {at === "card" && (
          <div className="flex flex-col items-center gap-4 p-6">
            <Text className="self-start text-lg font-bold text-heading">Your report card</Text>
            <div className="flex h-36 w-36 items-center justify-center rounded-full" style={{ background: "conic-gradient(var(--color-brand) 338deg, var(--color-neutral-bg) 0)" }}>
              <div className="flex h-28 w-28 flex-col items-center justify-center rounded-full bg-canvas"><Text className="text-4xl font-extrabold text-heading">94</Text><Text className="text-[10px] text-muted">out of 100</Text></div>
            </div>
            {[["On time", "96%"], ["Accepts offers", "91%"], ["Customer ratings", "★ 4.8"], ["Problems", "2 / 100"]].map(([k, v]) => (
              <div key={k} className="flex w-full justify-between rounded-xl bg-white px-4 py-3 text-sm"><span className="text-body">{k}</span><b className="text-heading">{v}</b></div>
            ))}
            {s.jobs.filter((j) => j.rating).slice(0, 2).map((j) => (
              <div key={j.id} className="w-full rounded-xl bg-white px-4 py-3 text-xs text-body"><b>★ {j.rating!.stars} · {j.ref}</b> · {j.driver}<br />“{j.rating!.text}”</div>
            ))}
          </div>
        )}
      </Phone>
    </Gallery>
  )
}
