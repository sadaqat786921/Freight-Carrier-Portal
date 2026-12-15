import { useState, useSyncExternalStore } from "react"
import { useNavigate, useParams } from "react-router"
import { AlertTriangle, CheckCircle2, Copy, FileText, Mail, Send, Sparkles, UserPlus } from "lucide-react"
import Text from "@/components/ui/Text"
import { AIBox, Btn, Chips, DataTable, DetailShell, Field, KV, Modal, Page, PageHead, Panel, Row, Stat, Status, Td, Timeline, TwoLine, inputCls, useToast } from "@/phase2/ui"
import { emailOrders } from "@/phase2/data"
import cn from "@/utils/cn"

type Order = {
  id: string; from: string; email: string; customerId: string; customer: string; subject: string; received: string
  status: string; confidence: number; body: string; attachments: string[]; fields: [string, string, "high" | "medium" | "low"][]
  repeatOf?: string; duplicateOf?: string; created?: string; log?: { when: string; who: string; text: string }[]
}

/* Tiny shared list so the list page and the detail page agree. Replace with the email-intake API. */
let store: Order[] = emailOrders as Order[]
const subs = new Set<() => void>()
const save = (next: Order[]) => { store = next; subs.forEach((f) => f()) }
const subscribe = (f: () => void) => { subs.add(f); return () => { subs.delete(f) } }
function useOrders() {
  return useSyncExternalStore(subscribe, () => store)
}

const filters = ["To check", "Done", "All"] as const

export default function EmailOrders() {
  const go = useNavigate()
  const list = useOrders()
  const [f, setF] = useState<(typeof filters)[number]>("To check")
  const open = list.filter((o) => !["Created", "Sent to Sales"].includes(o.status))
  const visible = f === "All" ? list : f === "Done" ? list.filter((o) => !open.includes(o)) : open
  return (
    <Page>
      <PageHead title="Email Orders" sub="Customers send transport requests by email. The AI reads the email and attachments and prepares a delivery. A person checks it before it becomes a delivery." />
      <div className="grid grid-cols-4 gap-4">
        <Stat label="Waiting to check" value={open.length} sub="Oldest: today 07:40" subColor="var(--color-brand)" onClick={() => setF("To check")} />
        <Stat label="Missing information" value={list.filter((o) => o.status === "Missing Info").length} sub="AI asks the customer" subColor="var(--color-shade-d97706)" />
        <Stat label="Possible duplicates" value={list.filter((o) => o.status === "Possible Duplicate").length} sub="Check before creating" subColor="var(--color-shade-d97706)" />
        <Stat label="Created this week" value={list.filter((o) => o.status === "Created").length + 12} sub="Avg. 2 min to check" subColor="var(--color-success)" onClick={() => setF("Done")} />
      </div>
      <Chips options={filters} value={f} onChange={setF} />
      <DataTable head={["From", "Email", "Received", "AI confidence", "Status"]} isEmpty={visible.length === 0} empty="Nothing here.">
        {visible.map((o) => (
          <Row key={o.id} onClick={() => go(`/email-orders/${o.id}`)}>
            <Td><TwoLine top={o.customer} bottom={o.from} /></Td>
            <Td><TwoLine top={o.subject} bottom={o.attachments.length ? `${o.attachments.length} attachment${o.attachments.length > 1 ? "s" : ""}` : "No attachments"} /></Td>
            <Td>{o.received}</Td>
            <Td><span className={cn("font-bold", o.confidence >= 85 ? "text-success" : o.confidence >= 75 ? "text-shade-d97706" : "text-danger")}>{o.confidence}%</span></Td>
            <Td><Status value={o.status} /></Td>
          </Row>
        ))}
      </DataTable>
    </Page>
  )
}

export function EmailOrderDetail() {
  const { id } = useParams()
  const go = useNavigate()
  const list = useOrders()
  const o = list.find((x) => x.id === id)
  const [tab, setTab] = useState("draft")
  const [ask, setAsk] = useState(false)
  const [toast, show] = useToast()
  const [fields, setFields] = useState<[string, string, "high" | "medium" | "low"][]>(o ? o.fields.map((x) => [x[0], x[1], x[2]]) : [])
  const [askText, setAskText] = useState("")
  if (!o) return <div className="flex h-full flex-col items-center justify-center gap-3"><Text className="font-bold text-heading">Email not found</Text><Btn onClick={() => go("/email-orders")}>Back to Email Orders</Btn></div>
  const missing = fields.filter((x) => x[2] === "low")
  const update = (patch: Partial<Order>, text: string) =>
    save(store.map((x) => (x.id === o.id ? { ...x, ...patch, log: [{ when: "Just now", who: "Albert Flores", text }, ...(x.log || [])] } : x)))
  const question = `Hello ${o.from.split(" ")[0]}, thank you for your request. To book it we only need: ${missing.map((m) => m[0].toLowerCase()).join(", ") || "a final confirmation"}. Could you reply with this?`
  return (
    <DetailShell
      backLabel="Email Orders"
      onBack={() => go("/email-orders")}
      crumb={o.subject}
      status={<Status value={o.status} />}
      tabs={[["draft", "AI Draft"], ["email", "Original Email"], ["history", "History"]]}
      tab={tab}
      setTab={setTab}
      actions={
        o.status === "Created" || o.status === "Sent to Sales" ? null : o.customerId ? (
          <>
            {o.status === "Possible Duplicate" && <Btn kind="outline" icon={<Copy size={14} />} onClick={() => { update({ status: "Created" }, `Marked as a duplicate of ${o.duplicateOf}. No new delivery`); show("Marked as duplicate. Nothing created.") }}>It’s a Duplicate</Btn>}
            <Btn kind="outline" icon={<Mail size={14} />} onClick={() => { setAskText(question); setAsk(true) }}>Ask Customer</Btn>
            <Btn kind="success" icon={<CheckCircle2 size={14} />} disabled={missing.length > 0} onClick={() => { update({ status: "Created", created: "EX-24087" }, "Checked the draft and created delivery EX-24087"); show("Delivery EX-24087 created. The AI now checks the documents.") }}>Create Delivery</Btn>
          </>
        ) : (
          <Btn icon={<UserPlus size={14} />} onClick={() => { update({ status: "Sent to Sales" }, "Not a customer yet. Sent to Sales as a new lead"); show("Sent to Sales as a new lead.") }}>Send to Sales</Btn>
        )
      }
      header={
        <div className="flex items-center gap-5">
          <div className="flex-1">
            <Text className="text-sm text-muted">Email from {o.from} · {o.email}</Text>
            <Text as="h2" className="text-xl font-bold text-heading">{o.customer}</Text>
            <Text className="mt-1 text-sm text-muted">Received {o.received}{o.created ? ` · Delivery ${o.created} created` : ""}</Text>
          </div>
          <div className="rounded-xl bg-shade-eff6ff px-6 py-3 text-center">
            <Text className="text-2xl font-extrabold text-brand">{o.confidence}%</Text>
            <Text className="text-xs font-semibold text-muted">AI confidence</Text>
          </div>
        </div>
      }
    >
      {tab === "draft" && (
        <div className="grid grid-cols-3 gap-5">
          <div className="col-span-2 flex flex-col gap-3">
            {o.repeatOf && <div className="flex items-center gap-2 rounded-xl bg-shade-eff6ff px-4 py-3 text-sm text-heading"><Sparkles size={16} className="shrink-0 text-brand" /><span>Looks like a repeat of <b>{o.repeatOf}</b>. The AI copied the addresses from it. Please confirm the date and the goods.</span></div>}
            {o.duplicateOf && <div className="flex items-center gap-2 rounded-xl border border-shade-fde68a bg-warning-bg px-4 py-3 text-sm text-heading"><AlertTriangle size={16} className="shrink-0 text-shade-d97706" /><span>This may be the same order as <b>{o.duplicateOf}</b>. Check before creating a new delivery.</span></div>}
            {!o.customerId && <div className="flex items-center gap-2 rounded-xl bg-neutral-bg px-4 py-3 text-sm text-heading">This sender is not a customer yet. Send it to Sales so they can follow up.</div>}
            <Panel title="Delivery draft" className="border border-border shadow-none!">
              <Text className="mb-3 text-xs text-muted">Fields in orange are not sure. Fix them or ask the customer. The AI never guesses a value.</Text>
              <div className="flex flex-col gap-2">
                {fields.map((x, i) => (
                  <div key={x[0]} className={cn("grid grid-cols-3 items-center gap-3 rounded-lg px-3 py-2", x[2] === "low" ? "bg-warning-bg" : "bg-surface")}>
                    <Text className="text-sm font-semibold text-heading">{x[0]}</Text>
                    <input className={inputCls + " col-span-2 bg-white"} value={x[2] === "low" && x[1].startsWith("Not") ? "" : x[1]} placeholder={x[1]}
                      onChange={(e) => setFields(fields.map((y, j) => (j === i ? [y[0], e.target.value, e.target.value ? "high" : "low"] : y)))} />
                  </div>
                ))}
              </div>
            </Panel>
          </div>
          <div className="flex flex-col gap-5">
            <AIBox title="AI summary">{missing.length ? `Almost ready. Missing: ${missing.map((m) => m[0].toLowerCase()).join(", ")}. Ask the customer or fill it in.` : "All fields found. Check them and create the delivery. Price is set by EXTRIA as usual."}</AIBox>
            <Panel title="Attachments" className="border border-border shadow-none!">
              {o.attachments.length === 0 && <Text className="text-sm text-muted">No attachments.</Text>}
              {o.attachments.map((a) => <button key={a} onClick={() => show(`${a} opened`)} className="flex w-full items-center gap-2 border-b border-neutral-bg py-2 text-left text-sm font-semibold text-brand last:border-0"><FileText size={15} /> {a}</button>)}
              {o.attachments.length > 0 && <Text className="mt-2 text-xs text-muted">The AI read these files and filled the draft from them.</Text>}
            </Panel>
            {o.customerId && <Btn kind="ghost" className="px-0" onClick={() => go(`/customers/${o.customerId}`)}>Open customer →</Btn>}
          </div>
        </div>
      )}
      {tab === "email" && (
        <Panel className="border border-border shadow-none!">
          <KV cols={2} items={[["From", `${o.from} <${o.email}>`], ["Received", o.received], ["Subject", o.subject], ["Attachments", o.attachments.join(", ") || "None"]]} />
          <Text className="mt-5 whitespace-pre-line rounded-xl bg-surface p-4 text-sm leading-relaxed text-body">{o.body}</Text>
        </Panel>
      )}
      {tab === "history" && (
        <Timeline items={[...(o.log || []), { when: o.received, who: "AI Helper", text: `Read the email${o.attachments.length ? " and attachments" : ""} and made a delivery draft (${o.confidence}% sure)`, color: "var(--color-brand)" }]} />
      )}
      {ask && (
        <Modal title="Ask the customer" sub="The AI wrote this question. Change it if you like." onClose={() => setAsk(false)}
          footer={<><Btn kind="outline" onClick={() => setAsk(false)}>Cancel</Btn><Btn icon={<Send size={14} />} onClick={() => { update({ status: "Asked Customer" }, "Asked the customer for the missing information"); setAsk(false); show(`Question sent to ${o.email}`) }}>Send</Btn></>}>
          <Field label={`To ${o.email}`}><textarea className={inputCls + " h-32 py-2"} value={askText} onChange={(e) => setAskText(e.target.value)} /></Field>
        </Modal>
      )}
      {toast}
    </DetailShell>
  )
}
