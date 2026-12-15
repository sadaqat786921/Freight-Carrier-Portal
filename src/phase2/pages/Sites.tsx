import { useState, useSyncExternalStore } from "react"
import { useNavigate, useParams } from "react-router"
import { Camera, Check, Clock3, MapPin, Pencil, X } from "lucide-react"
import Text from "@/components/ui/Text"
import { AIBox, Btn, Chips, DataTable, DetailShell, Field, KV, Modal, Page, PageHead, Panel, Row, Stat, Status, Td, Timeline, TwoLine, inputCls, useToast } from "@/phase2/ui"
import { sites } from "@/phase2/data"

type Note = { id: string; by: string; when: string; field: string; text: string; photo: boolean; result?: "Approved" | "Rejected" }
type Site = Omit<(typeof sites)[number], "notes"> & { notes: Note[]; log?: { when: string; who: string; text: string }[] }

/* Shared sample list. Replace with the site-information API. */
let store: Site[] = sites as Site[]
const subs = new Set<() => void>()
const save = (next: Site[]) => { store = next; subs.forEach((f) => f()) }
const subscribe = (f: () => void) => { subs.add(f); return () => { subs.delete(f) } }
const useSites = () => useSyncExternalStore(subscribe, () => store)

const FIELDS: [keyof Site, string][] = [["postal", "Postal address"], ["entrance", "Goods entrance"], ["checkin", "Check-in"], ["hours", "Opening hours"], ["parking", "Parking and waiting"], ["safety", "Safety rules"]]
const filters = ["All", "Needs Review", "Out of Date", "Approved"] as const

export default function Sites() {
  const go = useNavigate()
  const list = useSites()
  const [f, setF] = useState<(typeof filters)[number]>("All")
  const visible = f === "All" ? list : list.filter((s) => s.status === f)
  const waiting = list.reduce((n, s) => n + s.notes.filter((x) => !x.result).length, 0)
  return (
    <Page>
      <PageHead title="Site Information" sub="What drivers need to know at each pickup and drop-off: the real goods entrance, check-in, hours and safety rules. Drivers send notes. A person approves them before others see them." />
      <div className="grid grid-cols-4 gap-4">
        <Stat label="Sites" value={list.length + 145} sub="Pickups and drop-offs" />
        <Stat label="Driver notes to check" value={waiting} sub="Approve or reject" subColor="var(--color-brand)" onClick={() => setF("Needs Review")} />
        <Stat label="Out of date" value={list.filter((s) => s.status === "Out of Date").length} sub="Not checked for 6 months" subColor="var(--color-shade-d97706)" onClick={() => setF("Out of Date")} />
        <Stat label="Problems avoided" value={23} sub="Wrong entrance, this month" subColor="var(--color-success)" />
      </div>
      <Chips options={filters} value={f} onChange={setF} />
      <DataTable head={["Site", "Type", "Last checked", "Driver notes", "Status"]} isEmpty={visible.length === 0} empty="No sites here.">
        {visible.map((s) => (
          <Row key={s.id} onClick={() => go(`/sites/${s.id}`)}>
            <Td><TwoLine top={s.name} bottom={s.postal} /></Td>
            <Td>{s.kind}</Td>
            <Td>{s.checked}</Td>
            <Td>{s.notes.filter((x) => !x.result).length ? <span className="font-bold text-brand">{s.notes.filter((x) => !x.result).length} new</span> : "None"}</Td>
            <Td><Status value={s.status} /></Td>
          </Row>
        ))}
      </DataTable>
    </Page>
  )
}

export function SiteDetail() {
  const { id } = useParams()
  const go = useNavigate()
  const list = useSites()
  const s = list.find((x) => x.id === id)
  const [tab, setTab] = useState("info")
  const [edit, setEdit] = useState<Record<string, string> | null>(null)
  const [toast, show] = useToast()
  if (!s) return <div className="flex h-full flex-col items-center justify-center gap-3"><Text className="font-bold text-heading">Site not found</Text><Btn onClick={() => go("/sites")}>Back to Site Information</Btn></div>
  const update = (patch: Partial<Site>, text: string) =>
    save(store.map((x) => (x.id === s.id ? { ...x, ...patch, log: [{ when: "Just now", who: "Albert Flores", text }, ...(x.log || [])] } : x)))
  const fieldKey = (label: string) => (FIELDS.find((f) => f[1].toLowerCase() === label.toLowerCase())?.[0] || "entrance") as keyof Site
  const decide = (n: Note, ok: boolean) => {
    const notes = s.notes.map((x) => (x.id === n.id ? { ...x, result: (ok ? "Approved" : "Rejected") as Note["result"] } : x))
    const open = notes.filter((x) => !x.result).length
    update({ notes, ...(ok ? { [fieldKey(n.field)]: n.text, checked: "Just now by " + n.by } : {}), status: open ? "Needs Review" : "Approved" }, `${ok ? "Approved" : "Rejected"} the note from ${n.by} about ${n.field.toLowerCase()}`)
    show(ok ? "Approved. Drivers now see the new information." : "Rejected. Nothing changed.")
  }
  const open = s.notes.filter((x) => !x.result)
  return (
    <DetailShell
      backLabel="Site Information"
      onBack={() => go("/sites")}
      crumb={s.name}
      status={<Status value={s.status} />}
      tabs={[["info", "Information"], ["notes", `Driver Notes${open.length ? ` (${open.length})` : ""}`], ["history", "History"]]}
      tab={tab}
      setTab={setTab}
      actions={
        <>
          {s.status !== "Out of Date" && <Btn kind="outline" icon={<Clock3 size={14} />} onClick={() => { update({ status: "Out of Date" }, "Marked as out of date. Drivers see a warning"); show("Marked as out of date") }}>Mark Out of Date</Btn>}
          <Btn icon={<Pencil size={14} />} onClick={() => setEdit(Object.fromEntries(FIELDS.map(([k]) => [k, String(s[k])])))}>Edit</Btn>
        </>
      }
      header={
        <div className="flex items-center gap-4">
          <div className="grid size-12 place-items-center rounded-xl bg-shade-eff6ff text-brand"><MapPin size={22} /></div>
          <div>
            <Text as="h2" className="text-xl font-bold text-heading">{s.name}</Text>
            <Text className="text-sm text-muted">{s.kind} · {s.owner} · Last checked {s.checked}</Text>
          </div>
        </div>
      }
    >
      {tab === "info" && (
        <div className="grid grid-cols-3 gap-5">
          <div className="col-span-2">
            {s.status === "Out of Date" && <div className="mb-4 rounded-xl border border-shade-fde68a bg-warning-bg px-4 py-3 text-sm text-heading">This information is old. Drivers see a warning and are asked to check it on arrival.</div>}
            <Panel title="What the driver sees" className="border border-border shadow-none!">
              <KV cols={2} items={FIELDS.map(([k, l]) => [l, String(s[k])])} />
            </Panel>
          </div>
          <AIBox title="Why this matters">The postal address is often not where goods go in. The goods entrance, check-in and hours are shown to the driver in the app before arrival.</AIBox>
        </div>
      )}
      {tab === "notes" && (
        <div className="flex flex-col gap-3">
          {s.notes.length === 0 && <Panel className="border border-border shadow-none!"><Text className="text-sm text-muted">No driver notes yet.</Text></Panel>}
          {s.notes.map((n) => (
            <Panel key={n.id} className="border border-border shadow-none!">
              <div className="flex items-start gap-4">
                <div className="flex-1">
                  <Text className="text-xs font-semibold text-muted">{n.by} · {n.when} · About: {n.field}</Text>
                  <Text className="mt-1 text-sm text-heading">{n.text}</Text>
                  {n.photo && <button onClick={() => show("Photo opened")} className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-brand"><Camera size={13} /> View photo</button>}
                  <Text className="mt-2 text-xs text-muted">Now: {String(s[fieldKey(n.field)])}</Text>
                </div>
                {n.result ? <Status value={n.result} /> : (
                  <div className="flex gap-2">
                    <Btn kind="outline" icon={<X size={14} />} onClick={() => decide(n, false)}>Reject</Btn>
                    <Btn kind="success" icon={<Check size={14} />} onClick={() => decide(n, true)}>Approve</Btn>
                  </div>
                )}
              </div>
            </Panel>
          ))}
        </div>
      )}
      {tab === "history" && <Timeline items={[...(s.log || []), { when: s.checked.split(" by ")[0], who: s.checked.split(" by ")[1], text: "Site information checked" }]} />}
      {edit && (
        <Modal title="Edit site information" onClose={() => setEdit(null)}
          footer={<><Btn kind="outline" onClick={() => setEdit(null)}>Cancel</Btn><Btn onClick={() => { update({ ...edit, status: open.length ? "Needs Review" : "Approved", checked: "Just now by Albert Flores" } as Partial<Site>, "Edited the site information"); setEdit(null); show("Saved") }}>Save</Btn></>}>
          <div className="flex flex-col gap-3">
            {FIELDS.map(([k, l]) => <Field key={k} label={l}><input className={inputCls} value={edit[k]} onChange={(e) => setEdit({ ...edit, [k]: e.target.value })} /></Field>)}
          </div>
        </Modal>
      )}
      {toast}
    </DetailShell>
  )
}
