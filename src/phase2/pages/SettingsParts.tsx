import { useState } from "react"
import { OctagonX, Play, ShieldCheck, CreditCard, Calculator, MapPin, Phone, Languages } from "lucide-react"
import Text from "@/components/ui/Text"
import { AIBox, Bar, Btn, DataTable, Field, Modal, Row, Status, Td, Toggle, TwoLine, inputCls, useToast } from "@/phase2/ui"
import { docRules } from "@/phase2/data"
import { financeStore } from "@/phase2/store"
import cn from "@/utils/cn"

function Head({ title, sub, right }: { title: string; sub: string; right?: React.ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div>
        <Text className="text-xl font-bold text-heading">{title}</Text>
        <Text className="mt-1 text-sm text-muted">{sub}</Text>
      </div>
      {right}
    </div>
  )
}

/* ---------------- AI Settings ---------------- */
const aiJobs = [
  { job: "Carrier matching", model: "Matching model v3", version: "v3.2", accuracy: 91, cost: "€0.04", status: "Live", level: "Suggest only" },
  { job: "Arrival time (ETA)", model: "ETA model", version: "v2.0", accuracy: 88, cost: "€0.01", status: "Live", level: "Automatic" },
  { job: "Goods category & documents", model: "Document reader", version: "v1.4", accuracy: 94, cost: "€0.06", status: "Live", level: "Suggest only" },
  { job: "Phone calls", model: "Voice agent", version: "v1.1", accuracy: 86, cost: "€0.22", status: "Live", level: "Hand over if unsure" },
  { job: "Translation", model: "Translation", version: "v2.3", accuracy: 97, cost: "€0.003", status: "Live", level: "Automatic" },
  { job: "Customer answers", model: "Support assistant", version: "v1.6 draft", accuracy: 89, cost: "€0.02", status: "Draft", level: "Hand over if unsure" },
]

const helpers = [
  ["Sales & Lead-Gen", "Finds leads, scores them, writes first emails", 31],
  ["Dispatcher", "Ranks carriers, writes offers, watches live trips", 22],
  ["Operations Manager", "Morning summary, exceptions, recovery cases", 9],
  ["Support", "Answers customers, hands over when unsure", 18],
  ["Finance", "Matches payments, prepares payouts, flags bank changes", 6],
  ["Customer", "Books deliveries by chat or email, tracks them", 7],
  ["Carrier", "Explains jobs, reminds about documents and payouts", 4],
  ["Driver", "Gives site info, translates, checks proof photos", 2],
  ["Founder", "Weekly business summary in plain words", 1],
] as const

const mayDo: [string, string, string][] = [
  ["Write messages to customers", "A person approves", "Automatic for simple updates"],
  ["Send a job offer to a carrier", "A person approves", "Never automatic"],
  ["Change a delivery time", "A person approves", "Never automatic"],
  ["Give a refund or credit note", "Never", "Never — Finance only"],
  ["Read and check documents", "Automatic", "A person checks anything unsure"],
  ["Turn on a new carrier", "Never", "Never — a person checks KYC/KYB"],
  ["Delete any record", "Never", "Never"],
]

export function AISettings() {
  const [test, setTest] = useState<string | null>(null)
  const [aiTab, setAiTab] = useState("jobs")
  const [limits, setLimits] = useState({ month: "1500", day: "80", alert: "80" })
  const [fallback, setFallback] = useState(true)
  const [paused, setPaused] = useState<string[]>([])
  const [ran, setRan] = useState(false)
  const [instr, setInstr] = useState("Answer in the customer's language. Never promise a price or a new time. If unsure, hand over to Support.")
  const [jobs, setJobs] = useState(aiJobs)
  const [toast, show] = useToast()
  return (
    <div className="flex flex-col gap-5">
      <Head title="AI Settings" sub="Which AI does each job, how much it may do on its own, and what it costs. Owned by the AI Admin." />
      <div className="grid grid-cols-3 gap-4">
        {[["AI cost this month", "€612", "Limit €1,500"], ["Cost per delivery", "€0.38", "-6% vs last month"], ["Answers corrected by people", "4.1%", "Target under 5%"]].map(([k, v, s]) => (
          <div key={k} className="rounded-2xl border border-border bg-white p-5">
            <Text className="text-sm font-medium text-muted">{k}</Text>
            <Text className="mt-2 text-3xl font-bold text-heading">{v}</Text>
            <Text className="mt-1 text-xs font-semibold text-muted">{s}</Text>
          </div>
        ))}
      </div>
      <div className="flex gap-2 border-b border-border">
        {[["jobs", "AI Jobs"], ["helpers", "Helpers by Role"], ["rules", "What the AI May Do"], ["usage", "Usage & Cost"], ["fallback", "If the AI Is Down"]].map(([k, l]) => (
          <button key={k} onClick={() => setAiTab(k)} className={cn("-mb-px border-b-2 px-3 py-2 text-sm font-semibold", aiTab === k ? "border-brand text-brand" : "border-transparent text-muted hover:text-heading")}>{l}</button>
        ))}
      </div>
      {aiTab === "helpers" && (
        <DataTable head={["Helper for", "What it does", "Uses today", "Status", ""]}>
          {helpers.map(([r, d, n]) => (
            <Row key={r}><Td><b className="text-heading">{r}</b></Td><Td><span className="text-sm text-body">{d}</span></Td><Td>{n * 7}</Td><Td><Status value={paused.includes(r) ? "Paused" : "Live"} /></Td>
              <Td><Toggle on={!paused.includes(r)} onChange={() => { const p = paused.includes(r); setPaused(p ? paused.filter((x) => x !== r) : [...paused, r]); show(p ? `${r} helper is back on.` : `${r} helper paused. People do this work by hand. Saved in the Audit Log.`) }} /></Td></Row>
          ))}
        </DataTable>
      )}
      {aiTab === "rules" && (
        <div className="flex flex-col gap-4">
          <DataTable head={["Action", "Today", "Most it can ever do"]}>
            {mayDo.map(([a, now, max]) => (
              <Row key={a}><Td><b className="text-heading">{a}</b></Td>
                <Td>{now === "Never" ? <Status value="Never" /> : <select defaultValue={now} onChange={(e) => show(`${a}: now “${e.target.value}”. Saved in the Audit Log.`)} className="h-8 rounded-lg border border-border bg-white px-2 text-xs font-semibold text-body"><option>A person approves</option><option>Automatic</option></select>}</Td>
                <Td><span className="text-sm text-muted">{max}</span></Td></Row>
            ))}
          </DataTable>
          <AIBox title="Rules that cannot be switched off">No prices, no refunds, no carrier turned on, no records deleted, no signed contract changed. These are fixed and checked in every AI answer.</AIBox>
        </div>
      )}
      {aiTab === "usage" && (
        <div className="grid grid-cols-3 gap-5">
          <div className="col-span-2 flex flex-col gap-3 rounded-2xl border border-border bg-white p-5">
            <Text className="font-bold text-heading">Cost by helper this month</Text>
            {[["Sales & Lead-Gen", 214], ["Dispatcher", 148], ["Support", 121], ["Phone calls", 83], ["Other", 46]].map(([k, v]) => (
              <div key={k as string}><div className="mb-1 flex justify-between text-sm"><span className="text-heading">{k}</span><b>€{v}</b></div><div className="h-2 rounded-full bg-neutral-bg"><div className="h-full rounded-full bg-brand" style={{ width: `${((v as number) / 214) * 100}%` }} /></div></div>
            ))}
          </div>
          <div className="flex flex-col gap-3 rounded-2xl border border-border bg-white p-5">
            <Text className="font-bold text-heading">Limits</Text>
            <Field label="Monthly limit (€)"><input className={inputCls} value={limits.month} onChange={(e) => setLimits({ ...limits, month: e.target.value.replace(/[^0-9]/g, "") })} /></Field>
            <Field label="Daily limit (€)"><input className={inputCls} value={limits.day} onChange={(e) => setLimits({ ...limits, day: e.target.value.replace(/[^0-9]/g, "") })} /></Field>
            <Field label="Warn me at (% of limit)"><input className={inputCls} value={limits.alert} onChange={(e) => setLimits({ ...limits, alert: e.target.value.replace(/[^0-9]/g, "") })} /></Field>
            <Text className="text-xs text-muted">At the limit, the AI only suggests. It stops doing anything by itself until next month or until you raise the limit.</Text>
            <Btn onClick={() => show("Limits saved. Saved in the Audit Log.")}>Save Limits</Btn>
          </div>
        </div>
      )}
      {aiTab === "fallback" && (
        <div className="flex flex-col gap-4 rounded-2xl border border-border bg-white p-5">
          <div className="flex items-center justify-between"><TwoLine top="Switch to manual mode when the AI is down" bottom="Checked every minute. People get a banner and all work goes to them." /><Toggle on={fallback} onChange={() => { setFallback(!fallback); show(fallback ? "Manual switch turned off" : "Manual switch turned on") }} /></div>
          <div className="grid grid-cols-3 gap-3">
            {[["Carrier ranking", "Dispatcher picks from the carrier list"], ["Document check", "Documents go to Operations to check by eye"], ["Customer chat and calls", "Go straight to Support"]].map(([k, v]) => (
              <div key={k} className="rounded-xl bg-surface p-4"><Text className="text-sm font-bold text-heading">{k}</Text><Text className="mt-1 text-xs text-muted">{v}</Text></div>
            ))}
          </div>
          <div className="flex items-center gap-3 rounded-xl bg-success-bg px-4 py-3 text-sm text-shade-15803d"><ShieldCheck size={16} /> AI working normally · last problem 12 days ago (8 minutes)</div>
          <div><Btn kind="outline" onClick={() => show("Test done: banner shown and work sent to people. Switched back.")}>Test Manual Mode</Btn></div>
        </div>
      )}
      {aiTab === "jobs" && <DataTable head={["AI job", "Version", "Accuracy", "Cost each", "How much it may do", "Status", ""]}>
        {jobs.map((a) => (
          <Row key={a.job}>
            <Td><TwoLine top={a.job} bottom={a.model} /></Td>
            <Td>{a.version}</Td>
            <Td><div className="flex w-24 items-center gap-2"><Bar value={a.accuracy} /><b className="text-xs">{a.accuracy}%</b></div></Td>
            <Td>{a.cost}</Td>
            <Td>
              <select defaultValue={a.level} onChange={(e) => show(`${a.job}: now “${e.target.value}”. Saved in the Audit Log.`)} className="h-8 rounded-lg border border-border bg-white px-2 text-xs font-semibold text-body">
                <option>Suggest only</option><option>Hand over if unsure</option><option>Automatic</option>
              </select>
            </Td>
            <Td><Status value={a.status} /></Td>
            <Td>{a.status === "Draft" ? <Btn kind="soft" icon={<Play size={13} />} onClick={() => { setRan(false); setTest(a.job) }}>Edit & Test</Btn> : <span className="flex gap-1.5 whitespace-nowrap"><Btn kind="soft" onClick={() => { setJobs(jobs.map((j) => (j.job === a.job ? { ...j, status: "Draft", version: `${j.version.split(" ")[0]} + draft` } : j))); show(`Draft created for ${a.job}. The live version keeps running.`) }}>New Draft</Btn><Btn kind="outline" onClick={() => show(`${a.job} rolled back to the previous version. Saved in History.`)}>Roll Back</Btn></span>}</Td>
          </Row>
        ))}
      </DataTable>}
      <AIBox title="Safety rules (always on)">The AI never sets prices, never picks a carrier against your rules, never closes a serious problem, never gives large refunds, never turns on an unchecked carrier, never changes a signed contract and never deletes records.</AIBox>
      {test && (
        <Modal title={`Draft: ${test}`} sub="Edit the instructions, then test against 200 saved real examples before going live" width={600} onClose={() => setTest(null)}
          footer={!ran
            ? <><Btn kind="outline" onClick={() => setTest(null)}>Close</Btn><Btn icon={<Play size={13} />} onClick={() => setRan(true)}>Run Test</Btn></>
            : <><Btn kind="outline" onClick={() => { setTest(null); show("Current version kept. The draft stays saved.") }}>Not Yet — Keep Current</Btn><Btn kind="success" onClick={() => { setJobs(jobs.map((j) => (j.job === test ? { ...j, status: "Live", version: "v" + (parseFloat((j.version.match(/[0-9.]+/) || ["1.0"])[0]) + 0.1).toFixed(1), accuracy: Math.min(99, j.accuracy + 3) } : j))); setTest(null); show(`${test}: new version released. The old version is kept for one-click rollback. Saved in the Audit Log.`) }}>Approve Release</Btn></>}>
          <div className="flex flex-col gap-3">
            <label className="text-xs font-semibold uppercase tracking-wide text-muted">Instructions (draft — the live version keeps running)</label>
            <textarea value={instr} onChange={(e) => { setInstr(e.target.value); setRan(false) }} className="h-24 w-full rounded-lg border border-border p-3 text-sm outline-none focus:border-brand" />
            {ran ? (
              <>
                {[["Correct answers", 89, 92], ["Handed to a person when unsure", 96, 97], ["Cost per answer (cents)", 2.4, 2.1]].map(([k, x, y]) => (
                  <div key={k as string} className="flex items-center justify-between rounded-xl border border-border px-4 py-3">
                    <Text className="text-sm font-semibold text-heading">{k}</Text>
                    <Text className="text-sm text-muted">Now {x} → Draft <b className="text-success">{y}</b></Text>
                  </div>
                ))}
                <Text className="text-xs text-muted">The draft is better and safe on every measure. 3 wrong answers found — all handed over to a person correctly.</Text>
              </>
            ) : (
              <Text className="text-xs text-muted">Press Run Test to compare the draft with the current version.</Text>
            )}
          </div>
        </Modal>
      )}
      {toast}
    </div>
  )
}

/* ---------------- Automations ---------------- */
const rules = [
  { name: "Remind driver if trip not started", when: "15 min after pickup time", action: "Push + SMS to driver, then alert carrier", approval: false, on: true, runs: 42 },
  { name: "Tell customer about a delay", when: "Arrival slips more than 20 min", action: "AI writes the message — a person approves", approval: true, on: true, runs: 17 },
  { name: "Offer to next carrier", when: "No answer to an offer in 60 min", action: "AI prepares the next offer — dispatcher approves", approval: true, on: true, runs: 9 },
  { name: "Ask for missing documents", when: "AI finds a missing or expired document", action: "Message the customer in the app", approval: false, on: true, runs: 23 },
  { name: "Insurance expiry reminder", when: "30 and 7 days before expiry", action: "Email the carrier owner", approval: false, on: true, runs: 4 },
  { name: "Invoice overdue reminder", when: "3 days after due date", action: "Email the customer finance contact", approval: false, on: false, runs: 0 },
]

export function Automations() {
  const [list, setList] = useState(rules)
  const [stopped, setStopped] = useState(false)
  const [confirm, setConfirm] = useState(false)
  const [toast, show] = useToast()
  return (
    <div className="flex flex-col gap-5">
      <Head
        title="Automations"
        sub="Routine actions that run by themselves. Choose which need a person to approve. Owned by the Operations Manager."
        right={stopped
          ? <Btn kind="success" icon={<Play size={14} />} onClick={() => { setStopped(false); show("Automations running again") }}>Restart Automations</Btn>
          : <Btn kind="danger" icon={<OctagonX size={15} />} onClick={() => setConfirm(true)}>Emergency Stop</Btn>}
      />
      {stopped && (
        <div className="flex items-center gap-3 rounded-xl border border-shade-fecaca bg-danger-bg px-4 py-3 text-sm font-semibold text-danger">
          <OctagonX size={18} /> Emergency stop is on. Every automatic action is paused. People handle everything until you restart.
        </div>
      )}
      <div className={cn("flex flex-col gap-3", stopped && "pointer-events-none opacity-50")}>
        {list.map((r, i) => (
          <div key={r.name} className="flex items-center gap-5 rounded-2xl border border-border bg-white p-5">
            <Toggle on={r.on} onChange={(v) => setList(list.map((x, j) => (j === i ? { ...x, on: v } : x)))} />
            <div className="flex-1">
              <Text className="text-sm font-bold text-heading">{r.name}</Text>
              <Text className="mt-0.5 text-xs text-muted">When: {r.when} · Then: {r.action}</Text>
            </div>
            <label className="flex items-center gap-2 text-xs font-semibold text-body">
              <Toggle on={r.approval} onChange={(v) => setList(list.map((x, j) => (j === i ? { ...x, approval: v } : x)))} /> Needs approval
            </label>
            <Text className="w-28 text-right text-xs text-muted">{r.runs} runs this week</Text>
          </div>
        ))}
      </div>
      {confirm && (
        <Modal title="Stop all automations?" sub="Every automatic action pauses straight away." onClose={() => setConfirm(false)}
          footer={<><Btn kind="outline" onClick={() => setConfirm(false)}>Cancel</Btn><Btn kind="danger" onClick={() => { setStopped(true); setConfirm(false); show("Emergency stop on. Saved in the Audit Log.") }}>Stop Everything</Btn></>}>
          <Text className="text-sm text-body">Reminders, customer updates and next-carrier offers will stop. Dispatchers and Support must handle these by hand until you restart. This is saved in the Audit Log with your name.</Text>
        </Modal>
      )}
      {toast}
    </div>
  )
}

/* ---------------- Phase 2 integrations ---------------- */
const tools = [
  { name: "ID-check tool (KYC / KYB)", icon: ShieldCheck, desc: "Checks customer and carrier companies and their owners", status: "Not chosen", note: "Choose the provider together with the client" },
  { name: "Payment provider", icon: CreditCard, desc: "Customer card payments and carrier payouts", status: "Connected", note: "Last payout 28 Nov" },
  { name: "Accounting software", icon: Calculator, desc: "Exports invoices and payouts for the accountant", status: "Connected", note: "Last export 29 Nov" },
  { name: "GPS & maps", icon: MapPin, desc: "Live van location and arrival times", status: "Connected", note: "Updated every 60 s" },
  { name: "Phone line for AI calls", icon: Phone, desc: "Incoming and outgoing AI calls", status: "Connected", note: "+34 900 120 450" },
  { name: "Calling service (team and app calls)", icon: Phone, desc: "Calls between the EXTRIA team and customers, carriers and drivers, with recording", status: "Connected", note: "Third-party provider · recording notice on" },
  { name: "Translation", icon: Languages, desc: "Transport Room messages and voice notes", status: "Connected", note: "11 languages" },
]

export function PhaseTwoIntegrations() {
  const [toast, show] = useToast()
  return (
    <div className="mt-8 flex flex-col gap-3">
      <Text className="text-[11px] font-bold uppercase tracking-wide text-muted">Delivery &amp; payment connections</Text>
      {tools.map((t) => (
        <div key={t.name} className="flex items-center gap-4 rounded-2xl border border-border bg-white p-5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-light text-brand"><t.icon size={18} /></div>
          <div className="flex-1"><TwoLine top={t.name} bottom={`${t.desc} · ${t.note}`} /></div>
          {t.status === "Connected" ? <Status value="Healthy" /> : <Btn kind="soft" onClick={() => show("Provider list opened")}>Choose Provider</Btn>}
        </div>
      ))}
      {toast}
    </div>
  )
}

/* ---------------- Payments & Financing ---------------- */
export function FinancingSettings() {
  const fin = financeStore.use()
  const [toast, show] = useToast()
  const [fee, setFee] = useState(String(fin.extriaFee))
  const [terms, setTerms] = useState({ d0: true, d30: true, d60: true })
  return (
    <div className="flex flex-col gap-5">
      <Head title="Payments & Financing" sub="Payment terms for customers, early pay for carriers, and how EXTRIA pays early: from its own balance or with Transcash." />
      <div className="grid grid-cols-2 gap-5">
        <div className="flex flex-col gap-3 rounded-2xl border border-border bg-white p-5">
          <Text className="font-bold text-heading">Customer payment terms</Text>
          {([["d0", "Pay on delivery"], ["d30", "Pay in 30 days"], ["d60", "Pay in 60 days"]] as const).map(([k, l]) => (
            <div key={k} className="flex items-center justify-between rounded-lg bg-surface px-3 py-2.5"><span className="text-sm font-semibold text-heading">{l}</span><Toggle on={terms[k]} onChange={() => setTerms({ ...terms, [k]: !terms[k] })} /></div>
          ))}
          <Text className="text-xs text-muted">Each customer can be limited further on their own page (Payment terms).</Text>
        </div>
        <div className="flex flex-col gap-3 rounded-2xl border border-border bg-white p-5">
          <Text className="font-bold text-heading">Carrier early pay</Text>
          <Field label="EXTRIA early-pay fee (%)"><input className={inputCls} value={fee} onChange={(e) => setFee(e.target.value.replace(/[^0-9.]/g, ""))} /></Field>
          <Text className="text-xs text-muted">Kept by EXTRIA when it pays from its own balance. With Transcash, the fee is the one in their offer.</Text>
          <div className="flex items-center justify-between rounded-lg bg-surface px-3 py-2.5"><TwoLine top="Auto rule" bottom={`Send payouts over €${fin.autoRuleMin.toLocaleString()} to Transcash`} /><Toggle on={fin.autoRule} onChange={() => financeStore.set((f) => ({ ...f, autoRule: !f.autoRule }))} /></div>
          <Btn onClick={() => { financeStore.set((f) => ({ ...f, extriaFee: Number(fee) || f.extriaFee })); show("Saved. Saved in the Audit Log.") }}>Save</Btn>
        </div>
      </div>
      <div className="flex items-center gap-4 rounded-2xl border border-border bg-white p-5">
        <CreditCard size={22} className="text-brand" />
        <div className="flex-1"><TwoLine top="Transcash" bottom="Invoice financing: Transcash pays the carrier early and is repaid when the customer pays" /></div>
        <Text className="text-sm text-muted">EXTRIA balance: €{fin.extriaBalance.toLocaleString()}</Text>
        <Status value={fin.transcash} />
      </div>
      <AIBox title="Who decides">Finance decides for each payout: pay from the EXTRIA balance or finance with Transcash. The AI only suggests, based on the balance and the customer’s payment history.</AIBox>
      {toast}
    </div>
  )
}

/* ---------------- Document Rules ---------------- */
export function DocumentRules() {
  const [rules, setRules] = useState(Object.entries(docRules).map(([k, v]) => ({ cat: k, docs: v as string[] })))
  const [edit, setEdit] = useState<{ cat: string; text: string; isNew?: boolean } | null>(null)
  const [toast, show] = useToast()
  return (
    <div className="flex flex-col gap-5">
      <Head title="Document Rules" sub="For each type of goods, which documents the customer must upload. The AI reads the goods description, picks the type and asks for these." right={<Btn onClick={() => setEdit({ cat: "", text: "", isNew: true })}>Add Goods Type</Btn>} />
      <DataTable head={["Goods type", "Documents needed", ""]}>
        {rules.map((r) => (
          <Row key={r.cat}>
            <Td><b className="text-heading">{r.cat}</b></Td>
            <Td><div className="flex flex-wrap gap-1.5">{r.docs.map((d) => <span key={d} className="rounded-full bg-neutral-bg px-2.5 py-0.5 text-xs text-body">{d}</span>)}</div></Td>
            <Td><Btn kind="outline" onClick={() => setEdit({ cat: r.cat, text: r.docs.join("\n") })}>Edit</Btn></Td>
          </Row>
        ))}
      </DataTable>
      <AIBox title="When the AI is not sure">If the goods type is not clear, the request goes to Operations to choose the type by hand. Nothing goes to a carrier until the documents pass.</AIBox>
      {edit && (
        <Modal title={edit.cat ? `Edit: ${edit.cat}` : "New goods type"} onClose={() => setEdit(null)}
          footer={<><Btn kind="outline" onClick={() => setEdit(null)}>Cancel</Btn><Btn disabled={!edit.text.trim() || !edit.cat.trim()} onClick={() => {
            const docs = edit.text.split("\n").map((x) => x.trim()).filter(Boolean)
            const name = edit.cat || "New goods type"
            setRules(rules.some((r) => r.cat === name) ? rules.map((r) => (r.cat === name ? { ...r, docs } : r)) : [...rules, { cat: name, docs }])
            setEdit(null); show("Saved. New requests use this rule. Saved in the Audit Log.")
          }}>Save</Btn></>}>
          <div className="flex flex-col gap-3">
            {edit.isNew && <Field label="Goods type"><input className={inputCls} value={edit.cat} onChange={(e) => setEdit({ ...edit, cat: e.target.value })} /></Field>}
            <Field label="Documents (one per line)"><textarea className={inputCls + " h-32 py-2"} value={edit.text} onChange={(e) => setEdit({ ...edit, text: e.target.value })} /></Field>
          </div>
        </Modal>
      )}
      {toast}
    </div>
  )
}
