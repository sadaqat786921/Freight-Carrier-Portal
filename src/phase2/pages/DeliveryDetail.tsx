import { payoutStore } from "@/phase2/store"
import { useState } from "react"
import { useNavigate, useParams } from "react-router"
import { Ban, Camera, CheckCircle2, LifeBuoy, PenLine, Clock, FileText, Languages, MapPin, MessageSquare, Mic, Paperclip, Phone, Send, Sparkles, Thermometer, Truck, UserPlus, XCircle } from "lucide-react"
import { LiveMap } from "@/phase2/map"
import { CallButton } from "@/phase2/CallBar"
import Text from "@/components/ui/Text"
import Button from "@/components/ui/Button"
import {
  AIBox, Bar, Btn, DetailShell, Field, Initials, KV, Modal, Panel, Status, SubTitle, Timeline, TwoLine, inputCls, useToast,
} from "@/phase2/ui"
import { carrierSuggestions, carriers, deliveries, docRules, roomMessages, slug, trackState, tripStops, customers } from "@/phase2/data"
import cn from "@/utils/cn"

const roleColor: Record<string, [string, string, string]> = {
  ai: ["#E0E7FF", "#315BEA", "AI Helper"],
  driver: ["#FEF3C7", "#B45309", "Driver"],
  customer: ["#DCFCE7", "#15803D", "Customer"],
  carrier: ["#F3E8FF", "#7C3AED", "Carrier"],
  team: ["#0B1020", "#FFFFFF", "EXTRIA team"],
}

export default function DeliveryDetail() {
  const { id } = useParams()
  return <DeliveryDetailPage key={id} />
}

function DeliveryDetailPage() {
  const { id } = useParams()
  const go = useNavigate()
  const [d, setD] = useState(deliveries.find((x) => x.id === id) || deliveries[0])
  const live = d.status === "On the Road" || d.status === "Problem" || d.status === "Delivered"
  const [tab, setTab] = useState(d.status === "On the Road" || d.status === "Problem" ? "tracking" : d.status === "Waiting for Carrier" ? "carrier" : "overview")
  const [pick, setPick] = useState<number | null>(null)
  const [reason, setReason] = useState("")
  const [offer, setOffer] = useState<{ carrier: string; idx: number } | null>(null)
  const [docView, setDocView] = useState<string | null>(null)
  const [log, setLog] = useState<{ when: string; who: string; text: string; color?: string }[]>([])
  const addLog = (text: string) => setLog((l) => [{ when: "Just now", who: "Albert Flores", text, color: "var(--color-purple)" }, ...l])
  const [msgs, setMsgs] = useState(roomMessages)
  const [text, setText] = useState("")
  const [addDriver, setAddDriver] = useState(false)
  const [step, setStep] = useState(1)
  const [rec, setRec] = useState(1)
  const [recVan, setRecVan] = useState(0)
  const [cmrV, setCmrV] = useState(2)
  const [toast, show] = useToast()
  const failed = d.docs.filter((x) => x.status === "Failed")
  const needed = docRules[d.category] || d.docs.map((x) => x.name)
  const carrierObj = carriers.find((c) => c.company === d.carrier)

  const tabs: [string, string][] = [
    ...(live ? ([["tracking", "Live Tracking"]] as [string, string][]) : []),
    ...(d.status === "Problem" ? ([["recovery", "Recovery Case"]] as [string, string][]) : []),
    ["overview", "Overview"],
    ["documents", "Goods & Documents"],
    ["carrier", "Carrier"],
    ["room", "Transport Room"],
    ["proof", "Proof of Delivery"],
    ["history", "History"],
  ]

  const send = () => {
    if (!text.trim()) return
    setMsgs([...msgs, { who: "Albert Flores", role: "team", time: "now", text }])
    setText("")
  }

  return (
    <DetailShell
      backLabel="Deliveries"
      onBack={() => go("/deliveries")}
      crumb={d.ref}
      status={<Status value={d.status} />}
      tabs={tabs}
      tab={tab}
      setTab={setTab}
      actions={
        <>
          <CallButton label="Call Customer" who={customers.find((x) => x.id === d.customerId)?.contact || d.customer} org={d.customer} role="Customer" phone={customers.find((x) => x.id === d.customerId)?.phone || "Hidden"} delivery={d.ref} />
          {d.driver && <CallButton label="Call Driver" who={d.driver} org={d.carrier || ""} role="Driver" phone="+34 6•• ••• 118" delivery={d.ref} />}
          {failed.length > 0 && <Btn kind="soft" onClick={() => show("Request sent to the customer in the Transport Room")}>Ask Customer for Document</Btn>}
          {d.status === "Waiting for Carrier" && tab !== "carrier" && <Btn onClick={() => setTab("carrier")}>Choose Carrier</Btn>}
          {d.carrier && !d.driver && <Btn icon={<UserPlus size={14} />} onClick={() => { setStep(1); setAddDriver(true) }}>Add Driver</Btn>}
          {(d.status === "On the Road" || d.status === "Problem") && tab !== "room" && <Btn kind="outline" icon={<MessageSquare size={14} />} onClick={() => setTab("room")}>Open Transport Room</Btn>}
          {d.status === "Problem" && tab !== "recovery" && <Btn kind="danger" onClick={() => setTab("recovery")}>Open Recovery Case</Btn>}
        </>
      }
      header={
        <div className="flex flex-col gap-5">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-brand-light text-brand"><MapPin size={24} /></div>
            <div className="flex-1">
              <Text as="h2" className="text-xl font-bold">{d.from} → {d.to}</Text>
              <Text className="mt-1 text-sm text-muted">{d.customer} · {d.goods}</Text>
            </div>
            {[["Pickup", d.pickup], ["Arrival", d.eta], ["Price", d.price]].map(([k, v]) => (
              <div key={k} className="rounded-xl bg-shade-eff6ff px-5 py-3 text-center">
                <Text className="text-base font-extrabold text-brand">{v}</Text>
                <Text className="text-xs font-semibold text-muted">{k}</Text>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-5 gap-2">
            {["Requested", "Documents OK", "Carrier assigned", "On the road", "Delivered"].map((s, i) => {
              const reached = [d.progress >= 0, failed.length === 0, !!d.carrier, d.progress > 5, d.progress === 100][i]
              return (
                <div key={s}>
                  <div className={cn("h-1.5 rounded-full", reached ? (d.status === "Problem" && i === 3 ? "bg-danger" : "bg-brand") : "bg-neutral-bg")} />
                  <Text className={cn("mt-1.5 text-xs font-semibold", reached ? "text-heading" : "text-shade-9ca3af")}>{s}</Text>
                </div>
              )
            })}
          </div>
        </div>
      }
    >
      {tab === "tracking" && (
        <div className="grid grid-cols-3 gap-5">
          <div className="col-span-2 overflow-hidden rounded-2xl border border-border">
            <LiveMap
              height={540}
              state={trackState(d)}
              progress={d.progress / 100}
              from={d.from.split(",")[0]}
              to={d.to.split(",")[0]}
              eta={d.status === "Problem" ? "Stopped 42 min" : d.status === "Delivered" ? "Delivered" : d.id === "d1" ? "16:05" : d.eta.replace(/^(Today|Tomorrow) /, "")}
            >
              <div className="absolute bottom-4 left-4 right-4 flex items-center gap-4 rounded-2xl bg-white p-4 shadow-lg">
                <div className={cn("flex h-12 w-12 items-center justify-center rounded-xl", d.status === "Problem" ? "bg-danger-bg text-danger" : "bg-brand-light text-brand")}><Truck size={22} /></div>
                <div className="flex-1">
                  <Text className="text-xs font-semibold uppercase tracking-wide text-muted">{d.status === "Delivered" ? "Delivered" : d.status === "Problem" ? "Van stopped" : "Arriving"}</Text>
                  <Text className="text-2xl font-extrabold text-heading">{d.status === "Problem" ? "42 min without moving" : d.status === "Delivered" ? "Fri 14:02" : d.id === "d1" ? "Today 16:05" : d.eta}</Text>
                </div>
                <div className="text-right">
                  <Text className="text-sm font-bold text-heading">{d.id === "d1" ? "238 km to go" : `${100 - d.progress}% of the trip left`}</Text>
                  <Text className="text-xs text-muted">Live GPS · updated 1 min ago</Text>
                </div>
                <Status value={d.status === "Problem" ? "Problem" : d.status === "Delivered" ? "Delivered" : d.risk ? "At Risk" : "On Time"} />
              </div>
            </LiveMap>
          </div>
          <div className="flex flex-col gap-5">
            <Panel title="Driver" className="border border-border shadow-none!">
              <div className="flex items-center gap-3">
                <Initials name={d.driver || "?"} square={false} size={48} />
                <div className="flex-1">
                  <Button className="text-left font-bold text-heading hover:text-brand" onClick={() => d.driver && go(`/drivers/${slug(d.driver)}`)}>{d.driver || "No driver yet"}</Button>
                  <Text className="text-xs text-muted">{d.carrier} · {d.van}</Text>
                </div>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-2">
                <Btn kind="outline" icon={<Phone size={14} />} onClick={() => { addLog(`Called ${d.driver}`); show(`Calling ${d.driver}…`) }}>Call</Btn>
                <Btn kind="outline" icon={<MessageSquare size={14} />} onClick={() => setTab("room")}>Message</Btn>
              </div>
              {d.category.startsWith("Pharma") || d.category.includes("chilled") ? (
                <div className="mt-4 flex items-center gap-3 rounded-xl bg-success-bg px-3 py-2.5 text-sm text-shade-15803d">
                  <Thermometer size={16} /> <span className="flex-1 font-semibold">Load temperature {d.status === "Problem" ? "7 °C" : "4 °C"}</span><span className="text-xs">{d.status === "Problem" ? "rising" : "in range"}</span>
                </div>
              ) : null}
            </Panel>
            <Panel title="Trip" className="border border-border shadow-none!">
              <div className="flex flex-col">
                {tripStops(d).map((st, i, arr) => (
                  <div key={i} className="flex gap-3">
                    <div className="flex flex-col items-center">
                      <span className={cn("mt-1 h-3 w-3 rounded-full border-2", st.warn ? "border-shade-d97706 bg-shade-fef3c7" : st.done ? "border-brand bg-brand" : "border-shade-d1d5db bg-white")} />
                      {i < arr.length - 1 && <span className={cn("w-0.5 flex-1", st.done ? "bg-brand" : "bg-border")} />}
                    </div>
                    <div className="flex flex-1 justify-between gap-3 pb-4">
                      <Text className={cn("text-sm", st.done ? "font-semibold text-heading" : "text-muted")}>{st.label}</Text>
                      <Text className="shrink-0 text-xs text-muted">{st.time}</Text>
                    </div>
                  </div>
                ))}
              </div>
            </Panel>
            {d.risk && (
              <AIBox title={d.status === "Problem" ? "Problem detected" : "Delay warning"}>
                {d.status === "Problem" ? "The van has not moved for 42 minutes and the driver is not answering. Suggested: call the driver, then send a backup van." : "Slow traffic near Perpignan. The customer was told the new time (16:05) after you approved it."}
                <Btn kind="ghost" className="mt-2 px-0" onClick={() => go("/alerts")}>Open the alert →</Btn>
              </AIBox>
            )}
          </div>
        </div>
      )}

      {tab === "recovery" && (() => {
        const vans = [
          { van: "GH-588-KL", carrier: "Iberia Express Cargo", km: 18, eta: "35 min", cost: "€240", note: "Refrigerated · driver free now" },
          { van: "7310 HJP", carrier: "Pyrenees Freight", km: 41, eta: "1 h 05", cost: "€190", note: "Refrigerated · needs approval from owner" },
        ]
        const steps = ["Problem found", "Driver contacted", "Backup van chosen", "Goods moved", "Customer told", "Case closed"]
        const next: [string, string][] = [["", ""], ["Mark Driver Contacted", "Driver contacted: engine fault, goods safe at 7 °C"], ["Send Backup Van", ""], ["Goods Moved", "Goods moved to the backup van. Temperature 6 °C"], ["Tell Customer", "Customer told the new arrival time (19:40)"], ["Close Case", "Recovery case closed"]]
        return (
          <div className="grid grid-cols-3 gap-5">
            <div className="col-span-2 flex flex-col gap-5">
              <Panel title="Recovery steps" right={<Text className="text-xs font-semibold text-danger">Open 42 min · Owner: Raúl Campos</Text>} className="border border-border shadow-none!">
                <div className="grid grid-cols-6 gap-2">
                  {steps.map((s, i) => (
                    <div key={s}>
                      <div className={cn("h-1.5 rounded-full", i < rec ? "bg-success" : i === rec ? "bg-brand" : "bg-neutral-bg")} />
                      <Text className={cn("mt-1.5 text-xs font-semibold", i <= rec ? "text-heading" : "text-shade-9ca3af")}>{s}</Text>
                    </div>
                  ))}
                </div>
                {rec < 6 && rec !== 2 && (
                  <div className="mt-5 flex justify-end">
                    <Btn icon={<CheckCircle2 size={14} />} onClick={() => { addLog(next[rec][1]); show(next[rec][1]); setRec(rec + 1) }}>{next[rec][0]}</Btn>
                  </div>
                )}
                {rec === 6 && <div className="mt-5 rounded-xl bg-success-bg px-4 py-3 text-sm font-semibold text-shade-15803d">Case closed. Everything is saved in History and the carrier’s report card.</div>}
              </Panel>
              <Panel title="Backup vans near the van" className="border border-border shadow-none!">
                <div className="flex flex-col gap-2">
                  {vans.map((v, i) => (
                    <Button key={v.van} disabled={rec !== 2} onClick={() => setRecVan(i)} className={cn("flex items-center gap-4 rounded-xl border p-4 text-left", recVan === i ? "border-brand bg-shade-f8faff" : "border-border")}>
                      <Truck size={20} className="text-brand" />
                      <div className="flex-1"><TwoLine top={`${v.van} · ${v.carrier}`} bottom={v.note} /></div>
                      <div className="w-24 text-right"><Text className="text-sm font-bold text-heading">{v.km} km away</Text><Text className="text-xs text-muted">Arrives in {v.eta}</Text></div>
                      <Text className="w-16 text-right font-bold text-heading">{v.cost}</Text>
                    </Button>
                  ))}
                </div>
                {rec === 2 && <div className="mt-4 flex justify-end"><Btn onClick={() => { addLog(`Sent backup van ${vans[recVan].van} (${vans[recVan].carrier}), cost ${vans[recVan].cost}`); show(`Backup van ${vans[recVan].van} is on the way`); setRec(3) }}>Send Backup Van</Btn></div>}
              </Panel>
            </div>
            <div className="flex flex-col gap-5">
              <AIBox title="AI suggestion">Engine fault likely (no movement, phone off, last message “van stopped”). Strawberries must stay under 8 °C. Send GH-588-KL: closest refrigerated van, it keeps the arrival before 20:00.</AIBox>
              <Panel title="Case timeline" className="border border-border shadow-none!">
                <Timeline items={[...log.slice(0, 5), { when: "13:40", who: "AI Helper", text: "Van stopped 42 min near Narbonne. Opened a recovery case", color: "var(--color-danger)" }]} />
              </Panel>
              <Btn kind="ghost" className="px-0" icon={<LifeBuoy size={14} />} onClick={() => go("/alerts")}>See the alert →</Btn>
            </div>
          </div>
        )
      })()}

      {tab === "overview" && (
        <div className="grid grid-cols-3 gap-5">
          <Panel title="Delivery details" className="col-span-2 border border-border shadow-none!">
            <KV items={[
              ["Customer", d.customer], ["Pickup", `${d.from} · ${d.pickup}`], ["Drop-off", `${d.to} · ${d.eta}`],
              ["Goods", d.goods], ["Weight", d.weight], ["AI goods category", <span className="rounded-full bg-brand-light px-2.5 py-0.5 text-xs font-bold text-brand">{d.category}</span>],
              ["Carrier", d.carrier ? <Button className="font-semibold text-brand hover:underline" onClick={() => go(`/carriers/${carrierObj?.id}`)}>{d.carrier}</Button> : "Not assigned"],
              ["Driver", d.driver ? <Button className="font-semibold text-brand hover:underline" onClick={() => go(`/drivers/${slug(d.driver!)}`)}>{d.driver}</Button> : "Not added"],
              ["Van", d.van ? <Button className="font-semibold text-brand hover:underline" onClick={() => go(`/vans/${slug(d.van!)}`)}>{d.van}</Button> : "—"],
              ["Customer pays", (() => { const po = payoutStore.get().find((x) => x.delivery === d.ref); return po ? (po.customerPaid ? "Paid" : `${po.terms} · due ${po.customerDue}`) : d.status === "Delivered" ? "—" : "On delivery" })()],
              ["Carrier payout", (() => { const po = payoutStore.get().find((x) => x.delivery === d.ref); return po ? <Button className="font-semibold text-brand hover:underline" onClick={() => go(`/payments/payout/${po.id}?tab=pay`)}>{po.wants === "Pay now" ? "Pay now" : po.wants} · {po.status}</Button> : "After delivery" })()],
              ["Customer rating (company)", d.rating ? <span className="text-warning">{"★".repeat(d.rating.stars)}<span className="text-border">{"★".repeat(5 - d.rating.stars)}</span></span> : "—"],
            ]} />
          </Panel>
          <div className="flex flex-col gap-5">
            {d.risk && (
              <AIBox title={d.status === "Problem" ? "Problem detected" : "Delay risk"}>
                {d.status === "Problem" ? "The van has not moved for 42 minutes near Narbonne and the driver is not answering. Strawberries are chilled goods — act within 30 minutes." : "Traffic near Perpignan. Arrival may be 25 minutes late. Temperature is fine (4 °C)."}
                <Btn kind="ghost" className="mt-2 px-0" onClick={() => go("/alerts")}>See the alert →</Btn>
              </AIBox>
            )}
            <Panel title="Documents" className="border border-border shadow-none!">
              <Text className="text-3xl font-bold text-heading">{d.docs.length - failed.length}/{needed.length}</Text>
              <Text className="mt-1 text-xs text-muted">{failed.length ? `${failed.length} document needs fixing` : "All required documents accepted by the AI"}</Text>
              <Btn kind="ghost" className="mt-2 px-0" onClick={() => setTab("documents")}>Check documents →</Btn>
            </Panel>
          </div>
        </div>
      )}

      {tab === "documents" && (
        <div className="flex flex-col gap-5">
          {failed.length > 0 && (
            <div className="flex items-center gap-3 rounded-xl border border-shade-fde68a bg-shade-fffbeb px-4 py-3 text-sm text-shade-92400e">
              <Clock size={18} />
              <span className="flex-1"><b>Waiting for a document.</b> This request stays here until the customer uploads it. The AI has told them exactly what is wrong.</span>
              <Btn kind="soft" onClick={() => { addLog("Reminded the customer about the missing document"); show("Reminder sent to the customer") }}>Remind Customer</Btn>
            </div>
          )}
          <AIBox title="AI goods check">
            The customer described: <i>"{d.goods}"</i>. The AI classed this as <b>{d.category}</b> and asked for {needed.length} documents.
            {failed.length ? " One document did not pass, so this request cannot go to a carrier yet." : " Every document is present, readable and in date."}
          </AIBox>
          <div>
            <SubTitle>Required for {d.category}</SubTitle>
            <div className="flex flex-col gap-2">
              {d.docs.map((x) => (
                <div key={x.name} className="flex items-center gap-4 rounded-xl border border-border px-4 py-3">
                  {x.status === "Failed" ? <XCircle size={20} className="text-danger" /> : <CheckCircle2 size={20} className="text-success" />}
                  <div className="flex-1"><TwoLine top={x.name} bottom={x.note || "Uploaded by the customer · checked by AI"} /></div>
                  <Btn kind="outline" icon={<FileText size={14} />} onClick={() => setDocView(x.name)}>View</Btn>
                  <Status value={x.status} />
                </div>
              ))}
            </div>
          </div>
          <Panel title="Transport paper (CMR)" right={<Text className="text-xs text-muted">Made by the AI from the booking</Text>} className="border border-border shadow-none!">
            <div className="grid grid-cols-3 gap-5">
              <div className="col-span-2 flex flex-col gap-2">
                {Array.from({ length: cmrV }, (_, i) => cmrV - i).map((v) => (
                  <div key={v} className="flex items-center gap-4 rounded-xl border border-border px-4 py-3">
                    <FileText size={18} className="text-brand" />
                    <div className="flex-1"><TwoLine top={`CMR draft · version ${v}`} bottom={v === cmrV ? (v > 2 ? "Just now · Albert Flores changed it" : "Yesterday 17:20 · weight changed to " + d.weight) : "Yesterday 16:59 · first draft by the AI"} /></div>
                    {v === cmrV ? <Status value="Current" /> : <Status value="Replaced" />}
                    <Btn kind="outline" onClick={() => setDocView(`CMR version ${v}`)}>View</Btn>
                  </div>
                ))}
                <div className="flex gap-2">
                  <Btn kind="outline" icon={<PenLine size={14} />} onClick={() => { setCmrV(cmrV + 1); addLog(`Made CMR version ${cmrV + 1}`); show(`CMR version ${cmrV + 1} saved. Old versions are kept.`) }}>Make New Version</Btn>
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <SubTitle>Signatures</SubTitle>
                {[["Sender (customer)", "Signed"], ["Carrier", d.carrier ? "Signed" : "Waiting"], ["Receiver", d.status === "Delivered" ? "Signed" : "At delivery"]].map(([k, v]) => (
                  <div key={k} className="flex items-center justify-between rounded-lg bg-surface px-3 py-2 text-sm"><span className="text-body">{k}</span><Status value={v} /></div>
                ))}
                <div className="mt-1 rounded-lg border border-dashed border-border px-3 py-2 text-xs text-muted">Electronic CMR (eCMR): ready to connect when the provider is chosen.</div>
              </div>
            </div>
          </Panel>
        </div>
      )}

      {tab === "carrier" && (
        d.carrier ? (
          <div className="grid grid-cols-3 gap-5">
            <Panel title="Assigned carrier" className="col-span-2 border border-border shadow-none!">
              <div className="flex items-center gap-4">
                <Initials name={d.carrier} size={48} />
                <div className="flex-1"><TwoLine top={d.carrier} bottom={`Score ${carrierObj?.score} · On-time ${carrierObj?.onTime}% · Customer rating ★ ${carrierObj?.rating.toFixed(1)}`} /></div>
                <Btn kind="outline" onClick={() => go(`/carriers/${carrierObj?.id}`)}>Open Carrier</Btn>
              </div>
              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-surface p-4"><Text className="text-xs font-bold uppercase text-muted">Van</Text><Text className="mt-1 font-semibold text-heading">{d.van || "Not chosen yet"}</Text></div>
                <div className="rounded-xl bg-surface p-4"><Text className="text-xs font-bold uppercase text-muted">Driver</Text><Text className="mt-1 font-semibold text-heading">{d.driver || "Not added yet"}</Text></div>
              </div>
            </Panel>
            <AIBox title="Why this carrier">Closest free refrigerated van, 96% on-time on Barcelona–Lyon, driver trained for pharma cold chain. Chosen by Albert Flores (AI first choice).</AIBox>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {offer && (
              <div className="flex items-center gap-4 rounded-2xl border border-shade-fde68a bg-shade-fffbeb p-5">
                <Clock size={22} className="text-shade-d97706" />
                <div className="flex-1">
                  <Text className="font-bold text-heading">Offer sent to {offer.carrier}</Text>
                  <Text className="text-sm text-muted">Waiting for their reply. The offer expires in 45 minutes. They got a push notification and an email.</Text>
                </div>
                <Btn kind="outline" onClick={() => {
                  const next = carrierSuggestions[offer.idx + 1]
                  addLog(`Offer to ${offer.carrier} expired. Counted on their report card`)
                  if (next) { setOffer({ carrier: next.carrier, idx: offer.idx + 1 }); addLog(`Offer sent to next carrier: ${next.carrier}`); show(`Offer expired. Sent to ${next.carrier}`) } else { setOffer(null); show("No more carriers. The team has been alerted.") }
                }}>Offer Expired: Try Next</Btn>
                <Btn kind="success" onClick={() => { setD({ ...d, carrier: offer.carrier, status: "Assigned" }); addLog(`${offer.carrier} accepted the job`); setOffer(null); show(`${offer.carrier} accepted. Now add the driver.`) }}>Carrier Accepted</Btn>
              </div>
            )}
            <AIBox title="AI carrier ranking">Ranked by distance to pickup, empty kilometres, van type, availability, report card and documents. <b>You make the final choice.</b> If you pick a different carrier, you will be asked for a short reason.</AIBox>
            {carrierSuggestions.map((s, i) => (
              <div key={s.carrier} className={cn("flex items-center gap-5 rounded-2xl border p-5", i === 0 ? "border-brand bg-shade-f8faff" : "border-border bg-white")}>
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-sidebar text-sm font-bold text-white">#{i + 1}</div>
                <Initials name={s.carrier} size={44} />
                <div className="flex-1">
                  <div className="flex items-center gap-2"><Text className="font-bold text-heading">{s.carrier}</Text>{i === 0 && <span className="rounded bg-brand px-1.5 py-0.5 text-[10px] font-bold text-white">AI FIRST CHOICE</span>}</div>
                  <div className="mt-2 flex flex-wrap gap-1.5">{s.reasons.map((r) => <span key={r} className="rounded-full bg-neutral-bg px-2.5 py-0.5 text-xs text-body">{r}</span>)}<span className={cn("rounded-full px-2.5 py-0.5 text-xs font-semibold", s.emptyKm < 30 ? "bg-success-bg text-shade-15803d" : "bg-warning-bg text-shade-92400e")}>{s.emptyKm} empty km</span></div>
                </div>
                <div className="w-32"><Text className="text-xs text-muted">Confidence</Text><div className="mt-1 flex items-center gap-2"><Bar value={s.confidence} /><b className="text-xs">{s.confidence}%</b></div></div>
                <div className="w-28 text-right"><Text className="font-bold text-heading">{s.price}</Text><Text className="text-xs text-muted">{s.eta}</Text></div>
                <Btn kind={i === 0 ? "primary" : "outline"} disabled={!!offer} onClick={() => { if (i === 0) { setOffer({ carrier: s.carrier, idx: i }); addLog(`Sent job offer to ${s.carrier} (AI first choice)`); show(`Job offer sent to ${s.carrier}`) } else { setReason(""); setPick(i) } }}>Send Offer</Btn>
              </div>
            ))}
            <Panel title="Not suggested" className="border border-border shadow-none!">
              {[["Pyrenees Freight", "No refrigerated van free on Friday"], ["Danube Fleet SRL", "Still in verification"], ["Rhine Road GmbH", "Licence document expired"]].map(([c, r]) => (
                <div key={c} className="flex items-center gap-3 border-b border-neutral-bg py-2 text-sm last:border-0"><Ban size={15} className="text-muted" /><b className="text-heading">{c}</b><span className="text-muted">{r}</span></div>
              ))}
            </Panel>
          </div>
        )
      )}

      {tab === "room" && (
        <div className="grid grid-cols-3 gap-5">
          <div className="col-span-2 flex h-[560px] flex-col overflow-hidden rounded-2xl border border-border">
            <div className="flex items-center justify-between border-b border-border bg-surface px-4 py-3">
              <div>
                <Text className="text-sm font-bold text-heading">Transport Room · {d.ref}</Text>
                <Text className="flex items-center gap-1 text-xs text-muted"><Languages size={12} /> Messages are translated for each person automatically</Text>
              </div>
              {!d.driver && d.carrier && <Btn icon={<UserPlus size={14} />} onClick={() => { setStep(1); setAddDriver(true) }}>Add Driver</Btn>}
            </div>
            <div className="flex flex-1 flex-col gap-4 overflow-y-auto p-4">
              {msgs.map((m, i) => {
                const [bg, fg, label] = roleColor[m.role]
                const mine = m.role === "team"
                return (
                  <div key={i} className={cn("flex gap-3", mine && "flex-row-reverse")}>
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[11px] font-bold" style={{ background: bg, color: fg }}>
                      {m.role === "ai" ? <Sparkles size={14} /> : m.who.split(" ").map((p) => p[0]).join("").slice(0, 2)}
                    </div>
                    <div className={cn("max-w-[75%]", mine && "text-right")}>
                      <Text className="text-xs text-muted"><b className="text-heading">{m.who}</b> · {label} · {m.time}</Text>
                      <div className={cn("mt-1 inline-block rounded-2xl px-4 py-2.5 text-left text-sm", mine ? "bg-brand text-white" : m.role === "ai" ? "border border-shade-c7d7fd bg-shade-f0f4ff text-body" : "bg-neutral-bg text-body")}>
                        {m.text}
                        {"translated" in m && m.translated && <div className="mt-1.5 border-t border-black/10 pt-1.5 text-xs italic text-muted">Translated: {m.translated as string}</div>}
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
            <div className="flex items-center gap-2 border-t border-border p-3">
              <Button aria-label="Attach a file" title="Attach a file" onClick={() => setMsgs([...msgs, { who: "Albert Flores", role: "team", time: "now", text: "Attached: delivery-note.pdf" }])} className="rounded-lg p-2 text-muted hover:bg-neutral-bg"><Paperclip size={17} /></Button>
              <Button aria-label="Send a voice message" title="Send a voice message" onClick={() => setMsgs([...msgs, { who: "Albert Flores", role: "team", time: "now", text: "Voice message (0:12) · AI text: Please call the receiver 15 minutes before arrival." }])} className="rounded-lg p-2 text-muted hover:bg-neutral-bg"><Mic size={17} /></Button>
              <input value={text} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send()} placeholder="Write a message to everyone in this delivery..." className="h-10 flex-1 rounded-lg bg-surface px-3 text-sm outline-none" />
              <Btn icon={<Send size={14} />} onClick={send} disabled={!text.trim()}>Send</Btn>
            </div>
          </div>
          <div className="flex flex-col gap-5">
            <div className="overflow-hidden rounded-2xl border border-border">
              <Button className="block w-full" onClick={() => setTab("tracking")} title="Open live tracking"><LiveMap compact height={190} state={trackState(d)} progress={d.progress / 100} /></Button>
              <div className="flex items-center justify-between p-4">
                <TwoLine top={d.status === "Problem" ? "Van stopped 42 min" : `Arrives ${d.id === "d1" ? "Today 16:05" : d.eta}`} bottom={`Live GPS · ${d.van || "van"} · updated 1 min ago`} />
                <Status value={d.status === "Problem" ? "Problem" : d.risk ? "At Risk" : "On Time"} />
              </div>
            </div>
            <Panel title="In this room" className="border border-border shadow-none!">
              {[
                [d.customer, "Customer", "Laura Méndez"],
                ["EXTRIA team", "Your team", "Albert Flores"],
                [d.carrier || "—", "Carrier", carrierObj?.dispatcher || carrierObj?.owner || "—"],
                [d.driver || "No driver yet", "Driver", d.van || ""],
              ].map(([n, r, s]) => (
                <div key={r} className="flex items-center gap-3 border-b border-neutral-bg py-2.5 last:border-0">
                  <Initials name={n} square={false} size={30} />
                  <div className="flex-1">{r === "Driver" && d.driver ? <Button className="text-left" onClick={() => go(`/drivers/${slug(d.driver!)}`)}><TwoLine top={<span className="hover:text-brand">{n}</span>} bottom={`${r} · ${s}`} /></Button> : <TwoLine top={n} bottom={`${r} · ${s}`} />}</div>
                  {r === "Driver" && !d.driver && d.carrier && <Btn kind="ghost" onClick={() => { setStep(1); setAddDriver(true) }}>+ Add</Btn>}
                </div>
              ))}
              <div className="flex items-center gap-3 pt-2.5">
                <div className="flex h-[30px] w-[30px] items-center justify-center rounded-full bg-brand-light text-brand"><Sparkles size={14} /></div>
                <TwoLine top="AI Helper" bottom="Posts updates and warnings" />
              </div>
            </Panel>
          </div>
        </div>
      )}

      {tab === "proof" && (
        d.status === "Delivered" ? (
          <div className="grid grid-cols-3 gap-5">
            <div className="flex h-48 items-center justify-center rounded-2xl bg-neutral-bg text-muted"><Camera size={28} /></div>
            <div className="flex h-48 items-center justify-center rounded-2xl border border-border font-[cursive] text-3xl text-heading">J. Puig</div>
            <Panel title="Delivered" className="border border-border shadow-none!">
              <KV cols={1} items={[["Received by", "Jordi Puig"], ["Time", "Fri 14:02"], ["Driver", d.driver || "—"], ["Customer rating for the company", d.rating ? `${"★".repeat(d.rating.stars)}${"☆".repeat(5 - d.rating.stars)}` : "Not rated yet"]]} />
              {d.rating && <Text className="mt-3 text-sm text-body">“{d.rating.text}” — {d.rating.by}</Text>}
            </Panel>
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-border p-10 text-center text-sm text-muted">Proof appears here when the driver finishes: photo, signature and the name of the person who received the goods.</div>
        )
      )}

      {tab === "history" && (
        <Timeline items={[
          ...log,
          ...(d.rating ? [{ when: "After delivery", who: d.customer, text: `Rated ${d.carrier} ${d.rating.stars} of 5 (rating for the company, driver: ${d.driver})` }] : []),
          { when: "12:20", who: "Albert Flores", text: "Approved the AI customer update (new arrival 16:05)", color: "var(--color-purple)" },
          { when: "08:02", who: "Carlos Romero", text: "Started the trip. Live tracking on" },
          { when: "Yesterday 17:40", who: "Iberia Express Cargo", text: "Accepted the job and added driver Carlos Romero" },
          { when: "Yesterday 17:12", who: "Albert Flores", text: "Chose Iberia Express Cargo (AI first choice)", color: "var(--color-purple)" },
          { when: "Yesterday 16:58", who: "AI Helper", text: `Classed goods as ${d.category}. All documents passed`, color: "var(--color-brand)" },
          { when: "Yesterday 16:50", who: "Laura Méndez", text: "Requested the delivery and paid" },
        ]} />
      )}

      {addDriver && (
        <Modal title="Add a driver to this delivery" sub={`${d.ref} · ${d.carrier}`} onClose={() => setAddDriver(false)}
          footer={step === 1
            ? <><Btn kind="outline" onClick={() => setAddDriver(false)}>Cancel</Btn><Btn onClick={() => setStep(2)}>Send Invite</Btn></>
            : <Btn onClick={() => { setAddDriver(false); setD({ ...d, driver: "Miguel Torres" }); addLog("Added driver Miguel Torres to the Transport Room"); show("Driver joined the Transport Room") }}>Done</Btn>}>
          {step === 1 ? (
            <div className="flex flex-col gap-3">
              <Field label="Pick from the carrier's drivers">
                <select className={inputCls}><option>New driver…</option>{carrierObj?.drivers.map((x) => <option key={x.name}>{x.name} · {x.language}</option>)}</select>
              </Field>
              <div className="grid grid-cols-2 gap-3">
                <Field label="Full name"><input className={inputCls} defaultValue="Miguel Torres" /></Field>
                <Field label="Mobile number"><input className={inputCls} defaultValue="+34 611 908 221" /></Field>
              </div>
              <Field label="App language"><select className={inputCls}><option>Spanish</option><option>English</option><option>French</option><option>Romanian</option></select></Field>
              <Text className="text-xs text-muted">Your team or the carrier can add the driver. This is saved in the room's history.</Text>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-3 py-4 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-success-bg text-success"><CheckCircle2 size={28} /></div>
              <Text className="font-bold text-heading">Invite sent by SMS</Text>
              <Text className="text-sm text-muted">Miguel opens the link, logs in with a phone code and joins the room. If he hasn't joined 2 hours before pickup, the AI reminds him and then alerts your team.</Text>
            </div>
          )}
        </Modal>
      )}
      {pick !== null && (
        <Modal title="Why a different carrier?" sub={`The AI suggested ${carrierSuggestions[0].carrier}. Your reason helps the AI learn.`} onClose={() => setPick(null)}
          footer={<><Btn kind="outline" onClick={() => setPick(null)}>Cancel</Btn><Btn disabled={!reason} onClick={() => {
            const s2 = carrierSuggestions[pick]
            setOffer({ carrier: s2.carrier, idx: pick })
            addLog(`Chose ${s2.carrier} instead of the AI first choice. Reason: ${reason}`)
            setPick(null)
            show(`Job offer sent to ${s2.carrier}`)
          }}>Send Offer</Btn></>}>
          <div className="flex flex-col gap-2">
            {["Customer asked for this carrier", "Better price", "Better van for these goods", "First choice is too busy", "Other"].map((r) => (
              <Button key={r} onClick={() => setReason(r)} className={cn("rounded-xl border px-4 py-3 text-left text-sm font-semibold", reason === r ? "border-brand bg-brand-light text-brand" : "border-border text-body")}>{r}</Button>
            ))}
          </div>
        </Modal>
      )}
      {docView && (
        <Modal title={docView} sub={`${d.ref} · uploaded by ${d.customer}`} onClose={() => setDocView(null)}
          footer={<Btn onClick={() => setDocView(null)}>Close</Btn>}>
          <div className="flex h-64 flex-col items-center justify-center gap-2 rounded-xl border border-border bg-surface">
            <FileText size={36} className="text-muted" />
            <Text className="text-sm font-semibold text-heading">{docView}.pdf</Text>
            <Text className="text-xs text-muted">2 pages · checked by the AI</Text>
          </div>
          <AIBox title="AI check">{d.docs.find((x) => x.name === docView)?.note || "Readable, complete and in date. Company name matches the booking."}</AIBox>
        </Modal>
      )}
      {toast}
    </DetailShell>
  )
}
