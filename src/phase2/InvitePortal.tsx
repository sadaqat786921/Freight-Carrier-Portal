import { useState } from "react"
import { useNavigate } from "react-router"
import { CheckCircle2, Send } from "lucide-react"
import Text from "@/components/ui/Text"
import { Btn, Field, Modal, inputCls } from "@/phase2/ui"

/** "Invite to Customer Portal" / "Invite to Carrier Portal" button + modal, used in the Pipeline. */
export default function InvitePortal({
  kind,
  company,
  contact,
  email,
  compact = false,
}: {
  kind: "customer" | "carrier"
  company: string
  contact: string
  email: string
  compact?: boolean
}) {
  const go = useNavigate()
  const [open, setOpen] = useState(false)
  const [sent, setSent] = useState(false)
  const label = kind === "customer" ? "Invite to Customer Portal" : "Invite to Carrier Portal"
  const steps =
    kind === "customer"
      ? ["Set a password on the website or mobile app", "Confirm company details (pre-filled from this deal)", "Upload company papers and pass the ID check (KYC / KYB)", "Book deliveries once verified"]
      : ["Set a password on the website or mobile app", "Check company details (pre-filled from the onboarding form)", "Upload licence, insurance and pass the ID check (KYC / KYB)", "Add vans, drivers and a dispatcher login"]
  return (
    <>
      <Btn kind={sent ? "outline" : "primary"} icon={sent ? <CheckCircle2 size={14} /> : <Send size={14} />} onClick={() => setOpen(true)} className={compact ? "h-8 px-3 text-xs" : ""}>
        {sent ? "Invitation Sent" : label}
      </Btn>
      {open && (
        <Modal
          title={sent ? "Invitation sent" : label}
          sub={company}
          onClose={() => setOpen(false)}
          footer={
            sent ? (
              <>
                <Btn kind="outline" onClick={() => setOpen(false)}>Close</Btn>
                <Btn onClick={() => go(kind === "customer" ? "/customers/c4" : "/carriers/k4")}>Open in {kind === "customer" ? "Customers" : "Carriers"}</Btn>
              </>
            ) : (
              <>
                <Btn kind="outline" onClick={() => setOpen(false)}>Cancel</Btn>
                <Btn icon={<Send size={14} />} onClick={() => setSent(true)}>Send Invitation</Btn>
              </>
            )
          }
        >
          {sent ? (
            <div className="flex flex-col items-center gap-3 py-2 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-success-bg text-success"><CheckCircle2 size={28} /></div>
              <Text className="text-sm text-body">
                {contact} got an email with a secure link. {company} now appears in <b>{kind === "customer" ? "Customers" : "Carriers"}</b> as <b>Invited</b>. You can resend the link from there.
              </Text>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              <div className="grid grid-cols-2 gap-3">
                <Field label="Send to"><input className={inputCls} defaultValue={contact} /></Field>
                <Field label="Email"><input className={inputCls} defaultValue={email} /></Field>
              </div>
              <div className="rounded-xl bg-surface p-4">
                <Text className="mb-2 text-[11px] font-bold uppercase tracking-wide text-muted">What they will do</Text>
                <ol className="flex flex-col gap-1.5 text-sm text-body">
                  {steps.map((s, i) => (
                    <li key={s} className="flex gap-2"><span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand text-[11px] font-bold text-white">{i + 1}</span>{s}</li>
                  ))}
                </ol>
              </div>
              <Text className="text-xs text-muted">The link works on the website and the mobile app, and expires after 7 days.</Text>
            </div>
          )}
        </Modal>
      )}
    </>
  )
}
