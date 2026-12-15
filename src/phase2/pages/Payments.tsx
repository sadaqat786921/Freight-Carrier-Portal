import { useState } from "react"
import { useNavigate } from "react-router"
import { amountOf, eur, feeOf, financeStore, invoiceStore, payoutStore } from "@/phase2/store"
import { carriers } from "@/phase2/data"
import { Banknote, CheckCircle2, Clock3, Download, Landmark, RefreshCw, Wallet } from "lucide-react"
import Text from "@/components/ui/Text"
import Tabs from "@/components/ui/Tabs"
import TabsList from "@/components/ui/TabsList"
import TabsTrigger from "@/components/ui/TabsTrigger"
import { AIBox, Btn, DataTable, Field, Modal, inputCls, Page, PageHead, Panel, Row, Stat, Status, Td, Toggle, TwoLine, useToast } from "@/phase2/ui"
import { bonuses as bonusSeed } from "@/phase2/data"

/** Who paid the carrier, in plain words. */
export function paidBy(p: { funding?: string; tc?: string; status: string }) {
  if (p.funding === "EXTRIA") return "EXTRIA balance"
  if (p.funding === "Transcash") return p.tc === "Repaid" ? "Transcash · repaid" : p.tc === "Funded" ? "Transcash" : "Transcash · offer"
  if (p.funding === "Standard") return "Standard"
  return "—"
}

export default function Payments() {
  const [tab, setTab] = useState("payouts")
  const go = useNavigate()
  const list = payoutStore.use()
  const invoices = invoiceStore.use()
  const fin = financeStore.use()
  const [bonuses, setBonuses] = useState(bonusSeed)
  const [toast, show] = useToast()
  const [disputes, setDisputes] = useState([
    { id: "q1", ref: "EX-24011", who: "Andalucía Olive Co.", against: "Pyrenees Freight", amount: 1890, issue: "2 tins damaged on arrival (photos in proof of delivery)", ask: "Credit note €120", status: "Open", opened: "2 days ago" },
    { id: "q2", ref: "EX-23977", who: "Lyon Rapide Transport", against: "EXTRIA", amount: 1240, issue: "Waiting time at pickup (2 h) not paid", ask: "Extra €80", status: "Open", opened: "Today" },
    { id: "q3", ref: "EX-23950", who: "Iberia Pharma Labs", against: "Iberia Express Cargo", amount: 2310, issue: "Delivered 3 hours late", ask: "Credit note €150", status: "Credit Note Sent", opened: "Last week" },
  ])
  const [settle, setSettle] = useState<{ id: string; amount: string; text: string } | null>(null)
  const [banks, setBanks] = useState([
    { id: "b1", carrier: "TransEuropa Logistics", by: "Marc Vidal (owner)", old: "ES76 •••• 4410 · CaixaBank", now: "ES12 •••• 9032 · BBVA", owner: "TransEuropa Logistics SL", match: true, when: "Today 09:14", status: "Waiting" },
    { id: "b2", carrier: "Pyrenees Freight", by: "Unknown user (new login)", old: "ES44 •••• 1187 · Sabadell", now: "LT90 •••• 5521 · Revolut", owner: "E. Sanz", match: false, when: "Yesterday 22:40", status: "Waiting" },
  ])
  const set = (id: string, status: string, reason?: string) => payoutStore.set((all) => all.map((p) => (p.id === id ? { ...p, status, reason } : p)))
  const ready = list.filter((p) => p.status === "Ready to Approve")
  const choose = list.filter((p) => p.status === "Choose Funding" || (p.status === "With Transcash" && p.tc === "Offer"))
  const hold = list.filter((p) => p.status === "On Hold" || p.status === "Failed")
  const owedTC = list.filter((p) => p.funding === "Transcash" && p.tc === "Funded").reduce((a, p) => a + amountOf(p.amount), 0)
  const early = list.filter((p) => p.wants === "Pay now")
  return (
    <Page>
      <PageHead title="Payments" sub="Carrier payouts, early pay with Transcash, invoices and Branding Partner bonuses. Every step is saved in History." right={<Btn kind="outline" icon={<Download size={14} />} onClick={() => show("Export ready: payments_dec_2026.xlsx")}>Export</Btn>} />
      <div className="grid grid-cols-4 gap-4">
        <Stat label="Ready to approve" value={ready.length} sub={eur(ready.reduce((a, p) => a + amountOf(p.amount), 0)) + " in total"} subColor="var(--color-brand)" onClick={() => setTab("payouts")} />
        <Stat label="Need a funding decision" value={choose.length} sub="Carrier wants to be paid now" subColor="var(--color-shade-d97706)" onClick={() => setTab("funding")} />
        <Stat label="Owed to Transcash" value={eur(owedTC)} sub="Repaid when customers pay" subColor="var(--color-purple)" onClick={() => setTab("funding")} />
        <Stat label="Overdue customer invoices" value={invoices.filter((i) => i.status === "Overdue").length} sub="€12,410" subColor="var(--color-danger)" onClick={() => setTab("invoices")} />
      </div>
      <Tabs value={tab} onValueChange={setTab}>
        <TabsList>
          <TabsTrigger value="payouts">Carrier Payouts</TabsTrigger>
          <TabsTrigger value="funding">Early Pay &amp; Transcash ({choose.length})</TabsTrigger>
          <TabsTrigger value="invoices">Invoices</TabsTrigger>
          <TabsTrigger value="bonus">Partner Bonuses</TabsTrigger>
          <TabsTrigger value="hold">On Hold ({hold.length})</TabsTrigger>
          <TabsTrigger value="disputes">Disputes &amp; Credit Notes ({disputes.filter((x) => x.status === "Open").length})</TabsTrigger>
          <TabsTrigger value="bank">Bank Detail Changes ({banks.filter((x) => x.status === "Waiting").length})</TabsTrigger>
          <TabsTrigger value="check">Check &amp; Export</TabsTrigger>
        </TabsList>
      </Tabs>

      {tab === "payouts" && (
        <DataTable head={["Carrier", "Delivery", "Amount", "Carrier wants", "Customer pays", "Paid by", "Status", ""]}>
          {list.map((p) => (
            <Row key={p.id} onClick={() => go(`/payments/payout/${p.id}`)}>
              <Td><TwoLine top={p.carrier} bottom={p.date} /></Td>
              <Td><TwoLine top={p.delivery} bottom={p.customer} /></Td>
              <Td className="font-bold text-heading">{p.amount}</Td>
              <Td>{p.wants === "Pay now" ? <TwoLine top={<span className="font-semibold text-heading">Pay now</span>} bottom={p.fee ? `Fee ${p.fee}% · ${eur(feeOf(p))}` : "No fee"} /> : <TwoLine top="Wait" bottom={`Full amount on ${p.customerDue}`} />}</Td>
              <Td>{p.customerPaid ? <span className="inline-flex items-center gap-1 font-semibold text-success"><CheckCircle2 size={15} /> Paid</span> : <TwoLine top={p.terms} bottom={`Due ${p.customerDue}`} />}</Td>
              <Td>{paidBy(p)}</Td>
              <Td><Status value={p.status} /></Td>
              <Td>
                {p.status === "Ready to Approve" && <Btn onClick={() => go(`/payments/payout/${p.id}`)}>Review</Btn>}
                {(p.status === "Choose Funding" || (p.status === "With Transcash" && p.tc === "Offer")) && <Btn kind="soft" onClick={() => go(`/payments/payout/${p.id}?tab=pay`)}>Decide</Btn>}
              </Td>
            </Row>
          ))}
        </DataTable>
      )}

      {tab === "funding" && (
        <div className="flex flex-col gap-5">
          <div className="grid grid-cols-4 gap-3">
            {[
              [<Banknote size={18} />, "1. Customer", "Chooses when they pay: on delivery, 30 or 60 days."],
              [<Clock3 size={18} />, "2. Carrier", "After delivery chooses: paid now (small fee) or wait for the full amount."],
              [<Wallet size={18} />, "3. EXTRIA decides", "Pay from EXTRIA balance (we keep the fee) or finance with Transcash."],
              [<Landmark size={18} />, "4. Customer pays", "If Transcash paid early, the customer’s money repays Transcash."],
            ].map(([icon, t, d]) => (
              <div key={t as string} className="rounded-xl border border-border bg-white p-4">
                <div className="flex items-center gap-2 text-brand">{icon}<Text className="text-sm font-bold text-heading">{t}</Text></div>
                <Text className="mt-1.5 text-xs leading-relaxed text-muted">{d}</Text>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-3 gap-5">
            <Panel title="EXTRIA balance for early pay">
              <Text className="text-3xl font-extrabold text-heading">{eur(fin.extriaBalance)}</Text>
              <Text className="mt-1 text-sm text-muted">Available now. EXTRIA keeps the {fin.extriaFee}% fee when it pays early.</Text>
            </Panel>
            <Panel title="Transcash">
              <div className="flex items-center gap-2"><Status value={fin.transcash} /><Text className="text-sm text-muted">Invoice financing partner</Text></div>
              <Text className="mt-2 text-sm text-muted">Owed now: <b className="text-heading">{eur(owedTC)}</b>. Transcash keeps its fee from the carrier’s amount.</Text>
            </Panel>
            <Panel title="Rule">
              <div className="flex items-center justify-between gap-3">
                <Text className="text-sm text-heading">Use EXTRIA balance first when it is above {eur(fin.autoRuleMin)}</Text>
                <Toggle on={fin.autoRule} onChange={(v) => { financeStore.set((f) => ({ ...f, autoRule: v })); show(v ? "Rule on: EXTRIA balance is suggested first. Saved in History." : "Rule off: Finance decides each time. Saved in History.") }} />
              </div>
              <Text className="mt-2 text-xs text-muted">{fin.autoRule ? "The AI suggests the EXTRIA balance first. A person still confirms." : "Finance decides for each payout."}</Text>
            </Panel>
          </div>
          <DataTable head={["Carrier", "Delivery", "Amount", "Fee", "Customer pays", "Paid by", "Transcash", "Status"]} isEmpty={early.length === 0} empty="No early pay requests.">
            {early.map((p) => (
              <Row key={p.id} onClick={() => go(`/payments/payout/${p.id}?tab=pay`)}>
                <Td className="font-bold text-heading">{p.carrier}</Td>
                <Td><TwoLine top={p.delivery} bottom={p.customer} /></Td>
                <Td className="font-semibold">{p.amount}</Td>
                <Td>{p.fee ? `${p.fee}% · ${eur(feeOf(p))}` : "No fee"}</Td>
                <Td>{p.customerPaid ? "Paid" : <TwoLine top={p.terms} bottom={`Due ${p.customerDue}`} />}</Td>
                <Td>{paidBy(p)}</Td>
                <Td>{p.tc ? <Status value={p.tc === "Offer" ? "Offer received" : p.tc === "Funded" ? "Carrier paid" : p.tc} /> : "—"}</Td>
                <Td><Status value={p.status} /></Td>
              </Row>
            ))}
          </DataTable>
          <AIBox title="AI suggestion">{choose.length ? `${choose.length} payout${choose.length > 1 ? "s" : ""} need a decision. The EXTRIA balance (${eur(fin.extriaBalance)}) covers them, and paying from it keeps the fee with EXTRIA.` : "Nothing waiting for a decision."}</AIBox>
        </div>
      )}

      {tab === "invoices" && (
        <DataTable head={["Invoice", "Customer / Carrier", "Type", "Amount", "Due", "Status", ""]}>
          {invoices.map((i) => (
            <Row key={i.id} onClick={() => go(`/payments/invoice/${i.id}`)}>
              <Td className="font-bold text-heading">{i.no}</Td>
              <Td>{i.party}</Td>
              <Td>{i.kind}</Td>
              <Td className="font-semibold">{i.amount}</Td>
              <Td>{i.due}</Td>
              <Td><Status value={i.status} /></Td>
              <Td>{i.status === "Overdue" && <span onClick={(e) => e.stopPropagation()}><Btn kind="soft" onClick={() => { invoiceStore.set((all) => all.map((x) => (x.id === i.id ? { ...x, reminders: x.reminders + 1 } : x))); show("Reminder sent to " + i.party) }}>Send Reminder</Btn></span>}</Td>
            </Row>
          ))}
        </DataTable>
      )}

      {tab === "bonus" && (
        <>
          <AIBox title="How bonuses work">Carriers with EXTRIA branding on their vans earn €0.04 for every kilometre driven. Kilometres come from GPS, so nothing is typed by hand. Each carrier gets a monthly statement.</AIBox>
          <DataTable head={["Carrier", "Branded vans", "GPS kilometres", "Rate", "Bonus", "Month", "Status", ""]}>
            {bonuses.map((b, i) => (
              <Row key={i} onClick={() => { const c = carriers.find((x) => x.company === b.carrier); if (c) go(`/carriers/${c.id}`) }}>
                <Td className="font-bold text-heading">{b.carrier}</Td>
                <Td>{b.vans}</Td>
                <Td>{b.km.toLocaleString()} km</Td>
                <Td>{b.rate}</Td>
                <Td className="font-bold text-heading">{b.bonus}</Td>
                <Td>{b.month}</Td>
                <Td><Status value={b.status} /></Td>
                <Td>{b.status === "Ready to Approve" && <span onClick={(e) => e.stopPropagation()}><Btn onClick={() => { setBonuses(bonuses.map((x, j) => (j === i ? { ...x, status: "Approved" } : x))); show("Bonus approved. Statement sent to " + b.carrier) }}>Approve</Btn></span>}</Td>
              </Row>
            ))}
          </DataTable>
        </>
      )}

      {tab === "hold" && (
        <div className="flex flex-col gap-3">
          {hold.length === 0 && <Panel><Text className="py-6 text-center text-sm text-muted">Nothing on hold.</Text></Panel>}
          {hold.map((p) => (
            <Panel key={p.id}>
              <div className="flex items-center gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2"><button className="font-bold text-heading hover:text-brand" onClick={() => go(`/payments/payout/${p.id}`)}>{p.carrier} · {p.amount}</button><Status value={p.status} /></div>
                  <Text className="mt-1 text-sm text-muted">{p.delivery} · {p.customer}</Text>
                  <Text className="mt-2 text-sm font-semibold text-danger">{p.reason}</Text>
                </div>
                {p.status === "Failed" ? (
                  <Btn icon={<RefreshCw size={14} />} onClick={() => { set(p.id, "Paid"); show("Bank details updated by the carrier. Payment sent again.") }}>Retry Payment</Btn>
                ) : (
                  <>
                    <Btn kind="outline" onClick={() => show("Message sent to the carrier")}>Message Carrier</Btn>
                    <Btn onClick={() => { set(p.id, "Ready to Approve"); show("Released from hold") }}>Release</Btn>
                  </>
                )}
              </div>
            </Panel>
          ))}
        </div>
      )}

      {tab === "disputes" && (
        <div className="flex flex-col gap-4">
          <AIBox title="How disputes work">The AI collects the proof (photos, times, messages) and suggests an amount. A person decides. A credit note is sent to the customer, or the carrier payout is changed. Everything is saved in History.</AIBox>
          <DataTable head={["Delivery", "Raised by", "Problem", "Asking for", "Status", ""]}>
            {disputes.map((q) => (
              <Row key={q.id}>
                <Td><TwoLine top={q.ref} bottom={q.opened} /></Td>
                <Td><TwoLine top={q.who} bottom={`Against ${q.against}`} /></Td>
                <Td><span className="text-sm text-body">{q.issue}</span></Td>
                <Td><b className="text-heading">{q.ask}</b></Td>
                <Td><Status value={q.status} /></Td>
                <Td>{q.status === "Open" && <div className="flex gap-2">
                  <Btn kind="outline" onClick={() => { setDisputes(disputes.map((x) => (x.id === q.id ? { ...x, status: "Rejected" } : x))); show("Rejected. The AI explains the reason to them.") }}>Reject</Btn>
                  <Btn onClick={() => setSettle({ id: q.id, amount: q.ask.replace(/[^0-9]/g, ""), text: q.ask.startsWith("Credit") ? "Credit note to the customer" : "Extra pay to the carrier" })}>Settle</Btn>
                </div>}</Td>
              </Row>
            ))}
          </DataTable>
        </div>
      )}

      {tab === "bank" && (
        <div className="flex flex-col gap-4">
          <AIBox title="Why this check">Changed bank details are the most common payment fraud. No payout goes to a new account until a Finance person approves it. The ID-check tool compares the account owner with the company name.</AIBox>
          {banks.map((b) => (
            <Panel key={b.id}>
              <div className="flex items-start gap-5">
                <Landmark size={22} className="mt-1 text-brand" />
                <div className="flex-1">
                  <div className="flex items-center gap-2"><Text className="font-bold text-heading">{b.carrier}</Text><Status value={b.status} /></div>
                  <Text className="text-xs text-muted">Changed by {b.by} · {b.when}</Text>
                  <div className="mt-3 grid grid-cols-3 gap-3 text-sm">
                    <div className="rounded-lg bg-surface p-3"><Text className="text-xs text-muted">Old account</Text><Text className="font-semibold text-heading">{b.old}</Text></div>
                    <div className="rounded-lg bg-surface p-3"><Text className="text-xs text-muted">New account</Text><Text className="font-semibold text-heading">{b.now}</Text></div>
                    <div className={b.match ? "rounded-lg bg-success-bg p-3" : "rounded-lg bg-danger-bg p-3"}><Text className="text-xs text-muted">Account owner</Text><Text className={b.match ? "font-semibold text-shade-15803d" : "font-semibold text-danger"}>{b.owner} · {b.match ? "matches the company" : "does not match"}</Text></div>
                  </div>
                  {!b.match && <Text className="mt-2 text-sm font-semibold text-danger">Changed late at night from a new login, to a foreign account. Call the owner on the number we already have before approving.</Text>}
                </div>
                {b.status === "Waiting" && <div className="flex flex-col gap-2">
                  <Btn kind="success" onClick={() => { setBanks(banks.map((x) => (x.id === b.id ? { ...x, status: "Approved" } : x))); show("Approved. Next payouts go to the new account.") }}>Approve</Btn>
                  <Btn kind="outline" onClick={() => { setBanks(banks.map((x) => (x.id === b.id ? { ...x, status: "Rejected" } : x))); show("Rejected. The old account stays. The owner was told.") }}>Reject</Btn>
                </div>}
              </div>
            </Panel>
          ))}
        </div>
      )}

      {settle && (
        <Modal title="Settle the dispute" sub="The AI suggests this amount from the proof. You can change it." onClose={() => setSettle(null)}
          footer={<><Btn kind="outline" onClick={() => setSettle(null)}>Cancel</Btn><Btn disabled={!settle.amount} onClick={() => { setDisputes(disputes.map((x) => (x.id === settle.id ? { ...x, status: settle.text.startsWith("Credit") ? "Credit Note Sent" : "Settled" } : x))); show(settle.text.startsWith("Credit") ? `Credit note for €${settle.amount} sent` : `€${settle.amount} added to the carrier payout`); setSettle(null) }}>Confirm</Btn></>}>
          <div className="flex flex-col gap-3">
            <Field label="What happens"><input className={inputCls} value={settle.text} readOnly /></Field>
            <Field label="Amount (€)"><input className={inputCls} value={settle.amount} onChange={(e) => setSettle({ ...settle, amount: e.target.value.replace(/[^0-9]/g, "") })} /></Field>
          </div>
        </Modal>
      )}

      {tab === "check" && (
        <div className="grid grid-cols-3 gap-5">
          <Panel title="Bank match — December" className="col-span-2">
            <div className="flex flex-col gap-4">
              {[["Payments matched with the bank", 58, 62], ["Customer payments received", 41, 44], ["Transcash repayments sent", 6, 7]].map(([k, a, b]) => (
                <div key={k as string}>
                  <div className="mb-1.5 flex justify-between text-sm"><span className="font-semibold text-heading">{k}</span><span className="text-muted">{a} of {b}</span></div>
                  <div className="h-2 overflow-hidden rounded-full bg-neutral-bg"><div className="h-full rounded-full bg-brand" style={{ width: `${((a as number) / (b as number)) * 100}%` }} /></div>
                </div>
              ))}
              <Text className="text-sm text-muted">4 payments not matched yet — usually bank transfers still on their way.</Text>
            </div>
          </Panel>
          <Panel title="Export for the accountant">
            <div className="flex flex-col gap-2">
              <Btn kind="outline" icon={<Download size={14} />} onClick={() => show("payouts_dec_2026.xlsx ready")}>Excel (.xlsx)</Btn>
              <Btn kind="outline" icon={<Download size={14} />} onClick={() => show("early_pay_fees_dec_2026.xlsx ready")}>Early pay fees (.xlsx)</Btn>
              <Btn kind="outline" icon={<Download size={14} />} onClick={() => show("Sent to the accounting software")}>Send to accounting software</Btn>
            </div>
          </Panel>
        </div>
      )}

      {toast}
    </Page>
  )
}

