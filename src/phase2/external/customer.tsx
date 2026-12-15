import { useState } from "react"
import { useNavigate, useParams } from "react-router"
import { Clock3, MessageSquare, Phone, BadgeCheck, Camera, CheckCircle2, Download, Languages, MapPin, Mic, Package, Paperclip, Plus, Send, Sparkles, Star, XCircle } from "lucide-react"
import Text from "@/components/ui/Text"
import Button from "@/components/ui/Button"
import Logo from "@/components/common/Logo"
import { AIBox, Bar, Btn, DataTable, Field, Initials, KV, Modal, Panel, Row, Status, Td, TwoLine, inputCls, useToast } from "@/phase2/ui"
import { CodeCheck, MiniMap, PortalLayout, PortalPage, Stepper, UploadBox } from "@/phase2/external/shell"
import { deliveries, docRules, invoices, roomMessages } from "@/phase2/data"
import cn from "@/utils/cn"
import { LiveMap } from "@/phase2/map"

const me = deliveries.filter((d) => d.customerId === "c1" || d.customerId === "c3")

export function CustomerLayout() {
  return (
    <PortalLayout
      base="/portal/customer"
      label="CUSTOMER"
      user="Laura Méndez"
      org="Iberia Pharma Labs"
      nav={[["", "Home"], ["/new", "New Delivery"], ["/deliveries", "My Deliveries"], ["/documents", "Documents & Invoices"], ["/help", "Help"], ["/account", "Account"]]}
    />
  )
}

/* ---------------- Sign-up from invitation ---------------- */
export function CustomerSignup() {
  const go = useNavigate()
  const [step, setStep] = useState(0)
  const [up, setUp] = useState<Record<string, boolean>>({})
  const [kyc, setKyc] = useState<"idle" | "checking" | "done">("idle")
  const [tries, setTries] = useState(0)
  const [waiting, setWaiting] = useState(false)
  const steps = ["Welcome", "Password", "Company", "Company papers", "ID check", "Done"]
  return (
    <div className="flex h-full flex-col overflow-auto bg-canvas">
      <div className="flex h-16 shrink-0 items-center bg-sidebar px-6"><div className="w-28"><Logo /></div></div>
      <div className="mx-auto w-full max-w-2xl p-8">
        <Stepper steps={steps} at={step} />
        <div className="mt-6 rounded-2xl bg-white p-8 preserve-2">
          {step === 0 && (
            <div className="flex flex-col gap-4">
              <Text className="text-2xl font-bold text-heading">Welcome to EXTRIA, Laura</Text>
              <Text className="text-sm leading-relaxed text-body">Albert Flores invited <b>Iberia Pharma Labs</b> to book and track deliveries across Europe. Setting up takes about 5 minutes. You can do it here or in the mobile app — it is the same account.</Text>
              <div className="rounded-xl bg-surface p-4 text-sm text-body">You will need: your company registration extract, a proof of address, and your ID card or passport.</div>
              <Btn className="mt-2 w-fit" onClick={() => setStep(1)}>Start</Btn>
            </div>
          )}
          {step === 1 && (
            <div className="flex flex-col gap-4">
              <Text className="text-xl font-bold text-heading">Create your password</Text>
              <Field label="Email"><input className={inputCls} defaultValue="l.mendez@iberiapharma.es" disabled /></Field>
              <Field label="Password"><input type="password" className={inputCls} defaultValue="secretpass" /></Field>
              <label className="flex items-center gap-2 text-sm text-body"><input type="checkbox" defaultChecked /> I accept the Terms and the Privacy Policy</label>
              <CodeCheck to="l.mendez@iberiapharma.es" onDone={() => setStep(2)} />
            </div>
          )}
          {step === 2 && (
            <div className="flex flex-col gap-4">
              <Text className="text-xl font-bold text-heading">Check your company details</Text>
              <Text className="text-sm text-muted">We filled these in from our conversation. Please correct anything that is wrong.</Text>
              <div className="grid grid-cols-2 gap-3">
                <Field label="Company name"><input className={inputCls} defaultValue="Iberia Pharma Labs S.L." /></Field>
                <Field label="Tax number (VAT)"><input className={inputCls} defaultValue="ESB65432109" /></Field>
                <Field label="Address"><input className={inputCls} defaultValue="Carrer de la Indústria 88" /></Field>
                <Field label="City / country"><input className={inputCls} defaultValue="Barcelona, Spain" /></Field>
              </div>
              <Btn className="w-fit" onClick={() => setStep(3)}>Continue</Btn>
            </div>
          )}
          {step === 3 && (
            <div className="flex flex-col gap-3">
              <Text className="text-xl font-bold text-heading">Company papers (KYB)</Text>
              <Text className="text-sm text-muted">These prove your company is real. They are checked by our ID-check partner.</Text>
              {["Company registration extract (less than 3 months old)", "Proof of address (utility bill or bank letter)"].map((n) => (
                <UploadBox key={n} label={n} done={up[n]} onDone={() => setUp({ ...up, [n]: true })} />
              ))}
              <Btn className="mt-2 w-fit" disabled={Object.keys(up).length < 2} onClick={() => setStep(4)}>Continue</Btn>
            </div>
          )}
          {step === 4 && (
            <div className="flex flex-col gap-4">
              <Text className="text-xl font-bold text-heading">Check it is really you (KYC)</Text>
              <Text className="text-sm text-muted">Take a photo of your ID, then a selfie. Your phone camera or webcam works.</Text>
              <div className="grid grid-cols-2 gap-3">
                <div className="flex h-40 flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-border text-muted"><Camera size={26} /><Text className="text-sm font-semibold">ID card or passport</Text></div>
                <div className="flex h-40 flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-border text-muted"><Camera size={26} /><Text className="text-sm font-semibold">Selfie</Text></div>
              </div>
              {kyc === "idle" && <Btn className="w-fit" onClick={() => { setKyc("checking"); window.setTimeout(() => setKyc("done"), 1400) }}>Take Photos & Check</Btn>}
              {kyc === "checking" && <AIBox title="Checking…">The ID-check tool is comparing your selfie with your ID and checking your company papers.</AIBox>}
              {kyc === "done" && tries === 0 && (
                <div className="flex flex-col gap-3 rounded-xl border border-shade-fde68a bg-warning-bg p-4">
                  <Text className="text-sm font-bold text-heading">Not yet: we could not read your selfie</Text>
                  <Text className="text-sm text-body">The photo was too dark. Please take it again in good light. Or, if you prefer, the EXTRIA team can check your papers by hand.</Text>
                  <div className="flex gap-2">
                    <Btn onClick={() => { setTries(1); setKyc("checking"); window.setTimeout(() => setKyc("done"), 1200) }}>Take Selfie Again</Btn>
                    <Btn kind="outline" onClick={() => { setWaiting(true); setStep(5) }}>Ask EXTRIA to Check</Btn>
                  </div>
                </div>
              )}
              {kyc === "done" && tries > 0 && <Btn className="w-fit" onClick={() => setStep(5)}>See Result</Btn>}
            </div>
          )}
          {step === 5 && waiting && (
            <div className="flex flex-col items-center gap-3 py-4 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-warning-bg text-shade-d97706"><Clock3 size={30} /></div>
              <Text className="text-2xl font-bold text-heading">The EXTRIA team is checking</Text>
              <Text className="max-w-md text-sm text-muted">Usually within 2 working hours. We will email you and send a message in the app. Still missing: <b>a clear selfie</b>.</Text>
              <div className="flex gap-2"><Btn kind="outline" onClick={() => { setWaiting(false); setStep(4); setKyc("idle"); setTries(1) }}>Take Selfie Again Now</Btn><Btn onClick={() => go("/portal")}>Close</Btn></div>
            </div>
          )}
          {step === 5 && !waiting && (
            <div className="flex flex-col items-center gap-3 py-4 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-success-bg text-success"><BadgeCheck size={32} /></div>
              <Text className="text-2xl font-bold text-heading">You are verified</Text>
              <Text className="max-w-md text-sm text-muted">Iberia Pharma Labs can now book deliveries. The verified badge shows on your account, in the app and for the EXTRIA team.</Text>
              <Btn className="mt-2" onClick={() => go("/portal/customer")}>Go to Home</Btn>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

/* ---------------- Home ---------------- */
export function CustomerHome() {
  const go = useNavigate()
  const live = me.filter((d) => d.status !== "Delivered")
  return (
    <PortalPage
      title="Good morning, Laura"
      sub="Iberia Pharma Labs · Verified customer"
      right={<Btn icon={<Plus size={15} />} onClick={() => go("/portal/customer/new")}>Request a Delivery</Btn>}
    >
      <div className="grid grid-cols-3 gap-4">
        {[["Deliveries on the way", live.length, "1 arriving today"], ["Delivered this month", 11, "All on time"], ["Invoices to pay", "€4,860", "Due 10 Dec"]].map(([k, v, s]) => (
          <div key={k as string} className="rounded-2xl bg-white p-5 preserve-2">
            <Text className="text-sm font-medium text-muted">{k}</Text>
            <Text className="mt-2 text-3xl font-bold text-heading">{v}</Text>
            <Text className="mt-1 text-xs font-semibold text-success">{s}</Text>
          </div>
        ))}
      </div>
      <Panel title="On the way now">
        <div className="flex flex-col gap-3">
          {live.map((d) => (
            <div key={d.id} onClick={() => go(`/portal/customer/deliveries/${d.id}`)} className="flex cursor-pointer items-center gap-4 rounded-xl border border-border p-4 hover:border-brand">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-light text-brand"><Package size={18} /></div>
              <div className="flex-1"><TwoLine top={`${d.from} → ${d.to}`} bottom={`${d.ref} · ${d.goods}`} /></div>
              <div className="w-40"><Text className="text-xs text-muted">Arrives</Text><Text className="text-sm font-bold text-heading">{d.eta}</Text></div>
              <div className="w-28"><Bar value={d.progress} color={d.status === "Problem" ? "var(--color-danger)" : "var(--color-brand)"} /></div>
              <Status value={d.status === "Problem" ? "At Risk" : d.status} />
            </div>
          ))}
        </div>
      </Panel>
    </PortalPage>
  )
}

/* ---------------- New delivery with AI document check ---------------- */
export function CustomerNewDelivery() {
  const go = useNavigate()
  const [step, setStep] = useState(0)
  const [goods, setGoods] = useState("Vaccines in insulated boxes, 12 pallets, must stay between 2 and 8 °C")
  const [ai, setAi] = useState<"idle" | "thinking" | "done">("idle")
  const [cat, setCat] = useState("Pharma (2–8 °C)")
  const [photos, setPhotos] = useState(3)
  const needed = docRules[cat]
  const [up, setUp] = useState<Record<string, "ok" | "bad">>({})
  const allOk = needed.every((n) => up[n] === "ok")
  const steps = ["Route & time", "Goods", "Documents", "Price & pay", "Confirmed"]
  return (
    <PortalPage title="Request a delivery" sub="Five short steps. The AI tells you exactly which documents your goods need.">
      <Stepper steps={steps} at={step} />
      <div className="grid grid-cols-3 gap-5">
        <div className="col-span-2 rounded-2xl bg-white p-6 preserve-2">
          {step === 0 && (
            <div className="flex flex-col gap-4">
              <Text className="text-lg font-bold text-heading">Where and when?</Text>
              <div className="grid grid-cols-2 gap-3">
                <Field label="Pickup address"><select className={inputCls}><option>Warehouse · Carrer de la Indústria 88, Barcelona</option><option>Lyon distribution centre · Rue de Gerland 120</option><option>Madrid hospital hub · Calle de Alcalá 410</option><option>New address…</option></select></Field>
                <Field label="Drop-off address"><input className={inputCls} defaultValue="Rue de Gerland 120, 69007 Lyon, France" /></Field>
                <Field label="Pickup date"><input className={inputCls} defaultValue="Tue 1 Dec 2026" /></Field>
                <Field label="Time window"><input className={inputCls} defaultValue="08:00 – 10:00" /></Field>
              </div>
              <Btn className="w-fit" onClick={() => setStep(1)}>Continue</Btn>
            </div>
          )}
          {step === 1 && (
            <div className="flex flex-col gap-4">
              <Text className="text-lg font-bold text-heading">What are you sending?</Text>
              <Field label="Describe the goods in your own words"><textarea value={goods} onChange={(e) => setGoods(e.target.value)} className="h-24 w-full rounded-lg border border-border p-3 text-sm outline-none focus:border-brand" /></Field>
              <div className="grid grid-cols-3 gap-3">
                <Field label="Pallets"><input className={inputCls} defaultValue="12" /></Field>
                <Field label="Total weight"><input className={inputCls} defaultValue="1,850 kg" /></Field>
                <Field label="Photos"><Button onClick={() => setPhotos(photos + 1)} className="flex h-10 items-center justify-center gap-2 rounded-lg border border-dashed border-border text-sm text-muted"><Camera size={15} /> {photos ? `${photos} photo${photos > 1 ? "s" : ""} added · add more` : "Add photos"}</Button></Field>
              </div>
              {ai === "idle" && <Btn className="w-fit" icon={<Sparkles size={14} />} onClick={() => { setAi("thinking"); window.setTimeout(() => setAi("done"), 1200) }}>Check My Goods</Btn>}
              {ai === "thinking" && <AIBox title="Reading your description…">Working out what kind of goods these are.</AIBox>}
              {ai === "done" && (
                <>
                  <AIBox title={`Your goods are: ${cat}`}>
                    {cat.startsWith("Pharma") ? "Because these are temperature-controlled medicines, the law requires" : "For this kind of goods you need"} {needed.length} documents: {needed.join(", ")}. We only offer the job to carriers who are allowed to carry it.
                    <div className="mt-2 flex items-center gap-2 text-xs"><span className="text-muted">Not right? Change it:</span><select aria-label="Goods category" value={cat} onChange={(e) => { setCat(e.target.value); setUp({}) }} className="h-7 rounded-md border border-border bg-white px-2 text-xs">{Object.keys(docRules).map((k) => <option key={k}>{k}</option>)}</select></div>
                  </AIBox>
                  <Btn className="w-fit" onClick={() => setStep(2)}>Continue to Documents</Btn>
                </>
              )}
            </div>
          )}
          {step === 2 && (
            <div className="flex flex-col gap-3">
              <Text className="text-lg font-bold text-heading">Upload the documents for {cat}</Text>
              <Text className="text-sm text-muted">The AI checks each one: is it the right document, readable, and in date?</Text>
              {needed.map((n, i) => (
                <div key={n} className="flex flex-col gap-1.5">
                  <UploadBox label={n} done={up[n] === "ok"} onDone={() => setUp({ ...up, [n]: i === 0 && !up[n] ? "bad" : "ok" })} />
                  {up[n] === "bad" && (
                    <div className="flex items-center gap-2 rounded-lg bg-danger-bg px-3 py-2 text-xs font-semibold text-danger"><XCircle size={14} /> This {n.toLowerCase()} expired on 20 Nov 2026. Please upload the current one.</div>
                  )}
                </div>
              ))}
              <Btn className="mt-2 w-fit" disabled={!allOk} onClick={() => setStep(3)}>Continue</Btn>
            </div>
          )}
          {step === 3 && (
            <div className="flex flex-col gap-4">
              <Text className="text-lg font-bold text-heading">Your price</Text>
              <div className="flex items-end justify-between rounded-2xl bg-shade-f0f4ff p-5">
                <div><Text className="text-sm text-muted">Barcelona → Lyon · {cat} · 12 pallets</Text><Text className="mt-1 text-4xl font-extrabold text-heading">€1,420</Text></div>
                <Text className="text-xs text-muted">Price valid until 18:00 today</Text>
              </div>
              <Field label="Pay with"><select aria-label="Pay with" className={inputCls}><option>Monthly invoice (30 days) — approved for your account</option><option>Card ending 4821</option></select></Field>
              <div className="flex gap-2"><Btn kind="outline" onClick={() => go("/portal/customer/help")}>Ask a Question</Btn><Btn onClick={() => setStep(4)}>Accept & Book</Btn></div>
            </div>
          )}
          {step === 4 && (
            <div className="flex flex-col items-center gap-3 py-6 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-success-bg text-success"><CheckCircle2 size={32} /></div>
              <Text className="text-2xl font-bold text-heading">Booking confirmed · EX-24090</Text>
              <Text className="max-w-md text-sm text-muted">The EXTRIA team is assigning the best carrier now. You will see the van and driver name here and in the app, and you can chat with everyone in the Transport Room.</Text>
              <Btn onClick={() => go("/portal/customer/deliveries/d1")}>Track This Delivery</Btn>
            </div>
          )}
        </div>
        <div className="flex flex-col gap-4">
          <Panel title="Summary">
            <KV cols={1} items={[["Route", "Barcelona → Lyon"], ["Pickup", "Tue 1 Dec · 08:00–10:00"], ["Goods", step > 1 || ai === "done" ? cat : "—"], ["Documents", step > 2 ? `${needed.length} of ${needed.length} accepted` : "—"]]} />
          </Panel>
          <AIBox title="Tip">Documents you upload once (like your GDP certificate) are kept in Documents and reused next time until they expire.</AIBox>
        </div>
      </div>
    </PortalPage>
  )
}

/* ---------------- Deliveries list ---------------- */
export function CustomerDeliveries() {
  const go = useNavigate()
  return (
    <PortalPage title="My deliveries" sub="Everything you have booked with EXTRIA.">
      <DataTable head={["Reference", "Route", "Goods", "Pickup", "Arrival", "Status"]}>
        {me.map((d) => (
          <Row key={d.id} onClick={() => go(`/portal/customer/deliveries/${d.id}`)}>
            <Td className="font-bold text-heading">{d.ref}</Td>
            <Td>{d.from} → {d.to}</Td>
            <Td><TwoLine top={d.category} bottom={d.goods} /></Td>
            <Td>{d.pickup}</Td>
            <Td>{d.eta}</Td>
            <Td><Status value={d.status === "Problem" ? "At Risk" : d.status} /></Td>
          </Row>
        ))}
      </DataTable>
    </PortalPage>
  )
}

/* ---------------- Track + room + rate the driver ---------------- */
export function CustomerTrack() {
  const { id } = useParams()
  const d = deliveries.find((x) => x.id === id) || deliveries[0]
  const done = d.status === "Delivered"
  const [stars, setStars] = useState(0)
  const [tags, setTags] = useState<string[]>([])
  const [rated, setRated] = useState(false)
  const [msgs, setMsgs] = useState(roomMessages.filter((m) => m.role !== "team" || m.text.includes("Laura")))
  const [text, setText] = useState("")
  const [toast, show] = useToast()
  return (
    <PortalPage
      title={`${d.from} → ${d.to}`}
      sub={`${d.ref} · ${d.goods}`}
      right={done ? <Btn kind="outline" icon={<Download size={14} />} onClick={() => show("Invoice and proof downloaded")}>Invoice & Proof</Btn> : undefined}
    >
      <div className="grid grid-cols-3 gap-5">
        <div className="col-span-2 flex flex-col gap-5">
          <div className="overflow-hidden rounded-2xl bg-white preserve-2">
            <LiveMap
              height={460}
              state={done ? "done" : d.status === "On the Road" ? (d.risk ? "delay" : "ok") : d.status === "Problem" ? "problem" : "waiting"}
              progress={d.progress / 100}
              from={d.from.split(",")[0]}
              to={d.to.split(",")[0]}
              eta={done ? "Delivered" : d.id === "d1" ? "16:05" : undefined}
            >
              <div className="absolute left-4 top-4 w-[300px] rounded-2xl bg-white p-5 shadow-xl">
                <Text className="text-xs font-semibold uppercase tracking-wide text-muted">{done ? "Delivered" : d.status === "On the Road" ? "Arriving" : "Planned arrival"}</Text>
                <Text className="text-3xl font-extrabold text-heading">{done ? "Fri 14:02" : d.id === "d1" ? "16:05" : d.eta.replace(/^(Today|Tomorrow) /, "")}</Text>
                <Text className="mt-1 text-sm text-muted">{done ? `Signed by Jordi Puig` : d.status === "On the Road" ? (d.id === "d1" ? "238 km to go · small traffic delay" : "On the way") : "We will tell you when the van leaves"}</Text>
                <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-neutral-bg"><div className={cn("h-full rounded-full", done ? "bg-success" : "bg-brand")} style={{ width: `${done ? 100 : d.progress}%` }} /></div>
                <div className="mt-4 flex items-center gap-3 border-t border-border pt-4">
                  <Initials name={d.driver || "Driver"} square={false} size={44} />
                  <div className="flex-1">
                    <Text className="text-sm font-bold text-heading">{d.driver || "Driver being assigned"}</Text>
                    <Text className="text-xs text-muted">★ 4.9 · {d.carrier || "—"}</Text>
                  </div>
                  {d.van && <span className="rounded-md bg-neutral-bg px-2 py-1 font-mono text-xs font-bold text-heading">{d.van}</span>}
                </div>
                {!done && d.driver && (
                  <div className="mt-3 grid grid-cols-2 gap-2">
                    <Btn kind="outline" icon={<Phone size={14} />} onClick={() => show(`Calling ${d.driver?.split(" ")[0]}… (your number stays private)`)}>Call</Btn>
                    <Btn kind="soft" icon={<MessageSquare size={14} />} onClick={() => document.getElementById("room-input")?.focus()}>Message</Btn>
                  </div>
                )}
              </div>
            </LiveMap>
          </div>

          {done && !rated && (
            <div className="rounded-2xl border-2 border-brand bg-white p-6 preserve-2">
              <Text className="text-lg font-bold text-heading">How was {d.driver?.split(" ")[0] || "your driver"}?</Text>
              <Text className="mt-1 text-sm text-muted">Your rating helps us choose the best drivers for you.</Text>
              <div className="mt-4 flex gap-2">
                {[1, 2, 3, 4, 5].map((n) => (
                  <Button key={n} onClick={() => setStars(n)}><Star size={34} className={n <= stars ? "fill-warning text-warning" : "text-shade-d1d5db"} /></Button>
                ))}
              </div>
              {stars > 0 && (
                <div className="mt-4 flex flex-col gap-3">
                  <div className="flex flex-wrap gap-2">{["On time", "Careful with goods", "Friendly", "Called ahead"].map((t) => <Button key={t} onClick={() => setTags(tags.includes(t) ? tags.filter((x) => x !== t) : [...tags, t])} className={cn("rounded-full border px-3 py-1 text-xs font-semibold", tags.includes(t) ? "border-brand bg-brand-light text-brand" : "border-border text-body")}>{t}</Button>)}</div>
                  <textarea placeholder="Add a short comment (optional)" className="h-20 w-full rounded-xl border border-border p-3 text-sm outline-none focus:border-brand" />
                  <Btn className="w-fit" onClick={() => { setRated(true); show("Thank you! Your rating was sent.") }}>Send Rating</Btn>
                </div>
              )}
            </div>
          )}
          {rated && <div className="flex items-center gap-2 rounded-2xl bg-success-bg p-4 text-sm font-semibold text-success"><CheckCircle2 size={18} /> You rated {d.driver} {"★".repeat(stars)}. Thank you!</div>}

          <div className="flex h-[420px] flex-col overflow-hidden rounded-2xl bg-white preserve-2">
            <div className="border-b border-border px-5 py-3">
              <Text className="text-sm font-bold text-heading">Transport Room</Text>
              <Text className="flex items-center gap-1 text-xs text-muted"><Languages size={12} /> Chat with EXTRIA, the carrier and the driver — translated automatically</Text>
            </div>
            <div className="flex flex-1 flex-col gap-3 overflow-y-auto p-5">
              {msgs.map((m, i) => (
                <div key={i} className={cn("flex gap-2", m.who === "Laura Méndez" && "flex-row-reverse")}>
                  <div className={cn("max-w-[75%] rounded-2xl px-4 py-2.5 text-sm", m.who === "Laura Méndez" ? "bg-brand text-white" : m.role === "ai" ? "border border-shade-c7d7fd bg-shade-f0f4ff text-body" : "bg-neutral-bg text-body")}>
                    <Text className={cn("mb-0.5 text-[11px] font-bold", m.who === "Laura Méndez" ? "text-white/70" : "text-muted")}>{m.who} · {m.time}</Text>
                    {"translated" in m && m.translated ? (m.translated as string) : m.text}
                  </div>
                </div>
              ))}
            </div>
            <div className="flex items-center gap-2 border-t border-border p-3">
              <Button aria-label="Attach a file" title="Attach a file" onClick={() => setMsgs([...msgs, { who: "Laura Méndez", role: "customer", time: "now", text: "Attached: loading-dock-photo.jpg" }])} className="p-2 text-muted"><Paperclip size={17} /></Button>
              <Button aria-label="Send a voice message" title="Send a voice message" onClick={() => setMsgs([...msgs, { who: "Laura Méndez", role: "customer", time: "now", text: "Voice message (0:08) · AI text: The gate code is 4417." }])} className="p-2 text-muted"><Mic size={17} /></Button>
              <input value={text} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && text) { setMsgs([...msgs, { who: "Laura Méndez", role: "customer", time: "now", text }]); setText("") } }} id="room-input" placeholder="Write a message…" className="h-10 flex-1 rounded-lg bg-surface px-3 text-sm outline-none" />
              <Btn disabled={!text.trim()} icon={<Send size={14} />} onClick={() => { if (text) { setMsgs([...msgs, { who: "Laura Méndez", role: "customer", time: "now", text }]); setText("") } }}>Send</Btn>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-5">
          <Panel title="Progress">
            {[["Booked & paid", true], ["Documents accepted", true], ["Carrier & driver assigned", !!d.driver], ["Picked up", d.progress > 5], ["On the way", d.progress > 5], ["Delivered", done]].map(([k, ok]) => (
              <div key={k as string} className="flex items-center gap-3 py-2">
                <div className={cn("flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-bold", ok ? "bg-success text-white" : "bg-neutral-bg text-muted")}>{ok ? "✓" : ""}</div>
                <Text className="text-sm font-semibold text-heading">{k}</Text>
              </div>
            ))}
          </Panel>
          {!done && d.risk && <AIBox title="Small delay">Traffic near Perpignan. The new arrival time is 16:05. The temperature is fine (4 °C).</AIBox>}
          <Panel title="Documents">
            {d.docs.map((x) => <div key={x.name} className="flex items-center justify-between py-1.5 text-sm"><span className="text-body">{x.name}</span><CheckCircle2 size={16} className="text-success" /></div>)}
            {done && <div className="flex items-center justify-between py-1.5 text-sm"><span className="font-semibold text-heading">Proof of delivery</span><CheckCircle2 size={16} className="text-success" /></div>}
          </Panel>
        </div>
      </div>
      {toast}
    </PortalPage>
  )
}

/* ---------------- Documents & invoices ---------------- */
export function CustomerDocuments() {
  const [toast, show] = useToast()
  return (
    <PortalPage title="Documents & invoices" sub="Papers you uploaded once are reused on new deliveries until they expire.">
      <div className="grid grid-cols-2 gap-5">
        <Panel title="Saved documents">
          {[["GDP certificate", "Expires 30 Jun 2027", "Valid"], ["Company registration extract", "KYB · checked 14 Oct", "Passed"], ["Proof of address", "KYB · checked 14 Oct", "Passed"], ["Safety data sheet — vaccines", "Used on 6 deliveries", "Valid"]].map(([n, s, st]) => (
            <div key={n} className="flex items-center justify-between border-b border-neutral-bg py-3 last:border-0"><TwoLine top={n} bottom={s} /><Status value={st} /></div>
          ))}
        </Panel>
        <Panel title="Invoices">
          {invoices.filter((i) => i.kind === "Customer").slice(0, 3).map((i) => (
            <div key={i.id} className="flex items-center justify-between border-b border-neutral-bg py-3 last:border-0">
              <TwoLine top={`${i.no} · ${i.amount}`} bottom={`Due ${i.due}`} />
              <div className="flex items-center gap-2"><Status value={i.status} /><Btn kind="outline" icon={<Download size={13} />} onClick={() => show(`${i.no}.pdf downloaded`)}>PDF</Btn></div>
            </div>
          ))}
        </Panel>
      </div>
      {toast}
    </PortalPage>
  )
}

/* ---------------- Help (AI helper with hand-over) ---------------- */
export function CustomerHelp() {
  const [msgs, setMsgs] = useState([
    { me: false, text: "Hi Laura! I'm the EXTRIA helper. I can tell you where a delivery is, send invoices or documents, or connect you to our team." },
    { me: true, text: "Can I change the drop-off address for EX-24081?" },
    { me: false, text: "Changing an address can change the price, so I've passed this to our support team. Sofia will reply here in a few minutes." },
  ])
  const [t, setT] = useState("")
  const [person, setPerson] = useState(true)
  const answer = (q: string) => {
    const l = q.toLowerCase()
    if (l.includes("where")) return "EX-24081 is near Perpignan. It arrives in Lyon at 16:05 (25 min later than planned because of traffic). The temperature is fine at 4 °C."
    if (l.includes("invoice")) return "Your last invoice is INV-2211 for €4,860, due 10 Dec. I have sent it to l.mendez@iberiapharma.es. You can also download it under Documents & Invoices."
    if (l.includes("document") || l.includes("cosmetic")) return "For cosmetics you need: the cosmetic product safety report, a safety data sheet if the product can catch fire, and the commercial invoice."
    if (l.includes("person") || l.includes("human") || l.includes("someone")) return ""
    return "I am not sure about that, so I have passed it to our support team. A person will reply here shortly."
  }
  const ask = (q: string) => {
    const a = answer(q)
    const next = [...msgs, { me: true, text: q }]
    if (a) next.push({ me: false, text: a })
    setMsgs(next)
    if (!a || a.startsWith("I am not sure")) setPerson(true)
  }
  return (
    <PortalPage title="Help" sub="The AI helper answers 24/7 in your language. If it can't, a person from EXTRIA takes over in the same chat.">
      <div className="mx-auto flex h-[520px] w-full max-w-3xl flex-col overflow-hidden rounded-2xl bg-white preserve-2">
        <div className="flex flex-1 flex-col gap-3 overflow-y-auto p-6">
          {msgs.map((m, i) => (
            <div key={i} className={cn("flex", m.me && "justify-end")}>
              <div className={cn("max-w-[75%] rounded-2xl px-4 py-2.5 text-sm", m.me ? "bg-brand text-white" : "border border-shade-c7d7fd bg-shade-f0f4ff text-body")}>{m.text}</div>
            </div>
          ))}
          {person && <div className="mx-auto rounded-full bg-neutral-bg px-3 py-1 text-xs font-semibold text-muted">Sofia from EXTRIA Support joined the chat</div>}
        </div>
        <div className="flex flex-wrap gap-2 px-6 pb-3">{["Where is my delivery?", "Send me my last invoice", "What documents do I need for cosmetics?", "Talk to a person"].map((q) => <Button key={q} onClick={() => ask(q)} className="rounded-full border border-border px-3 py-1 text-xs font-semibold text-body hover:border-brand">{q}</Button>)}</div>
        <div className="flex gap-2 border-t border-border p-3">
          <input value={t} onChange={(e) => setT(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && t.trim()) { ask(t.trim()); setT("") } }} placeholder="Ask anything…" className="h-10 flex-1 rounded-lg bg-surface px-3 text-sm outline-none" />
          <Btn disabled={!t.trim()} icon={<Send size={14} />} onClick={() => { if (t.trim()) { ask(t.trim()); setT("") } }}>Send</Btn>
        </div>
      </div>
    </PortalPage>
  )
}

/* ---------------- Account ---------------- */
export function CustomerAccount() {
  const [toast, show] = useToast()
  const [team, setTeam] = useState([["Laura Méndez", "l.mendez@iberiapharma.es", "Everything (owner)", "Active"], ["Jordi Puig", "j.puig@iberiapharma.es", "Book and track", "Active"], ["Ana Ferrer", "a.ferrer@iberiapharma.es", "Invoices only", "Invited"]])
  const [addresses, setAddresses] = useState(["Warehouse · Barcelona", "Lyon distribution centre", "Madrid hospital hub"])
  const [invite, setInvite] = useState(false)
  const [addr, setAddr] = useState("")
  const [form, setForm] = useState({ name: "", email: "", role: "Book and track" })
  return (
    <PortalPage title="Account" sub="Your company, your team's logins and saved addresses.">
      <div className="grid grid-cols-3 gap-5">
        <Panel title="Company" className="col-span-2">
          <KV items={[["Company", "Iberia Pharma Labs S.L."], ["Tax number", "ESB65432109"], ["Status", <span className="inline-flex items-center gap-1 font-bold text-success"><BadgeCheck size={14} /> Verified</span>], ["Address", "Carrer de la Indústria 88, Barcelona"], ["Account manager", "Albert Flores (EXTRIA)"], ["Payment", "Monthly invoice, 30 days"]]} />
        </Panel>
        <Panel title="Saved addresses">
          {addresses.map((a) => <div key={a} className="flex items-center gap-2 py-2 text-sm text-body"><MapPin size={14} className="text-muted" />{a}</div>)}
          <div className="mt-2 flex gap-2"><input aria-label="New address" value={addr} onChange={(e) => setAddr(e.target.value)} placeholder="Add an address…" className="h-9 flex-1 rounded-lg border border-border px-3 text-sm outline-none focus:border-brand" /><Btn kind="soft" disabled={!addr.trim()} onClick={() => { setAddresses([...addresses, addr.trim()]); setAddr(""); show("Address saved. Pick it with one tap next time.") }}>Add</Btn></div>
        </Panel>
      </div>
      <Panel title="Team logins" right={<Btn kind="outline" icon={<Plus size={14} />} onClick={() => setInvite(true)}>Invite Colleague</Btn>}>
        <DataTable head={["Name", "Email", "Can do", "Status"]}>
          {team.map(([n, e, c, s]) => (
            <Row key={e}><Td><div className="flex items-center gap-3"><Initials name={n} square={false} size={30} /><b className="text-heading">{n}</b></div></Td><Td>{e}</Td><Td>{c}</Td><Td><Status value={s} /></Td></Row>
          ))}
        </DataTable>
      </Panel>
      {invite && (
        <Modal title="Invite a colleague" sub="They get their own login for the website and the app." width={480} onClose={() => setInvite(false)}
          footer={<><Btn kind="outline" onClick={() => setInvite(false)}>Cancel</Btn><Btn disabled={!form.name.trim() || !form.email.includes("@")} onClick={() => { setTeam([...team, [form.name.trim(), form.email.trim(), form.role, "Invited"]]); setInvite(false); show(`Invitation sent to ${form.email.trim()}`); setForm({ name: "", email: "", role: "Book and track" }) }}>Send Invitation</Btn></>}>
          <div className="flex flex-col gap-3">
            <Field label="Full name"><input className={inputCls} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></Field>
            <Field label="Work email"><input className={inputCls} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></Field>
            <Field label="What can they do?"><select className={inputCls} value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}><option>Book and track</option><option>Track only</option><option>Invoices only</option><option>Everything (owner)</option></select></Field>
          </div>
        </Modal>
      )}
      {toast}
    </PortalPage>
  )
}
