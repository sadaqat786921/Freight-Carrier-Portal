import { useState } from "react"
import { useNavigate, useParams, useSearchParams } from "react-router"
import { Banknote, Camera, Check, CheckCircle2, Download, FileText, Landmark, Mail, PauseCircle, RefreshCw, ShieldCheck, Wallet, XCircle } from "lucide-react"
import Text from "@/components/ui/Text"
import { AIBox, Btn, DetailShell, Field, KV, Modal, Panel, Status, Timeline, inputCls, useToast } from "@/phase2/ui"
import { carriers, deliveries } from "@/phase2/data"
import { afterApproval, amountOf, eur, feeOf, financeStore, invoiceStore, now, payoutStore } from "@/phase2/store"
import { useAppSelector } from "@/hooks/store"

const SECOND_APPROVAL_FROM = 2000

export default function PaymentDetail() {
  const { kind, id } = useParams()
  return kind === "invoice" ? <InvoicePage key={id} /> : <PayoutPage key={id} />
}

function PayoutPage() {
  const { id } = useParams()
  const go = useNavigate()
  const list = payoutStore.use()
  const p = list.find((x) => x.id === id)
  const viewAs = useAppSelector((s) => s.ui.viewAs)
  const me = viewAs === "Admin" ? "Albert Flores" : "David Klein"
  const [params] = useSearchParams()
  const [tab, setTab] = useState(params.get("tab") || "check")
  const [hold, setHold] = useState(false)
  const [fund, setFund] = useState<"" | "EXTRIA" | "Transcash">("")
  const fin = financeStore.use()
  const [reason, setReason] = useState("Proof of delivery is missing")
  const [toast, show] = useToast()
  if (!p) return <NotFound onBack={() => go("/payments")} />

  const carrier = carriers.find((c) => c.company === p.carrier)
  const delivery = deliveries.find((d) => d.ref === p.delivery)
  const approvals = p.approvals || []
  const needsTwo = amountOf(p.amount) >= SECOND_APPROVAL_FROM
  const update = (patch: Partial<typeof p>, text: string) =>
    payoutStore.set((all) => all.map((x) => (x.id === p.id ? { ...x, ...patch, history: [{ when: `Today ${now()}`, who: me, text }, ...(x.history || [])] } : x)))

  const checks: [string, boolean, string][] = [
    ["Proof of delivery: photo, signature and name", p.proof, p.proof ? "Received from the driver app" : "Signature is missing"],
    ["Carrier invoice received", p.invoice, p.invoice ? "Linked to the delivery automatically" : "Not uploaded yet"],
    ["Amount matches the agreed price", true, `${p.amount} agreed when the carrier accepted the job`],
    ["Bank details checked", p.status !== "Failed", p.status === "Failed" ? "Bank rejected the account number" : "IBAN verified by the payment provider"],
  ]
  const allOk = checks.every((c) => c[1])

  const approve = () => {
    if (needsTwo && approvals.length === 0) {
      update({ approvals: [me] }, `First approval for ${p.amount}. Waiting for a second approver`)
      show("First approval saved. A second person must approve amounts of €2,000 or more.")
      return
    }
    const next = afterApproval(p)
    const text = next.status === "Paid" ? "Customer has already paid, so the carrier is paid now with no fee"
      : next.status === "Choose Funding" ? "Carrier wants to be paid now. Choose: EXTRIA balance or Transcash"
      : `Carrier chose to wait. Full amount is paid on ${p.customerDue}`
    update({ ...next, approvals: [...approvals, me] }, `Approved ${p.amount}. ${text}`)
    show(next.status === "Choose Funding" ? "Approved. Now choose who pays the carrier early." : next.status === "Paid" ? "Approved. The payment provider is sending the money." : `Approved. Payment planned for ${p.customerDue}.`)
    if (next.status === "Choose Funding") setTab("pay")
  }

  return (
    <DetailShell
      backLabel="Payments"
      onBack={() => go("/payments")}
      crumb={`Payout · ${p.delivery}`}
      status={<Status value={p.status} />}
      tabs={[["check", "Check & Approve"], ["pay", "How It’s Paid"], ["proof", "Proof & Invoice"], ["history", "History"]]}
      tab={tab}
      setTab={setTab}
      actions={
        <>
          {p.status === "Ready to Approve" && (
            <>
              <Btn kind="danger" icon={<PauseCircle size={14} />} onClick={() => setHold(true)}>Put On Hold</Btn>
              <Btn kind="success" disabled={!allOk || approvals.includes(me)} onClick={approve}>
                {needsTwo && approvals.length === 0 ? `Approve ${p.amount} (1 of 2)` : needsTwo ? `Second Approval · ${p.amount}` : `Approve ${p.amount}`}
              </Btn>
            </>
          )}
          {p.status === "On Hold" && <Btn onClick={() => { update({ status: "Ready to Approve", reason: undefined }, "Released from hold"); show("Released from hold") }}>Release Hold</Btn>}
          {p.status === "Failed" && <Btn icon={<RefreshCw size={14} />} onClick={() => { update({ status: "Paid" }, "Carrier updated bank details. Payment sent again"); show("Payment sent again") }}>Retry Payment</Btn>}
          {p.status === "Choose Funding" && (
            <>
              <Btn kind="outline" icon={<Landmark size={14} />} onClick={() => setFund("Transcash")}>Finance with Transcash</Btn>
              <Btn kind="success" icon={<Wallet size={14} />} onClick={() => setFund("EXTRIA")}>Pay from EXTRIA Balance</Btn>
            </>
          )}
          {p.status === "With Transcash" && p.tc === "Sent" && <Btn onClick={() => { update({ tc: "Offer", fee: 2.5 }, "Transcash sent a financing offer: fee 2.5%"); show("Transcash offer received: fee 2.5%") }}>Check Transcash Offer</Btn>}
          {p.status === "With Transcash" && p.tc === "Offer" && (
            <>
              <Btn kind="outline" onClick={() => { update({ status: "Choose Funding", funding: undefined, tc: undefined, fee: fin.extriaFee }, "Rejected the Transcash offer. Back to choose who pays"); show("Offer rejected. Choose again.") }}>Reject Offer</Btn>
              <Btn kind="success" onClick={() => { update({ status: "Paid Early", tc: "Funded" }, `Accepted the Transcash offer. Transcash paid the carrier ${eur(amountOf(p.amount) - feeOf(p))}`); show("Offer accepted. Transcash pays the carrier now.") }}>Accept Offer ({p.fee}%)</Btn>
            </>
          )}
          {p.status === "Paid Early" && (
            <Btn kind="success" icon={<Banknote size={14} />} onClick={() => {
              const tcPart = p.funding === "Transcash"
              update({ status: "Paid", customerPaid: true, tc: tcPart ? "Repaid" : p.tc }, tcPart ? `Customer paid. ${p.amount} sent back to Transcash` : `Customer paid. ${eur(feeOf(p))} fee kept by EXTRIA`)
              if (!tcPart) financeStore.set((f) => ({ ...f, extriaBalance: f.extriaBalance + amountOf(p.amount) }))
              show(tcPart ? "Customer paid. Transcash repaid." : "Customer paid. Money back in the EXTRIA balance.")
            }}>Customer Paid</Btn>
          )}
          {p.status === "Scheduled" && <Btn kind="success" icon={<Banknote size={14} />} onClick={() => { update({ status: "Paid", customerPaid: true, funding: "Standard" }, `Customer paid. Full ${p.amount} sent to the carrier`); show("Customer paid. Carrier paid in full.") }}>Customer Paid · Pay Carrier</Btn>}
        </>
      }
      header={
        <div className="flex items-center gap-5">
          <div className="flex-1">
            <Text className="text-sm text-muted">Payout to</Text>
            <button className="text-xl font-bold text-heading hover:text-brand" onClick={() => carrier && go(`/carriers/${carrier.id}`)}>{p.carrier}</button>
            <Text className="mt-1 text-sm text-muted">
              For{" "}
              <button className="font-semibold text-brand hover:underline" onClick={() => delivery && go(`/deliveries/${delivery.id}`)}>{p.delivery}</button>
              {" "}· {p.customer} · {p.date}
            </Text>
          </div>
          <div className="rounded-xl bg-shade-eff6ff px-6 py-3 text-center">
            <Text className="text-2xl font-extrabold text-brand">{p.amount}</Text>
            <Text className="text-xs font-semibold text-muted">Amount</Text>
          </div>
        </div>
      }
    >
      {tab === "check" && (
        <div className="grid grid-cols-3 gap-5">
          <div className="col-span-2 flex flex-col gap-2">
            {p.reason && (
              <div className="mb-2 flex items-center gap-3 rounded-xl border border-shade-fecaca bg-danger-bg px-4 py-3 text-sm font-semibold text-danger">
                <XCircle size={18} /> {p.reason}
              </div>
            )}
            {checks.map(([k, ok, sub]) => (
              <div key={k} className="flex items-center gap-4 rounded-xl border border-border px-4 py-3.5">
                {ok ? <CheckCircle2 size={20} className="text-success" /> : <XCircle size={20} className="text-danger" />}
                <div className="flex-1">
                  <Text className="text-sm font-semibold text-heading">{k}</Text>
                  <Text className="text-xs text-muted">{sub}</Text>
                </div>
              </div>
            ))}
          </div>
          <div className="flex flex-col gap-5">
            <Panel title="Approvals" className="border border-border shadow-none!">
              <Text className="text-sm text-muted">{needsTwo ? "Amounts of €2,000 or more need two different people." : "One approval is enough for this amount."}</Text>
              <div className="mt-3 flex flex-col gap-2">
                {Array.from({ length: needsTwo ? 2 : 1 }, (_, i) => (
                  <div key={i} className="flex items-center gap-3 rounded-lg bg-surface px-3 py-2 text-sm">
                    <ShieldCheck size={16} className={approvals[i] ? "text-success" : "text-shade-c4c9d4"} />
                    <span className={approvals[i] ? "font-semibold text-heading" : "text-muted"}>{approvals[i] || (p.status === "Paid" ? "Approved earlier" : `Approval ${i + 1} — waiting`)}</span>
                  </div>
                ))}
              </div>
              {needsTwo && approvals.length === 1 && approvals[0] === me && (
                <Text className="mt-3 text-xs text-shade-b45309">Tip: switch to Finance in “View as role” to give the second approval.</Text>
              )}
            </Panel>
            <AIBox title="AI check">{allOk ? "Everything matches: proof, invoice and price. Safe to approve." : "Do not pay yet. Something is missing — see the red lines."}</AIBox>
          </div>
        </div>
      )}

      {tab === "pay" && <PayPlan p={p} />}

      {tab === "proof" && (
        <div className="grid grid-cols-3 gap-5">
          <div className="flex h-52 flex-col items-center justify-center gap-2 rounded-2xl bg-neutral-bg text-muted"><Camera size={28} /><Text className="text-xs">Delivery photo</Text></div>
          <div className="flex h-52 items-center justify-center rounded-2xl border border-border text-3xl text-heading" style={{ fontFamily: "cursive" }}>{p.proof ? "J. Puig" : <span className="text-sm text-danger">No signature</span>}</div>
          <Panel title="Carrier invoice" className="border border-border shadow-none!">
            <KV cols={1} items={[["Invoice", p.invoice ? "Received" : "Missing"], ["Amount", p.amount], ["Delivery", p.delivery]]} />
            <Btn kind="outline" className="mt-4" icon={<FileText size={14} />} onClick={() => show("Invoice opened")}>Open Invoice</Btn>
          </Panel>
        </div>
      )}

      {tab === "history" && (
        <Timeline items={[
          ...(p.history || []),
          { when: p.date, who: "AI Helper", text: "Created the payout after the driver uploaded proof of delivery", color: "var(--color-brand)" },
        ]} />
      )}

      {fund && (
        <Modal
          title={fund === "EXTRIA" ? "Pay the carrier from the EXTRIA balance" : "Finance this payout with Transcash"}
          sub={fund === "EXTRIA" ? "EXTRIA pays now and keeps the fee. The customer’s payment comes back to the EXTRIA balance." : "Transcash pays the carrier now and keeps its fee. The customer’s payment repays Transcash."}
          onClose={() => setFund("")}
          footer={<><Btn kind="outline" onClick={() => setFund("")}>Cancel</Btn><Btn kind="success" onClick={() => {
            if (fund === "EXTRIA") {
              const net = amountOf(p.amount) - (amountOf(p.amount) * fin.extriaFee) / 100
              update({ status: "Paid Early", funding: "EXTRIA", fee: fin.extriaFee }, `Paid the carrier ${eur(net)} from the EXTRIA balance. Fee ${fin.extriaFee}% kept by EXTRIA`)
              financeStore.set((f) => ({ ...f, extriaBalance: f.extriaBalance - net }))
              show("Paid from the EXTRIA balance. Saved in History.")
            } else {
              update({ status: "With Transcash", funding: "Transcash", tc: "Sent" }, "Sent the invoice and proof of delivery to Transcash")
              show("Sent to Transcash. Their offer appears here.")
            }
            setFund("")
          }}>Confirm</Btn></>}>
          <KV cols={1} items={fund === "EXTRIA" ? [
            ["Carrier amount", p.amount],
            [`Fee (${fin.extriaFee}%) kept by EXTRIA`, eur((amountOf(p.amount) * fin.extriaFee) / 100)],
            ["Carrier receives now", eur(amountOf(p.amount) - (amountOf(p.amount) * fin.extriaFee) / 100)],
            ["EXTRIA balance after", eur(fin.extriaBalance - (amountOf(p.amount) - (amountOf(p.amount) * fin.extriaFee) / 100))],
            ["Customer pays EXTRIA", `${p.terms} · due ${p.customerDue}`],
          ] : [
            ["Carrier amount", p.amount],
            ["Sent to Transcash", "Invoice + proof of delivery + customer due date"],
            ["Fee", "Transcash sends an offer (for example 2.5%). You accept or reject it"],
            ["Customer pays", `${p.terms} · due ${p.customerDue} → repays Transcash`],
          ]} />
        </Modal>
      )}

      {hold && (
        <Modal title="Put this payout on hold" sub="The carrier sees the reason in their app and can reply." onClose={() => setHold(false)}
          footer={<><Btn kind="outline" onClick={() => setHold(false)}>Cancel</Btn><Btn kind="danger" onClick={() => { update({ status: "On Hold", reason }, `Put on hold: ${reason}`); setHold(false); show("On hold. The carrier sees the reason.") }}>Put On Hold</Btn></>}>
          <Field label="Reason">
            <select className={inputCls} value={reason} onChange={(e) => setReason(e.target.value)}>
              <option>Proof of delivery is missing</option>
              <option>Customer has opened a dispute</option>
              <option>Invoice amount does not match</option>
              <option>Waiting for damaged-goods report</option>
            </select>
          </Field>
        </Modal>
      )}
      {toast}
    </DetailShell>
  )
}

/** The money plan for one payout: customer side, carrier choice, who pays early, and every step. */
function PayPlan({ p }: { p: ReturnType<typeof payoutStore.get>[number] }) {
  const fee = feeOf(p)
  const net = amountOf(p.amount) - fee
  const early = p.wants === "Pay now" && !(p.funding === "Standard")
  const steps: [string, string, boolean][] = [
    ["Delivered", p.date, true],
    ["Checked and approved", (p.approvals || []).join(", ") || "Waiting", !["Ready to Approve", "On Hold"].includes(p.status)],
    ["Carrier choice", p.wants === "Pay now" ? "Pay me now" : p.wants === "Wait" ? `Wait until ${p.customerDue}` : "Not chosen yet", p.wants !== "Not chosen yet"],
    ...(early ? [["Who pays early", p.funding === "EXTRIA" ? "EXTRIA balance" : p.funding === "Transcash" ? (p.tc === "Sent" ? "Transcash · waiting for offer" : p.tc === "Offer" ? `Transcash · offer ${p.fee}%` : "Transcash") : "Finance decides", !!p.funding && p.tc !== "Sent" && p.tc !== "Offer"] as [string, string, boolean]] : []),
    ["Carrier paid", ["Paid Early", "Paid"].includes(p.status) ? eur(p.status === "Paid" && !early ? amountOf(p.amount) : net) : "Not yet", ["Paid Early", "Paid"].includes(p.status)],
    ["Customer paid", p.customerPaid ? "Received" : `Due ${p.customerDue}`, p.customerPaid],
    ...(p.funding === "Transcash" ? [["Transcash repaid", p.tc === "Repaid" ? "Done" : "When the customer pays", p.tc === "Repaid"] as [string, string, boolean]] : []),
  ]
  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-start gap-0 rounded-2xl border border-border p-5">
        {steps.map(([t, sub, done], i) => (
          <div key={t} className="flex flex-1 flex-col items-center text-center">
            <div className="flex w-full items-center">
              <div className={`h-0.5 flex-1 ${i === 0 ? "opacity-0" : done ? "bg-success" : "bg-border"}`} />
              <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold ${done ? "bg-success text-white" : "border-2 border-border bg-white text-muted"}`}>{done ? <Check size={15} /> : i + 1}</div>
              <div className={`h-0.5 flex-1 ${i === steps.length - 1 ? "opacity-0" : steps[i + 1][2] ? "bg-success" : "bg-border"}`} />
            </div>
            <Text className="mt-2 px-1 text-xs font-bold text-heading">{t}</Text>
            <Text className="px-1 text-xs text-muted">{sub}</Text>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-3 gap-5">
        <Panel title="Customer" className="border border-border shadow-none!">
          <KV cols={1} items={[["Customer", p.customer], ["Chose to pay", p.terms], ["Due date", p.customerDue], ["Status", <Status value={p.customerPaid ? "Paid" : "Waiting"} />]]} />
        </Panel>
        <Panel title="Carrier" className="border border-border shadow-none!">
          <KV cols={1} items={[["Carrier", p.carrier], ["Chose", p.wants === "Pay now" ? "Pay me now" : p.wants], ["Amount", p.amount], ["Fee", p.fee && early ? `${p.fee}% · ${eur(fee)}` : "No fee"], ["Carrier receives", eur(early ? net : amountOf(p.amount))]]} />
        </Panel>
        <Panel title="EXTRIA" className="border border-border shadow-none!">
          <KV cols={1} items={[
            ["Paid by", p.funding === "EXTRIA" ? "EXTRIA balance" : p.funding === "Transcash" ? "Transcash" : p.funding === "Standard" ? "Standard payment" : "Not decided"],
            ["Fee goes to", p.funding === "EXTRIA" ? "EXTRIA" : p.funding === "Transcash" ? "Transcash" : "—"],
            ["Owed to Transcash", p.funding === "Transcash" && p.tc !== "Repaid" ? p.amount : "—"],
          ]} />
          <Text className="mt-3 text-xs text-muted">{p.status === "Choose Funding" ? "Choose at the top: EXTRIA balance or Transcash." : "Every step is saved in History."}</Text>
        </Panel>
      </div>
    </div>
  )
}

function InvoicePage() {
  const { id } = useParams()
  const go = useNavigate()
  const list = invoiceStore.use()
  const inv = list.find((x) => x.id === id)
  const [tab, setTab] = useState("invoice")
  const [toast, show] = useToast()
  if (!inv) return <NotFound onBack={() => go("/payments")} />
  const set = (patch: Partial<typeof inv>) => invoiceStore.set((all) => all.map((x) => (x.id === inv.id ? { ...x, ...patch } : x)))
  return (
    <DetailShell
      backLabel="Payments"
      onBack={() => go("/payments")}
      crumb={inv.no}
      status={<Status value={inv.status} />}
      tabs={[["invoice", "Invoice"], ["history", "History"]]}
      tab={tab}
      setTab={setTab}
      actions={
        <>
          <Btn kind="outline" icon={<Download size={14} />} onClick={() => show(`${inv.no}.pdf downloaded`)}>Download PDF</Btn>
          {inv.status === "Overdue" && <Btn icon={<Mail size={14} />} onClick={() => { set({ reminders: inv.reminders + 1 }); show(`Reminder sent to ${inv.party}`) }}>Send Reminder</Btn>}
          {(inv.status === "Overdue" || inv.status === "Sent") && <Btn kind="success" onClick={() => { set({ status: "Paid" }); show("Marked as paid. Matched with the bank.") }}>Mark as Paid</Btn>}
        </>
      }
      header={
        <div className="flex items-center gap-5">
          <div className="flex-1">
            <Text className="text-sm text-muted">{inv.kind} invoice</Text>
            <Text as="h2" className="text-xl font-bold text-heading">{inv.party}</Text>
            <Text className="mt-1 text-sm text-muted">Due {inv.due}{inv.reminders ? ` · ${inv.reminders} reminder${inv.reminders > 1 ? "s" : ""} sent today` : ""}</Text>
          </div>
          <div className="rounded-xl bg-shade-eff6ff px-6 py-3 text-center">
            <Text className="text-2xl font-extrabold text-brand">{inv.amount}</Text>
            <Text className="text-xs font-semibold text-muted">Total</Text>
          </div>
        </div>
      }
    >
      {tab === "invoice" && (
        <div className="mx-auto max-w-2xl rounded-2xl border border-border p-8">
          <div className="flex justify-between">
            <div><Text className="text-lg font-extrabold text-heading">EXTRIA</Text><Text className="text-xs text-muted">Calle de Alcalá 21, Madrid</Text></div>
            <div className="text-right"><Text className="font-bold text-heading">{inv.no}</Text><Text className="text-xs text-muted">Due {inv.due}</Text></div>
          </div>
          <div className="mt-8 flex flex-col divide-y divide-neutral-bg text-sm">
            {[["Transport services · November 2026", inv.amount], ["VAT (included)", "—"]].map(([k, v]) => (
              <div key={k} className="flex justify-between py-3"><span className="text-body">{k}</span><b className="text-heading">{v}</b></div>
            ))}
            <div className="flex justify-between py-3 text-base"><b>Total</b><b>{inv.amount}</b></div>
          </div>
        </div>
      )}
      {tab === "history" && (
        <Timeline items={[
          ...(inv.status === "Paid" ? [{ when: "Today", who: "Finance", text: "Marked as paid" }] : []),
          ...Array.from({ length: inv.reminders }, () => ({ when: "Today", who: "Finance", text: "Sent a payment reminder" })),
          { when: "Created", who: "AI Helper", text: "Invoice created and linked to the deliveries", color: "var(--color-brand)" },
        ]} />
      )}
      {toast}
    </DetailShell>
  )
}

function NotFound({ onBack }: { onBack: () => void }) {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 text-center">
      <Text className="text-lg font-bold text-heading">Not found</Text>
      <Btn onClick={onBack}>Back to Payments</Btn>
    </div>
  )
}
