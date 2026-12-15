import { useState } from "react"
import { useNavigate, useParams } from "react-router"
import { BadgeCheck, FileText, Mail, Pause, Play, Plus, Star } from "lucide-react"
import { CallButton } from "@/phase2/CallBar"
import Text from "@/components/ui/Text"
import {
  AIBox, Bar, Btn, Check, DataTable, DetailShell, Field, Initials, KV, Modal, Panel, Row, Status, SubTitle, Td, Timeline, TwoLine, inputCls, useToast,
} from "@/phase2/ui"
import { carriers, deliveries, payouts, ratingsFor, slug } from "@/phase2/data"

const tabs: [string, string][] = [
  ["overview", "Overview"],
  ["kyc", "KYC / KYB"],
  ["vans", "Vans"],
  ["people", "Users & Drivers"],
  ["deliveries", "Deliveries"],
  ["card", "Report Card"],
  ["payouts", "Payouts"],
  ["documents", "Documents"],
  ["history", "History"],
]

export default function CarrierDetail() {
  const { id } = useParams()
  return <CarrierDetailPage key={id} />
}

function CarrierDetailPage() {
  const { id } = useParams()
  const go = useNavigate()
  const [c, setC] = useState(carriers.find((k) => k.id === id) || carriers[0])
  const [tab, setTab] = useState("overview")
  const [addDriver, setAddDriver] = useState(false)
  const [toast, show] = useToast()
  const verified = c.kyb === "Passed" && c.kyc === "Passed"
  const myDeliveries = deliveries.filter((d) => d.carrier === c.company)
  const myPayouts = payouts.filter((p) => p.carrier === c.company)

  return (
    <DetailShell
      backLabel="Carriers"
      onBack={() => go("/carriers")}
      crumb={c.company}
      status={<Status value={c.status} />}
      tab={tab}
      setTab={setTab}
      tabs={tabs}
      actions={
        <>
          <CallButton label={`Call ${c.owner.split(" ")[0]}`} who={c.owner} org={c.company} role="Carrier" phone="+34 9•• ••• 210" delivery="—" />
          {c.status === "Invited" && <Btn kind="outline" icon={<Mail size={14} />} onClick={() => show("Invitation sent again to " + c.ownerEmail)}>Resend Invitation</Btn>}
          {c.status === "Verifying" && (
            <Btn kind="success" icon={<BadgeCheck size={15} />} onClick={() => { setC({ ...c, kyc: "Passed", status: "Active" }); show("Carrier activated. They now appear in AI suggestions.") }}>
              Approve & Activate
            </Btn>
          )}
          {c.status === "Active" && <Btn kind="danger" icon={<Pause size={14} />} onClick={() => { setC({ ...c, status: "Paused" }); show("Carrier paused. No new offers until reactivated.") }}>Pause Carrier</Btn>}
          {c.status === "Paused" && <Btn kind="soft" icon={<Play size={14} />} onClick={() => { setC({ ...c, status: "Active" }); show("Carrier reactivated.") }}>Reactivate</Btn>}
        </>
      }
      header={
        <div className="flex items-center gap-4">
          <Initials name={c.company} size={56} />
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <Text as="h2" className="text-xl font-bold">{c.company}</Text>
              {verified && <span className="inline-flex items-center gap-1 rounded-full bg-success-bg px-2 py-0.5 text-xs font-bold text-success"><BadgeCheck size={13} /> Verified</span>}
              {c.partner && <span className="rounded-full bg-purple-bg px-2 py-0.5 text-xs font-bold text-purple">Branding Partner</span>}
            </div>
            <Text className="mt-1 text-sm text-muted">{c.location} · Serves {c.area.join(", ")} · Owner: {c.owner}</Text>
          </div>
          {[
            ["Carrier score", c.score || "New"],
            ["On-time", c.onTime ? `${c.onTime}%` : "—"],
            ["Customer rating", c.rating ? `★ ${c.rating.toFixed(1)}` : "—"],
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
            <Panel title="Company details (from the onboarding form)" className="border border-border shadow-none!">
              <KV items={[
                ["Company", c.company], ["Base", c.location], ["Service area", c.area.join(", ")],
                ["Owner", <TwoLine top={c.owner} bottom={c.ownerEmail} />], ["Carrier dispatcher", c.dispatcher || "Not added yet"], ["Fleet", `${c.vans.length} vans · ${c.drivers.length} drivers`],
                ["Transport licence", c.licenceExpiry === "—" ? "—" : `Valid until ${c.licenceExpiry}`], ["Insurance", c.insuranceExpiry === "—" ? "—" : `Valid until ${c.insuranceExpiry}`], ["Money owed", c.owed],
              ]} />
            </Panel>
            <Panel title="Active deliveries" className="border border-border shadow-none!">
              {myDeliveries.filter((d) => d.status !== "Delivered").length === 0 && <Text className="py-6 text-center text-sm text-shade-9ca3af">No active deliveries.</Text>}
              {myDeliveries.filter((d) => d.status !== "Delivered").map((d) => (
                <div key={d.id} onClick={() => go(`/deliveries/${d.id}`)} className="flex cursor-pointer items-center justify-between border-b border-neutral-bg py-3 last:border-0">
                  <TwoLine top={`${d.ref} · ${d.from} → ${d.to}`} bottom={`${d.driver || "No driver yet"} · ${d.van || ""}`} />
                  <Status value={d.status} />
                </div>
              ))}
            </Panel>
          </div>
          <div className="flex flex-col gap-5">
            <Panel title="From the Pipeline" className="border border-border shadow-none!">
              <KV cols={1} items={[["Onboarded", c.onboardedOn], ["Invitation", c.status === "Invited" ? "Sent, not opened yet" : "Accepted"]]} />
              <Btn kind="ghost" className="mt-4 px-0" onClick={() => go("/provider/pipeline")}>Open the onboarding record →</Btn>
            </Panel>
            {c.score > 0 && (
              <AIBox title="Report card summary">
                {c.problems > 5
                  ? "Problems are above the limit (9 per 100). Insurance expires soon and one van has expired papers. The carrier is paused until fixed."
                  : `Reliable on Spain–France routes. ${c.onTime}% on time, customers rate the company ★ ${c.rating.toFixed(1)}.`}
              </AIBox>
            )}
          </div>
        </div>
      )}

      {tab === "kyc" && (
        c.status === "Invited" ? (
          <div className="rounded-xl border border-dashed border-border p-10 text-center">
            <Text className="font-bold text-heading">Verification not started</Text>
            <Text className="mt-1 text-sm text-muted">The carrier has not opened the invitation yet. Their onboarding form data will be pre-filled.</Text>
          </div>
        ) : (
          <div className="flex flex-col gap-5">
            <AIBox title="ID-check tool result">
              {c.kyc === "Needs Review" ? "Company papers passed. The owner's ID photo is blurry, so the check returned 'Needs Review'. Look at the photo and approve, or ask for a new one." : "All company, licence, insurance and owner checks passed."}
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
                  <Check label="Company registration" state="Passed" sub="Uploaded at sign-up" />
                  <Check label="Transport licence" sub={`Expires ${c.licenceExpiry}`} state="Valid" />
                  <Check label="Goods-in-transit insurance" sub={`Expires ${c.insuranceExpiry}`} state={c.insuranceExpiry.includes("2026") ? "Expiring Soon" : "Valid"} />
                  <Check label="Sanctions screening" sub="EU and UN lists" state="Passed" />
                </div>
              </div>
              <div>
                <SubTitle right={<Status value={c.kyc} />}>Owner check (KYC) · {c.owner}</SubTitle>
                <div className="flex flex-col gap-2">
                  <Check label="ID document" sub="Passport" state={c.kyc === "Needs Review" ? "Needs Review" : "Passed"} />
                  <Check label="Selfie matches ID" sub="Match score 96%" state="Passed" />
                  <Check label="Politically exposed / sanctions" sub="No match" state="Passed" />
                </div>
              </div>
            </div>
          </div>
        )
      )}

      {tab === "vans" && (
        <DataTable head={["Plate", "Type", "Capacity", "Vehicle papers", "Branding", "Now"]} isEmpty={c.vans.length === 0} empty="No vans added yet.">
          {c.vans.map((v) => (
            <Row key={v.plate} onClick={() => go(`/vans/${slug(v.plate)}`)}>
              <Td className="font-bold text-heading">{v.plate}</Td>
              <Td>{v.type}</Td>
              <Td>{v.capacity}</Td>
              <Td><Status value={v.papers} /></Td>
              <Td>{v.branded ? <span className="rounded bg-purple-bg px-2 py-0.5 text-xs font-bold text-purple">EXTRIA branded</span> : "—"}</Td>
              <Td>{v.status}</Td>
            </Row>
          ))}
        </DataTable>
      )}

      {tab === "people" && (
        <div className="flex flex-col gap-6">
          <div>
            <SubTitle>Logins</SubTitle>
            <DataTable head={["Name", "Role", "Can see", "Status"]}>
              <Row>
                <Td><div className="flex items-center gap-3"><Initials name={c.owner} square={false} size={32} /><TwoLine top={c.owner} bottom={c.ownerEmail} /></div></Td>
                <Td>Owner</Td><Td>Everything, including payments</Td><Td><Status value={c.status === "Invited" ? "Invited" : "Active"} /></Td>
              </Row>
              {c.dispatcher && (
                <Row>
                  <Td><div className="flex items-center gap-3"><Initials name={c.dispatcher} square={false} size={32} /><b className="text-heading">{c.dispatcher}</b></div></Td>
                  <Td>Carrier dispatcher</Td><Td>Jobs, vans, drivers, Transport Rooms</Td><Td><Status value="Active" /></Td>
                </Row>
              )}
            </DataTable>
          </div>
          <div>
            <SubTitle right={<Btn kind="outline" icon={<Plus size={14} />} onClick={() => setAddDriver(true)}>Add Driver</Btn>}>Drivers</SubTitle>
            <DataTable head={["Driver", "Phone", "App language", "Licence", "Trips", "Now"]} isEmpty={c.drivers.length === 0} empty="No drivers yet.">
              {c.drivers.map((d) => (
                <Row key={d.name} onClick={() => go(`/drivers/${slug(d.name)}`)}>
                  <Td><div className="flex items-center gap-3"><Initials name={d.name} square={false} size={32} /><b className="text-heading">{d.name}</b></div></Td>
                  <Td>{d.phone}</Td><Td>{d.language}</Td><Td>{d.licence}</Td>
                  <Td>{d.trips}</Td><Td>{d.status}</Td>
                </Row>
              ))}
            </DataTable>
          </div>
        </div>
      )}

      {tab === "deliveries" && (
        <DataTable head={["Reference", "Customer", "Route", "Driver", "Status", "Customer rating", "Price"]} isEmpty={myDeliveries.length === 0} empty="No deliveries yet.">
          {myDeliveries.map((d) => (
            <Row key={d.id} onClick={() => go(`/deliveries/${d.id}`)}>
              <Td className="font-bold text-heading">{d.ref}</Td><Td>{d.customer}</Td><Td>{d.from} → {d.to}</Td>
              <Td>{d.driver || "—"}</Td><Td><Status value={d.status} /></Td><Td>{d.rating ? <span className="text-warning">{"★".repeat(d.rating.stars)}<span className="text-border">{"★".repeat(5 - d.rating.stars)}</span></span> : "—"}</Td><Td className="font-semibold">{d.price}</Td>
            </Row>
          ))}
        </DataTable>
      )}

      {tab === "card" && (
        c.score === 0 ? (
          <div className="rounded-xl border border-dashed border-border p-10 text-center text-sm text-muted">The report card starts after the first finished delivery.</div>
        ) : (
          <div className="grid grid-cols-3 gap-5">
            <div className="flex flex-col items-center justify-center rounded-2xl border border-border p-6">
              <div className="relative flex h-36 w-36 items-center justify-center rounded-full" style={{ background: `conic-gradient(var(--color-brand) ${c.score * 3.6}deg, var(--color-neutral-bg) 0)` }}>
                <div className="flex h-28 w-28 flex-col items-center justify-center rounded-full bg-white">
                  <Text className="text-4xl font-extrabold text-heading">{c.score}</Text>
                  <Text className="text-xs font-semibold text-muted">out of 100</Text>
                </div>
              </div>
              <Text className="mt-4 text-sm font-semibold text-heading">Based on {c.deliveries} deliveries</Text>
            </div>
            <div className="col-span-2 flex flex-col gap-4 rounded-2xl border border-border p-6">
              {[
                ["On-time deliveries", c.onTime, `${c.onTime}%`],
                ["Accepts job offers", c.accept, `${c.accept}%`],
                ["Few problems", 100 - c.problems * 5, `${c.problems} per 100 deliveries`],
                ["Customer ratings for the company", c.rating * 20, `★ ${c.rating.toFixed(1)} / 5`],
                ["Documents up to date", c.insuranceExpiry.includes("2026") ? 60 : 100, c.insuranceExpiry.includes("2026") ? "Insurance expiring" : "All valid"],
              ].map(([k, v, t]) => (
                <div key={k as string}>
                  <div className="mb-1.5 flex justify-between text-sm"><span className="font-semibold text-heading">{k}</span><span className="text-muted">{t}</span></div>
                  <Bar value={v as number} color={(v as number) > 80 ? "var(--color-brand)" : "var(--color-warning)"} />
                </div>
              ))}
            </div>
            <Panel title="Latest customer ratings" className="col-span-3 border border-border shadow-none!">
              <Text className="mb-2 text-xs text-muted">Customers rate the company, not the driver. You can see which driver did each trip.</Text>
              {ratingsFor(c.company).length === 0 && <Text className="py-4 text-center text-sm text-muted">No ratings yet.</Text>}
              {ratingsFor(c.company).map((r) => (
                <div key={r.ref} onClick={() => go(`/deliveries/${r.id}`)} className="flex cursor-pointer items-start gap-3 border-b border-neutral-bg py-3 last:border-0">
                  <div className="flex-1"><TwoLine top={<span>{r.ref} <span className="ml-2 text-warning">{"★".repeat(r.stars)}{"☆".repeat(5 - r.stars)}</span></span>} bottom={`"${r.text}" — ${r.by}, ${r.customer}`} /></div>
                  <Text className="text-xs text-muted">Driver: <b className="text-heading">{r.driver}</b> · Van {r.van}</Text>
                </div>
              ))}
            </Panel>
          </div>
        )
      )}

      {tab === "payouts" && (
        <DataTable head={["Delivery", "Customer", "Amount", "Proof", "Invoice", "Status"]} isEmpty={myPayouts.length === 0} empty="No payouts yet.">
          {myPayouts.map((p) => (
            <Row key={p.id} onClick={() => go(`/payments/payout/${p.id}`)}>
              <Td className="font-bold text-heading">{p.delivery}</Td><Td>{p.customer}</Td><Td className="font-semibold">{p.amount}</Td>
              <Td>{p.proof ? "✓" : <span className="text-danger">Missing</span>}</Td><Td>{p.invoice ? "✓" : "—"}</Td><Td><Status value={p.status} /></Td>
            </Row>
          ))}
        </DataTable>
      )}

      {tab === "documents" && (
        <div className="flex flex-col gap-3">
          {[
            ["Company registration", "KYB", "Passed", "Uploaded at sign-up"],
            ["Transport licence", "KYB", "Valid", `Expires ${c.licenceExpiry}`],
            ["Goods-in-transit insurance", "KYB", c.insuranceExpiry.includes("2026") ? "Expiring Soon" : "Valid", `Expires ${c.insuranceExpiry}`],
            ["Carrier service agreement", "Contract", "Passed", "Signed in the portal"],
            ["Onboarding capability form", "Pipeline", "Passed", `Submitted ${c.onboardedOn}`],
          ].map(([n, t, s, m]) => (
            <div key={n} className="flex items-center gap-4 rounded-xl border border-border px-4 py-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-neutral-bg text-muted"><FileText size={16} /></div>
              <div className="flex-1"><TwoLine top={n} bottom={`${t} · ${m}`} /></div>
              <Status value={s} />
            </div>
          ))}
        </div>
      )}

      {tab === "history" && (
        <Timeline items={[
          { when: "Today 08:02", who: "AI Helper", text: "Accepted job EX-24081 and assigned Carlos Romero" },
          { when: "28 Nov 2026", who: "Finance", text: "Payout EX-23977 paid (€1,330)", color: "var(--color-success)" },
          { when: c.onboardedOn, who: "ID-check tool", text: "KYC / KYB passed. Carrier activated", color: "var(--color-success)" },
          { when: c.onboardedOn, who: "Albert Flores", text: "Invitation to carrier portal sent from the Pipeline", color: "var(--color-purple)" },
          { when: c.onboardedOn, who: "Albert Flores", text: "Marked Onboarded in the Pipeline" },
        ]} />
      )}

      {addDriver && (
        <Modal title="Add a driver" sub="The driver gets a text message with the app link when first assigned." onClose={() => setAddDriver(false)}
          footer={<><Btn kind="outline" onClick={() => setAddDriver(false)}>Cancel</Btn><Btn onClick={() => { setAddDriver(false); show("Driver added. Invite will be sent by SMS.") }}>Add Driver</Btn></>}>
          <div className="flex flex-col gap-3">
            <Field label="Full name"><input className={inputCls} placeholder="e.g. Miguel Torres" /></Field>
            <Field label="Mobile number"><input className={inputCls} placeholder="+34 6.. ... ..." /></Field>
            <Field label="App language"><select className={inputCls}><option>Spanish</option><option>English</option><option>French</option><option>Romanian</option><option>Italian</option><option>German</option></select></Field>
            <Field label="Driving licence class"><select className={inputCls}><option>B</option><option>C1</option><option>C</option><option>CE</option></select></Field>
          </div>
        </Modal>
      )}
      {toast}
    </DetailShell>
  )
}
