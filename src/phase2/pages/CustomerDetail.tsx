import { useState } from "react"
import { useNavigate, useParams } from "react-router"
import { BadgeCheck, FileText, Mail, Plus, ShieldAlert, Upload } from "lucide-react"
import { CallButton } from "@/phase2/CallBar"
import Text from "@/components/ui/Text"
import {
  AIBox, Btn, Check, DataTable, DetailShell, Field, Initials, KV, Modal, Panel, Row, Status, SubTitle, Td, Timeline, TwoLine, inputCls, useToast,
} from "@/phase2/ui"
import { customers, deliveries, invoices } from "@/phase2/data"

const tabs: [string, string][] = [
  ["overview", "Overview"],
  ["kyc", "KYC / KYB"],
  ["deliveries", "Deliveries"],
  ["documents", "Documents"],
  ["invoices", "Invoices"],
  ["users", "Users"],
  ["notes", "Notes"],
  ["history", "History"],
]

export default function CustomerDetail() {
  const { id } = useParams()
  return <CustomerDetailPage key={id} />
}

function CustomerDetailPage() {
  const { id } = useParams()
  const go = useNavigate()
  const base = customers.find((c) => c.id === id) || customers[0]
  const [c, setC] = useState(base)
  const [tab, setTab] = useState("overview")
  const [ask, setAsk] = useState(false)
  const [terms, setTerms] = useState({ allowed: ["On delivery", "30 days", "60 days"], limit: "€25,000" })
  const [termsOpen, setTermsOpen] = useState(false)
  const [log, setLog] = useState<{ when: string; who: string; text: string; color?: string }[]>([])
  const addLog = (text: string) => setLog((l) => [{ when: "Just now", who: "Albert Flores", text, color: "var(--color-purple)" }, ...l])
  const [draftTerms, setDraftTerms] = useState(terms)
  const [toast, show] = useToast()
  const myDeliveries = deliveries.filter((d) => d.customerId === c.id)
  const myInvoices = invoices.filter((i) => i.party === c.company)
  const verified = c.kyb === "Passed" && c.kyc === "Passed"

  const approve = () => {
    setC({ ...c, kyb: "Passed", kyc: "Passed", status: "Active" })
    show(`${c.company} verified. They can now book deliveries.`)
  }

  return (
    <DetailShell
      backLabel="Customers"
      onBack={() => go("/customers")}
      crumb={c.company}
      status={<Status value={c.status} />}
      tab={tab}
      setTab={setTab}
      tabs={tabs}
      actions={
        <>
          <CallButton label={`Call ${c.contact.split(" ")[0]}`} who={c.contact} org={c.company} role="Customer" phone={c.phone} delivery="—" />
          {c.status === "Invited" && (
            <Btn kind="outline" icon={<Mail size={14} />} onClick={() => show("Invitation sent again to " + c.email)}>Resend Invitation</Btn>
          )}
          {(c.kyb === "Needs Review" || c.kyc === "Needs Review") && (
            <>
              <Btn kind="outline" onClick={() => setAsk(true)}>Ask for More</Btn>
              <Btn kind="success" icon={<BadgeCheck size={15} />} onClick={approve}>Approve Verification</Btn>
            </>
          )}
          {c.status === "Active" && (
            <Btn kind="danger" onClick={() => { setC({ ...c, status: "On Hold" }); show("Customer put on hold. Reason saved in History.") }}>Put On Hold</Btn>
          )}
          {c.status === "On Hold" && (
            <Btn kind="soft" onClick={() => setAsk(true)}>Request New Papers</Btn>
          )}
        </>
      }
      header={
        <div className="flex items-center gap-4">
          <Initials name={c.company} size={56} />
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <Text as="h2" className="text-xl font-bold">{c.company}</Text>
              {verified && (
                <span className="inline-flex items-center gap-1 rounded-full bg-success-bg px-2 py-0.5 text-xs font-bold text-success">
                  <BadgeCheck size={13} /> Verified
                </span>
              )}
            </div>
            <Text className="mt-1 text-sm text-muted">
              {c.location} · {c.industry} · Account owner: {c.owner}
            </Text>
          </div>
          {[
            ["Deliveries", c.deliveries],
            ["On-time", c.onTime ? `${c.onTime}%` : "—"],
            ["Balance owed", c.balance],
          ].map(([k, v]) => (
            <div key={k} className="rounded-xl bg-shade-eff6ff px-5 py-3 text-center">
              <Text className="text-xl font-extrabold text-brand">{v}</Text>
              <Text className="text-xs font-semibold text-muted">{k}</Text>
            </div>
          ))}
        </div>
      }
    >
      {tab === "overview" && (
        <div className="grid grid-cols-3 gap-5">
          <div className="col-span-2 flex flex-col gap-5">
            <Panel title="Company details" className="border border-border shadow-none!">
              <KV
                items={[
                  ["Company name", c.company],
                  ["Tax number", c.taxId],
                  ["Industry", c.industry],
                  ["Address", c.address],
                  ["Main contact", <TwoLine top={c.contact} bottom={c.role} />],
                  ["Email / phone", <TwoLine top={c.email} bottom={c.phone} />],
                ]}
              />
            </Panel>
            <Panel title="Recent deliveries" className="border border-border shadow-none!" right={<Btn kind="ghost" onClick={() => setTab("deliveries")}>View all</Btn>}>
              {myDeliveries.length === 0 && <Text className="py-6 text-center text-sm text-shade-9ca3af">No deliveries yet.</Text>}
              {myDeliveries.slice(0, 3).map((d) => (
                <div key={d.id} onClick={() => go(`/deliveries/${d.id}`)} className="flex cursor-pointer items-center justify-between border-b border-neutral-bg py-3 last:border-0">
                  <TwoLine top={`${d.ref} · ${d.from} → ${d.to}`} bottom={`${d.goods} · ${d.category}`} />
                  <Status value={d.status} />
                </div>
              ))}
            </Panel>
          </div>
          <div className="flex flex-col gap-5">
            <Panel title="From the Pipeline" className="border border-border shadow-none!">
              <KV cols={1} items={[["Deal won", c.wonOn], ["Deal value", c.dealValue], ["Invitation", c.status === "Invited" ? "Sent, not opened yet" : `Accepted ${c.since}`]]} />
              <Btn kind="ghost" className="mt-4 px-0" onClick={() => go("/pipeline")}>Open the deal →</Btn>
            </Panel>
            <Panel title="Payment terms" className="border border-border shadow-none!" right={<Btn kind="ghost" onClick={() => setTermsOpen(true)}>Edit</Btn>}>
              <KV cols={1} items={[["Customer can choose", terms.allowed.join(" · ")], ["Credit limit", terms.limit], ["Open balance", c.balance], ["Late payment", "Overdue warning + AI reminder"]]} />
              <Text className="mt-3 text-xs text-muted">The customer picks one option for each delivery when they book it.</Text>
            </Panel>
            <Panel title="Goods they ship" className="border border-border shadow-none!">
              <div className="flex flex-wrap gap-2">
                {c.categories.map((g) => (
                  <span key={g} className="rounded-full bg-brand-light px-3 py-1 text-xs font-semibold text-brand">{g}</span>
                ))}
              </div>
              <Text className="mt-3 text-xs text-muted">The AI uses these to know which documents to ask for on each new delivery.</Text>
            </Panel>
          </div>
        </div>
      )}

      {tab === "kyc" && (
        <div className="flex flex-col gap-5">
          {c.status === "Invited" ? (
            <div className="rounded-xl border border-dashed border-border p-10 text-center">
              <Text className="font-bold text-heading">Verification not started</Text>
              <Text className="mt-1 text-sm text-muted">The customer has not opened the invitation yet. Checks start after they sign up.</Text>
            </div>
          ) : (
            <>
              <AIBox title="ID-check tool result">
                {c.kyc === "Needs Review"
                  ? "The selfie did not clearly match the ID photo (match score 71%). Company papers passed. A person should look at the photos and approve, or ask the customer to try again."
                  : c.kyb === "Failed"
                    ? "The company registration document is older than 3 months and the address does not match the tax record. Ask the customer for a recent extract."
                    : "All company and person checks passed automatically. No action needed."}
              </AIBox>
              <div className="rounded-2xl border border-border p-5">
                <div className="mb-3 flex items-center justify-between"><Text className="font-bold text-heading">Verification provider results</Text><Text className="text-xs text-muted">Checked 2 days ago · Next check in 12 months</Text></div>
                <div className="grid grid-cols-4 gap-3">
                  {[["Company owners (UBO)", "2 owners found · match the papers", "Passed"], ["Sanctions lists", "No matches (EU, UN, OFAC)", "Passed"], ["Politically exposed (PEP)", "No matches", "Passed"], ["Bank account owner", "Account name matches the company", "Passed"]].map(([k, v, st]) => (
                    <div key={k} className="rounded-xl bg-surface p-3"><div className="mb-1 flex items-center justify-between gap-2"><Text className="text-xs font-bold text-heading">{k}</Text><Status value={st} /></div><Text className="text-xs text-muted">{v}</Text></div>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-5">
                <div>
                  <SubTitle right={<Status value={c.kyb} />}>Company check (KYB)</SubTitle>
                  <div className="flex flex-col gap-2">
                    <Check label="Company registration extract" sub="Uploaded by customer" state={c.kyb === "Failed" ? "Failed" : "Passed"} />
                    <Check label="Proof of address" sub="Utility bill, Oct 2026" state={c.kyb === "Failed" ? "Failed" : "Passed"} />
                    <Check label="Tax number (VAT) valid" sub={c.taxId} state="Passed" />
                    <Check label="Sanctions screening" sub="EU and UN lists" state="Passed" />
                  </div>
                </div>
                <div>
                  <SubTitle right={<Status value={c.kyc} />}>Person check (KYC) · {c.contact}</SubTitle>
                  <div className="flex flex-col gap-2">
                    <Check label="ID document" sub="Spanish DNI · valid until 2031" state="Passed" />
                    <Check label="Selfie matches ID photo" sub={c.kyc === "Needs Review" ? "Match score 71%" : "Match score 98%"} state={c.kyc === "Needs Review" ? "Needs Review" : "Passed"} />
                    <Check label="Authorised to act for the company" sub={c.role} state="Passed" />
                    <Check label="Politically exposed / sanctions" sub="No match" state="Passed" />
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      )}

      {tab === "deliveries" && (
        <DataTable head={["Reference", "Route", "Goods", "Pickup", "Carrier", "Status", "Price"]} isEmpty={myDeliveries.length === 0} empty="No deliveries yet.">
          {myDeliveries.map((d) => (
            <Row key={d.id} onClick={() => go(`/deliveries/${d.id}`)}>
              <Td className="font-bold text-heading">{d.ref}</Td>
              <Td>{d.from} → {d.to}</Td>
              <Td><TwoLine top={d.category} bottom={d.goods} /></Td>
              <Td>{d.pickup}</Td>
              <Td>{d.carrier || "—"}</Td>
              <Td><Status value={d.status} /></Td>
              <Td className="font-semibold">{d.price}</Td>
            </Row>
          ))}
        </DataTable>
      )}

      {tab === "documents" && (
        <div className="flex flex-col gap-3">
          {[
            ["Company registration extract", "KYB", c.kyb === "Failed" ? "Failed" : c.status === "Invited" ? "Not Started" : "Passed", "Uploaded 14 Oct 2026"],
            ["Proof of address", "KYB", c.status === "Invited" ? "Not Started" : "Passed", "Uploaded 14 Oct 2026"],
            ["Signed service agreement", "Contract", c.status === "Invited" ? "Not Started" : "Passed", "Signed in the portal"],
            ["GDP certificate", "Goods · Pharma", "Valid", "Expires 30 Jun 2027"],
            ["Commercial invoice template", "Goods", "Valid", "Re-used on each delivery"],
          ].map(([n, t, s, m]) => (
            <div key={n} className="flex items-center gap-4 rounded-xl border border-border px-4 py-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-neutral-bg text-muted"><FileText size={16} /></div>
              <div className="flex-1"><TwoLine top={n} bottom={`${t} · ${m}`} /></div>
              <Status value={s} />
            </div>
          ))}
        </div>
      )}

      {tab === "invoices" && (
        <DataTable head={["Invoice", "Amount", "Due date", "Status"]} isEmpty={myInvoices.length === 0} empty="No invoices yet.">
          {myInvoices.map((i) => (
            <Row key={i.id} onClick={() => go(`/payments/invoice/${i.id}`)}>
              <Td className="font-bold text-heading">{i.no}</Td>
              <Td className="font-semibold">{i.amount}</Td>
              <Td>{i.due}</Td>
              <Td><Status value={i.status} /></Td>
            </Row>
          ))}
        </DataTable>
      )}

      {tab === "users" && (
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <Text className="text-sm text-muted">People from {c.company} who can log in to the customer website and app.</Text>
            <Btn kind="outline" icon={<Plus size={14} />} onClick={() => show("Invitation sent")}>Invite User</Btn>
          </div>
          <DataTable head={["Name", "Email", "Role in their company", "Status", "Last login"]} isEmpty={c.users.length === 0} empty="No users yet — the customer has not signed up.">
            {c.users.map((u) => (
              <Row key={u.email} onClick={() => show(`${u.name} · ${u.role} · last login ${u.last}`)}>
                <Td><div className="flex items-center gap-3"><Initials name={u.name} square={false} size={32} /><b className="text-heading">{u.name}</b></div></Td>
                <Td>{u.email}</Td>
                <Td>{u.role}</Td>
                <Td><Status value={u.status} /></Td>
                <Td>{u.last}</Td>
              </Row>
            ))}
          </DataTable>
        </div>
      )}

      {tab === "notes" && (
        <div className="flex flex-col gap-4">
          <textarea placeholder="Add a note for your team..." className="h-24 w-full rounded-xl border border-border p-3 text-sm outline-none focus:border-brand" />
          <div className="flex justify-end"><Btn onClick={() => show("Note saved")}>Save Note</Btn></div>
          <Timeline items={[{ when: "28 Nov 2026", who: "Albert Flores", text: "Prefers deliveries before 14:00. Lyon warehouse closes at 16:00." }]} />
        </div>
      )}

      {tab === "history" && (
        <Timeline
          items={[
            ...log,
            { when: "Today 09:12", who: "Laura Méndez", text: "Requested delivery EX-24081 (Pharma, 12 pallets)" },
            { when: c.since, who: "ID-check tool", text: "KYC / KYB result: " + (verified ? "Passed" : c.kyc), color: "var(--color-success)" },
            { when: c.since, who: c.contact, text: "Signed up from the invitation link" },
            { when: c.wonOn, who: c.owner, text: "Invitation to customer portal sent from the Pipeline", color: "var(--color-purple)" },
            { when: c.wonOn, who: c.owner, text: "Deal marked Won in the Pipeline", color: "var(--color-success)" },
          ]}
        />
      )}

      {ask && (
        <Modal
          title="Ask the customer for more"
          sub="They will see this message in their app and by email."
          onClose={() => setAsk(false)}
          footer={<><Btn kind="outline" onClick={() => setAsk(false)}>Cancel</Btn><Btn icon={<Upload size={14} />} onClick={() => { setAsk(false); show("Request sent to " + c.contact) }}>Send Request</Btn></>}
        >
          <div className="flex flex-col gap-3">
            <div className="flex items-start gap-2 rounded-xl bg-warning-bg p-3 text-sm text-shade-92400e"><ShieldAlert size={16} className="mt-0.5 shrink-0" />The account stays in "Verifying" until the new papers pass.</div>
            <textarea defaultValue={c.kyc === "Needs Review" ? "Please retake the selfie in good light, without glasses, holding your ID next to your face." : "Please upload a company registration extract dated within the last 3 months."} className="h-28 w-full rounded-xl border border-border p-3 text-sm outline-none focus:border-brand" />
          </div>
        </Modal>
      )}
      {termsOpen && (
        <Modal title="Payment terms" sub="What this customer may choose when booking a delivery." onClose={() => setTermsOpen(false)}
          footer={<><Btn kind="outline" onClick={() => setTermsOpen(false)}>Cancel</Btn><Btn onClick={() => { setTerms(draftTerms); setTermsOpen(false); addLog(`Changed payment terms: ${draftTerms.allowed.join(", ")} · credit limit ${draftTerms.limit}`); show("Payment terms saved. Saved in History.") }}>Save</Btn></>}>
          <div className="flex flex-col gap-3">
            {["On delivery", "30 days", "60 days"].map((o) => (
              <label key={o} className="flex items-center gap-3 rounded-lg border border-border px-3 py-2.5 text-sm text-heading">
                <input type="checkbox" checked={draftTerms.allowed.includes(o)} onChange={(e) => setDraftTerms({ ...draftTerms, allowed: e.target.checked ? [...draftTerms.allowed, o] : draftTerms.allowed.filter((x) => x !== o) })} />
                {o}
              </label>
            ))}
            <Field label="Credit limit"><input className={inputCls} value={draftTerms.limit} onChange={(e) => setDraftTerms({ ...draftTerms, limit: e.target.value })} /></Field>
          </div>
        </Modal>
      )}
      {toast}
    </DetailShell>
  )
}
