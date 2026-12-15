import { useState } from "react"
import { useAppSelector } from "@/hooks/store"
import { useNavigate } from "react-router"
import { AlertTriangle, ArrowUpRight, Check, Clock3, MessageSquare, Search, Truck, X , UserCheck } from "lucide-react"
import Button from "@/components/ui/Button"
import Text from "@/components/ui/Text"
import { AIBox, Btn, Chips, Field, Modal, Page, PageHead, Stat, Status, inputCls, useToast } from "@/phase2/ui"
import { alerts as seed } from "@/phase2/data"
import cn from "@/utils/cn"

const filters = ["Open", "Resolved", "All"] as const

export default function Alerts() {
  const go = useNavigate()
  const [list, setList] = useState(seed)
  const [f, setF] = useState<(typeof filters)[number]>("Open")
  const [toast, show] = useToast()
  const [dismiss, setDismiss] = useState<string | null>(null)
  const [why, setWhy] = useState("")
  const [backup, setBackup] = useState<string | null>(null)
  const [van, setVan] = useState(0)
  const [draft, setDraft] = useState<{ id: string; to: string; text: string } | null>(null)
  const team = ["Raúl Campos", "Elena Ruiz", "Sofia Marin", "Albert Flores"]
  const viewAs = useAppSelector((st) => st.ui.viewAs)
  const manager = viewAs === "Admin" || viewAs === "Operations Manager"
  const visible = list.filter((a) => f === "All" || (f === "Open" ? a.status !== "Resolved" : a.status === f))
  const setStatus = (id: string, status: string, note?: string) =>
    setList((all) => all.map((a) => (a.id === id ? { ...a, status, note } : a)))
  const resolve = (id: string, msg: string) => {
    setStatus(id, "Resolved", msg)
    show(msg)
  }
  const deliveryId = (ref: string) => ({ "EX-24085": "d6", "EX-24081": "d1", "EX-24083": "d3", "EX-24086": "d7" } as Record<string, string>)[ref]
  return (
    <Page>
      <PageHead title="Alerts" sub="Delay warnings and problems spotted by the AI. Each alert shows the evidence and a suggested action — a person decides." />
      <div className="grid grid-cols-3 gap-4">
        <Stat label="High priority" value={list.filter((a) => a.level === "High" && a.status === "Open").length} sub="Act within 30 minutes" subColor="var(--color-danger)" />
        <Stat label="Open alerts" value={list.filter((a) => a.status !== "Resolved").length} sub="Across all deliveries" subColor="var(--color-shade-d97706)" />
        <Stat label="Resolved today" value={list.filter((a) => a.status === "Resolved").length + 6} sub="Avg. 11 min to resolve" subColor="var(--color-success)" />
      </div>
      <Chips options={filters} value={f} onChange={setF} />
      <div className="flex flex-col gap-4">
        {visible.map((a) => (
          <div key={a.id} className={cn("rounded-2xl border bg-white p-5 preserve-2", a.level === "High" && a.status === "Open" ? "border-shade-fecaca" : "border-transparent")}>
            <div className="flex items-start gap-4">
              <div className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-xl", a.level === "High" ? "bg-danger-bg text-danger" : a.level === "Medium" ? "bg-warning-bg text-shade-d97706" : "bg-neutral-bg text-muted")}>
                <AlertTriangle size={18} />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <Text className="font-bold text-heading">{a.title}</Text>
                  <Status value={a.level} />
                  {a.status !== "Open" && <Status value={a.status} />}
                </div>
                <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-muted">
                  <span>{a.delivery} · {a.customer} · {a.time}</span>
                  {a.status !== "Resolved" && <span className={cn("inline-flex items-center gap-1 font-semibold", a.openMin >= 30 ? "text-danger" : "text-muted")}><Clock3 size={13} /> Open {a.openMin >= 60 ? `${Math.floor(a.openMin / 60)} h` : `${a.openMin} min`}</span>}
                  <span className="inline-flex items-center gap-1">Owner:
                    <select className="rounded-md border border-border bg-white px-2 py-0.5 text-xs font-semibold text-heading" value={a.owner} onChange={(e) => { setList((all) => all.map((x) => (x.id === a.id ? { ...x, owner: e.target.value, note: `Owner changed to ${e.target.value}. Saved in History.` } : x))); show(`${e.target.value} now owns this alert`) }}>
                      <option value="">Nobody yet</option>
                      {team.map((t) => <option key={t}>{t}</option>)}
                    </select>
                  </span>
                </div>
                {"note" in a && !!a.note && <Text className="mt-1 text-xs font-semibold text-brand">{String(a.note)}</Text>}
                <div className="mt-3 grid grid-cols-2 gap-3">
                  <div className="rounded-xl bg-surface p-3">
                    <Text className="text-[11px] font-bold uppercase tracking-wide text-muted">Evidence</Text>
                    <Text className="mt-1 text-sm text-body">{a.evidence}</Text>
                  </div>
                  <AIBox title="Suggested action">{a.suggestion}</AIBox>
                </div>
              </div>
            </div>
            {a.status !== "Resolved" && (
              <div className="mt-4 flex justify-end gap-2 border-t border-neutral-bg pt-4">
                {deliveryId(a.delivery) && <Btn kind="ghost" onClick={() => go(`/deliveries/${deliveryId(a.delivery)}`)}>Open Delivery</Btn>}
                <Btn kind="outline" icon={<MessageSquare size={14} />} onClick={() => setDraft({ id: a.id, ...a.draft })}>AI Draft Message</Btn>
                {a.status === "Open" && <Btn kind="outline" icon={<Search size={14} />} onClick={() => { setStatus(a.id, "Investigating", "You are checking this. The AI is calling the driver."); show("Marked as investigating. The AI is calling the driver.") }}>Investigate</Btn>}
                {a.status === "With Manager" && manager && <Btn kind="outline" icon={<UserCheck size={14} />} onClick={() => { setStatus(a.id, "Investigating", "The Operations Manager took over. Decision and reason are saved in History."); show("You took over this problem. Saved in History.") }}>Take Over</Btn>}
                {a.level === "High" && a.status !== "With Manager" && <Btn kind="outline" icon={<ArrowUpRight size={14} />} onClick={() => { setStatus(a.id, "With Manager", "Sent to the Operations Manager"); show("Sent to the Operations Manager") }}>Send to Manager</Btn>}
                <Btn kind="outline" icon={<X size={14} />} onClick={() => { setWhy(""); setDismiss(a.id) }}>Dismiss</Btn>
                {a.title.includes("stopped") ? (
                  <Btn kind="danger" icon={<Truck size={14} />} onClick={() => { setVan(0); setBackup(a.id) }}>Arrange Backup Van</Btn>
                ) : (
                  <Btn icon={<Check size={14} />} onClick={() => resolve(a.id, "Suggested action approved. Saved in History.")}>Approve Action</Btn>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
      {draft && (
        <Modal title="Message written by the AI" sub="Check it, change it if needed, then send. Nothing is sent without you." onClose={() => setDraft(null)}
          footer={<><Btn kind="outline" onClick={() => setDraft(null)}>Cancel</Btn><Btn disabled={!draft.text.trim()} onClick={() => { setStatus(draft.id, list.find((x) => x.id === draft.id)?.status || "Open", `Message sent to ${draft.to}. Saved in History.`); show(`Sent to ${draft.to}`); setDraft(null) }}>Send Message</Btn></>}>
          <div className="flex flex-col gap-3">
            <Field label="To"><input className={inputCls} value={draft.to} readOnly /></Field>
            <Field label="Message"><textarea className={inputCls + " h-32 py-2"} value={draft.text} onChange={(e) => setDraft({ ...draft, text: e.target.value })} /></Field>
            <Text className="text-xs text-muted">The AI sends it in the receiver’s language. The original stays in History.</Text>
          </div>
        </Modal>
      )}
      {dismiss && (
        <Modal title="Dismiss this alert" sub="Tell the AI why. It learns from your answer." onClose={() => setDismiss(null)}
          footer={<><Btn kind="outline" onClick={() => setDismiss(null)}>Cancel</Btn><Btn disabled={!why} onClick={() => { resolve(dismiss, `Dismissed: ${why}. The AI learns from this.`); setDismiss(null) }}>Dismiss Alert</Btn></>}>
          <div className="flex flex-col gap-2">
            {["False alarm — driver on a planned break", "Already handled by phone", "GPS data was wrong", "Not important"].map((r) => (
              <Button key={r} onClick={() => setWhy(r)} className={cn("rounded-xl border px-4 py-3 text-left text-sm font-semibold", why === r ? "border-brand bg-brand-light text-brand" : "border-border text-body")}>{r}</Button>
            ))}
          </div>
        </Modal>
      )}
      {backup && (
        <Modal title="Send a backup van" sub="EX-24085 · Strawberries, 8 pallets, chilled. The AI found these vans nearby." onClose={() => setBackup(null)}
          footer={<><Btn kind="outline" onClick={() => setBackup(null)}>Cancel</Btn><Btn kind="success" onClick={() => {
            const v = [["Lyon Rapide Transport", "GH-588-KL"], ["Iberia Express Cargo", "7310 HJP"]][van]
            resolve(backup, `Backup van ${v[1]} (${v[0]}) approved. Customer told the new time. Original and backup are linked in History.`)
            setBackup(null)
          }}>Approve Backup Van</Btn></>}>
          <div className="flex flex-col gap-2">
            {[["Lyon Rapide Transport", "GH-588-KL", "Refrigerated · 18 km away · can reach the van in 25 min", "AI first choice"], ["Iberia Express Cargo", "7310 HJP", "Refrigerated · 64 km away · 55 min", ""]].map(([c, plate, sub, tag], i) => (
              <Button key={plate} onClick={() => setVan(i)} className={cn("flex items-center gap-3 rounded-xl border p-4 text-left", van === i ? "border-brand bg-shade-f8faff" : "border-border")}>
                <Truck size={20} className="text-brand" />
                <span className="flex-1">
                  <Text className="text-sm font-bold text-heading">{c} · {plate} {tag && <span className="ml-1 rounded bg-brand px-1.5 py-0.5 text-[10px] font-bold text-white">{tag}</span>}</Text>
                  <Text className="text-xs text-muted">{sub}</Text>
                </span>
              </Button>
            ))}
          </div>
        </Modal>
      )}
      {toast}
    </Page>
  )
}
