import { useState } from "react"
import { useNavigate } from "react-router"
import { Send, Users, ArrowUpRight, CheckCircle2 } from "lucide-react"
import Text from "@/components/ui/Text"
import Button from "@/components/ui/Button"
import { AIBox, Btn, Chips, Initials, Page, PageHead, Status, useToast } from "@/phase2/ui"
import { tickets as seed } from "@/phase2/data"
import cn from "@/utils/cn"

const filters = ["Open", "Resolved", "All"] as const

export default function Support() {
  const go = useNavigate()
  const [list, setList] = useState(seed)
  const [f, setF] = useState<(typeof filters)[number]>("Open")
  const [sel, setSel] = useState(seed[0].id)
  const [reply, setReply] = useState("")
  const [thread, setThread] = useState<Record<string, { who: string; text: string; note?: boolean }[]>>({})
  const add = (id: string, m: { who: string; text: string; note?: boolean }) => setThread((all) => ({ ...all, [id]: [...(all[id] || []), m] }))
  const rank = { High: 0, Medium: 1, Low: 2 } as Record<string, number>
  const [toast, show] = useToast()
  const visible = list
    .filter((t) => f === "All" || (f === "Open" ? t.status !== "Resolved" : t.status === f))
    .sort((a, b) => (rank[a.priority] ?? 3) - (rank[b.priority] ?? 3))
  const ids: Record<string, string> = { "EX-24081": "d1", "EX-24082": "d2", "EX-24083": "d3", "EX-24084": "d4", "EX-24078": "d5", "EX-24085": "d6", "EX-24086": "d7" }
  const t = list.find((x) => x.id === sel) || list[0]
  const setStatus = (status: string) => setList(list.map((x) => (x.id === t.id ? { ...x, status } : x)))
  const close = () => { setStatus("Resolved"); add(t.id, { who: "System", text: `${t.from} confirmed it is solved and rated the help ★★★★★. Summary saved.`, note: true }); show("Ticket closed. Rating and summary saved.") }
  return (
    <Page>
      <PageHead title="Support" sub="Questions from customers and carriers that the AI handed over to a person, with an AI summary." />
      <Chips options={filters} value={f} onChange={setF} counts={{ Open: list.filter((x) => x.status !== "Resolved").length, Resolved: list.filter((x) => x.status === "Resolved").length, All: list.length }} />
      <div className="grid grid-cols-5 gap-5">
        <div className="col-span-2 flex flex-col gap-2">
          {visible.map((x) => (
            <Button key={x.id} onClick={() => setSel(x.id)} className={cn("flex flex-col gap-2 rounded-2xl border bg-white p-4 text-left preserve-2", sel === x.id ? "border-brand" : "border-transparent")}>
              <div className="flex items-center justify-between">
                <Text className="text-xs font-semibold text-muted">{x.type} · {x.org}</Text>
                <Status value={x.priority} />
              </div>
              <Text className="text-sm font-bold text-heading">{x.subject}</Text>
              <Text className="text-xs text-muted">{x.from} · waiting {x.waiting}</Text>
            </Button>
          ))}
        </div>
        <div className="col-span-3 flex flex-col rounded-2xl bg-white preserve-2">
          <div className="flex items-start justify-between border-b border-neutral-bg p-5">
            <div className="flex items-center gap-3">
              <Initials name={t.from} square={false} size={40} />
              <div>
                <Text className="font-bold text-heading">{t.subject}</Text>
                <Text className="text-xs text-muted">{t.from} · {t.org} · {t.delivery !== "—" ? t.delivery : "No delivery"}</Text>
              </div>
            </div>
            <Status value={t.status} />
          </div>
          <div className="flex flex-1 flex-col gap-4 p-5">
            <AIBox title="What happened so far">{t.ai}</AIBox>
            <div className="flex gap-3">
              <Initials name={t.from} square={false} size={30} />
              <div className="rounded-2xl bg-neutral-bg px-4 py-2.5 text-sm text-body">{t.subject}. Can someone help please?</div>
            </div>
            {(thread[t.id] || []).map((m, i) =>
              m.note ? (
                <div key={i} className="mx-auto rounded-full bg-neutral-bg px-3 py-1 text-xs font-semibold text-muted">{m.text}</div>
              ) : (
                <div key={i} className="ml-auto max-w-[80%] rounded-2xl bg-brand px-4 py-2.5 text-sm text-white">{m.text}</div>
              ),
            )}
            {t.delivery !== "—" && <Btn kind="ghost" className="w-fit px-0" icon={<ArrowUpRight size={14} />} onClick={() => go(ids[t.delivery] ? `/deliveries/${ids[t.delivery]}` : "/deliveries")}>Open {t.delivery} and its Transport Room</Btn>}
          </div>
          {t.status !== "Resolved" && (
            <div className="border-t border-neutral-bg p-4">
              <textarea value={reply} onChange={(e) => setReply(e.target.value)} placeholder={`Reply to ${t.from.split(" ")[0]} — it is translated automatically...`} className="h-20 w-full rounded-xl border border-border p-3 text-sm outline-none focus:border-brand" />
              <div className="mt-3 flex items-center justify-between">
                <div className="flex gap-2">
                  <select aria-label="Ask a colleague" value="" onChange={(e) => { if (!e.target.value) return; setStatus("Waiting"); add(t.id, { who: "System", text: `Asked ${e.target.value}. The ticket stays open until they reply.`, note: true }); show(`${e.target.value} added to the ticket`) }} className="h-9 rounded-lg border border-border bg-white px-3 text-sm font-bold text-body">
                    <option value="">Ask a colleague…</option>
                    <option>Dispatcher (Raúl Campos)</option>
                    <option>Finance (David Klein)</option>
                  </select>
                  <Btn kind="outline" icon={<Users size={14} />} onClick={() => { setStatus("With Manager"); add(t.id, { who: "System", text: "Sent to the Operations Manager", note: true }); show("Sent to the Operations Manager") }}>Send to Manager</Btn>
                </div>
                <div className="flex gap-2">
                  <Btn kind="outline" icon={<CheckCircle2 size={14} />} onClick={close}>Close Ticket</Btn>
                  <Btn disabled={!reply.trim()} icon={<Send size={14} />} onClick={() => { add(t.id, { who: "Sofia Marin", text: reply }); setReply(""); show("Reply sent in the app chat and by email") }}>Send Reply</Btn>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      {toast}
    </Page>
  )
}
