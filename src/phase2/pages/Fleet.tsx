import { useState } from "react"
import { useNavigate, useParams } from "react-router"
import { Ban, FileText, MessageSquare, Phone, Play, Send, Star, Truck } from "lucide-react"
import Text from "@/components/ui/Text"
import {
  AIBox, Bar, Btn, DataTable, DetailShell, Initials, KV, Modal, Panel, Row, Status, SubTitle, Td, Timeline, TwoLine, useToast,
} from "@/phase2/ui"
import { LiveMap } from "@/phase2/map"
import { deliveries, findDriver, findVan, slug, trackState } from "@/phase2/data"

/* ---------------- Driver page ---------------- */

export function DriverDetail() {
  const { id } = useParams()
  return <DriverPage key={id} />
}

function DriverPage() {
  const { id = "" } = useParams()
  const go = useNavigate()
  const found = findDriver(id)
  const [tab, setTab] = useState("overview")
  const [blocked, setBlocked] = useState(false)
  const [confirm, setConfirm] = useState(false)
  const [log, setLog] = useState<{ when: string; who: string; text: string; color?: string }[]>([])
  const [toast, show] = useToast()

  if (!found) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-3 text-center">
        <Text className="text-lg font-bold text-heading">Driver not found</Text>
        <Btn onClick={() => go("/carriers")}>Back to Carriers</Btn>
      </div>
    )
  }
  const { driver, carrier } = found
  const trips = deliveries.filter((x) => x.driver === driver.name)
  const rated = trips.filter((t) => t.rating)
  const current = trips.find((x) => x.status === "On the Road" || x.status === "Problem")
  const status = blocked ? "Blocked" : driver.status
  const add = (text: string) => setLog((l) => [{ when: "Just now", who: "Albert Flores", text, color: "var(--color-purple)" }, ...l])

  const tabs: [string, string][] = [
    ["overview", "Overview"],
    ["trips", `Trips (${driver.trips})`],
    ["ratings", `Trip Ratings (${rated.length})`],
    ["documents", "Documents"],
    ["history", "History"],
  ]

  return (
    <DetailShell
      backLabel={carrier.company}
      onBack={() => go(`/carriers/${carrier.id}`)}
      crumb={driver.name}
      status={<Status value={status} />}
      tabs={tabs}
      tab={tab}
      setTab={setTab}
      actions={
        <>
          <Btn kind="outline" icon={<Phone size={14} />} onClick={() => { add(`Called ${driver.name}`); show(`Calling ${driver.phone}…`) }}>Call</Btn>
          <Btn kind="outline" icon={<Send size={14} />} onClick={() => { add("Re-sent the app invite by SMS"); show("App invite sent again by SMS") }}>Resend App Invite</Btn>
          {blocked ? (
            <Btn kind="success" icon={<Play size={14} />} onClick={() => { setBlocked(false); add("Unblocked the driver"); show("Driver can receive jobs again") }}>Unblock</Btn>
          ) : (
            <Btn kind="danger" icon={<Ban size={14} />} onClick={() => setConfirm(true)}>Block Driver</Btn>
          )}
        </>
      }
      header={
        <div className="flex items-center gap-5">
          <Initials name={driver.name} square={false} size={64} />
          <div className="flex-1">
            <Text as="h2" className="text-xl font-bold text-heading">{driver.name}</Text>
            <Text className="mt-1 text-sm text-muted">
              Driver for{" "}
              <button className="font-semibold text-brand hover:underline" onClick={() => go(`/carriers/${carrier.id}`)}>{carrier.company}</button>
              {" "}· {driver.phone} · App in {driver.language}
            </Text>
          </div>
          {[
            [driver.trips, "Trips"],
            ["98%", "On time"],
            ["100%", "Photo proof"],
          ].map(([v, k], i) => (
            <div key={i} className="rounded-xl bg-shade-eff6ff px-5 py-3 text-center">
              <Text className="text-xl font-extrabold text-brand">{v}</Text>
              <Text className="text-xs font-semibold text-muted">{k as string}</Text>
            </div>
          ))}
        </div>
      }
    >
      {tab === "overview" && (
        <div className="grid grid-cols-3 gap-5">
          <div className="col-span-2 flex flex-col gap-5">
            {current ? (
              <div className="overflow-hidden rounded-2xl border border-border">
                <div className="flex items-center justify-between border-b border-border px-5 py-3">
                  <TwoLine top={`Now driving · ${current.ref}`} bottom={`${current.from} → ${current.to} · ${current.van}`} />
                  <Btn kind="outline" onClick={() => go(`/deliveries/${current.id}`)}>Open Delivery</Btn>
                </div>
                <LiveMap height={300} state={trackState(current)} progress={current.progress / 100} from={current.from.split(",")[0]} to={current.to.split(",")[0]} eta={current.status === "Problem" ? "Stopped" : current.id === "d1" ? "16:05" : undefined} />
              </div>
            ) : (
              <Panel title="Now" className="border border-border shadow-none!">
                <Text className="text-sm text-muted">{status === "Blocked" ? "Blocked. This driver cannot be added to deliveries." : "No delivery right now. The next job appears in the driver app when it is assigned."}</Text>
              </Panel>
            )}
            <Panel title="Details" className="border border-border shadow-none!">
              <KV items={[
                ["Mobile", driver.phone],
                ["App language", driver.language],
                ["Driving licence", driver.licence],
                ["Carrier", carrier.company],
                ["Login", "Phone number + one-time code"],
                ["Location sharing", "Only during a trip"],
              ]} />
            </Panel>
          </div>
          <div className="flex flex-col gap-5">
            <Panel title="Performance" className="border border-border shadow-none!">
              {[["On time", 98], ["Photo proof complete", 100], ["Answers within 5 min", 91]].map(([k, v]) => (
                <div key={k as string} className="mb-4 last:mb-0">
                  <div className="mb-1.5 flex justify-between text-sm"><span className="text-body">{k}</span><b className="text-heading">{v}%</b></div>
                  <Bar value={v as number} />
                </div>
              ))}
            </Panel>
            <AIBox title="AI summary">Reliable on long cold-chain trips. Customers often mention that {driver.name.split(" ")[0]} calls ahead. No problems in the last 30 days.</AIBox>
            <Btn kind="outline" icon={<MessageSquare size={14} />} onClick={() => current ? go(`/deliveries/${current.id}`) : show("No active Transport Room for this driver")}>Message in Transport Room</Btn>
          </div>
        </div>
      )}

      {tab === "trips" && (
        <DataTable head={["Delivery", "Route", "Customer", "Status"]} isEmpty={trips.length === 0} empty="No trips in the sample data yet.">
          {trips.map((t) => (
            <Row key={t.id} onClick={() => go(`/deliveries/${t.id}`)}>
              <Td className="font-bold text-heading">{t.ref}</Td>
              <Td>{t.from} → {t.to}</Td>
              <Td>{t.customer}</Td>
              <Td><Status value={t.status} /></Td>
            </Row>
          ))}
        </DataTable>
      )}

      {tab === "ratings" && (
        <div className="flex flex-col gap-3">
          <Text className="text-sm text-muted">Customers rate the carrier company, not the driver. These are the ratings for trips {driver.name.split(" ")[0]} drove.</Text>
          {rated.length === 0 && <div className="rounded-xl border border-dashed border-border p-8 text-center text-sm text-muted">No rated trips yet.</div>}
          {rated.map((t) => (
            <div key={t.id} onClick={() => go(`/deliveries/${t.id}`)} className="cursor-pointer rounded-xl border border-border p-4 hover:border-brand">
              <div className="flex items-center justify-between">
                <span className="flex gap-0.5">{Array.from({ length: 5 }, (_, j) => <Star key={j} size={15} className={j < t.rating!.stars ? "fill-warning text-warning" : "text-border"} />)}</span>
                <Text className="text-xs text-muted">{t.ref} · van {t.van}</Text>
              </div>
              <Text className="mt-2 text-sm text-heading">“{t.rating!.text}”</Text>
              <Text className="mt-1 text-xs text-muted">{t.rating!.by} · {t.customer} · rated {carrier.company}</Text>
            </div>
          ))}
        </div>
      )}

      {tab === "documents" && (
        <div className="flex flex-col gap-2">
          {[["Driving licence", driver.licence.split("·")[0].trim() + " · expires 12 Jun 2029", "Valid"], ["ID card", "Checked by the ID-check tool", "Valid"], ["ADR / cold-chain training", "Certificate uploaded by the carrier", "Valid"]].map(([n, s, st]) => (
            <div key={n} className="flex items-center gap-4 rounded-xl border border-border px-4 py-3">
              <FileText size={18} className="text-muted" />
              <div className="flex-1"><TwoLine top={n} bottom={s} /></div>
              <Btn kind="outline" onClick={() => show(`${n} opened`)}>View</Btn>
              <Status value={st} />
            </div>
          ))}
        </div>
      )}

      {tab === "history" && (
        <Timeline items={[
          ...log,
          { when: "Today 08:02", who: driver.name, text: "Started a trip. Location sharing on" },
          { when: "11 Sep 2026", who: carrier.company, text: "Added the driver and sent the app invite" },
          { when: "11 Sep 2026", who: driver.name, text: "Joined with phone code and picked the app language" },
        ]} />
      )}

      {confirm && (
        <Modal title={`Block ${driver.name}?`} sub="The driver will not be added to new deliveries until unblocked. The carrier is told." onClose={() => setConfirm(false)}
          footer={<><Btn kind="outline" onClick={() => setConfirm(false)}>Cancel</Btn><Btn kind="danger" onClick={() => { setBlocked(true); setConfirm(false); add("Blocked the driver"); show("Driver blocked. Saved in History.") }}>Yes, Block</Btn></>}>
          <Text className="text-sm text-muted">This is saved in the Audit Log with your name.</Text>
        </Modal>
      )}
      {toast}
    </DetailShell>
  )
}

/* ---------------- Van page ---------------- */

export function VanDetail() {
  const { id } = useParams()
  return <VanPage key={id} />
}

function VanPage() {
  const { id = "" } = useParams()
  const go = useNavigate()
  const found = findVan(id)
  const [tab, setTab] = useState("overview")
  const [toast, show] = useToast()
  if (!found) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-3 text-center">
        <Text className="text-lg font-bold text-heading">Van not found</Text>
        <Btn onClick={() => go("/carriers")}>Back to Carriers</Btn>
      </div>
    )
  }
  const { van, carrier } = found
  const trips = deliveries.filter((x) => x.van === van.plate)
  const current = trips.find((x) => x.status === "On the Road" || x.status === "Problem")
  const tabs: [string, string][] = [["overview", "Overview"], ["trips", "Trips"], ["papers", "Vehicle Papers"]]

  return (
    <DetailShell
      backLabel={carrier.company}
      onBack={() => go(`/carriers/${carrier.id}`)}
      crumb={van.plate}
      status={<Status value={van.papers === "Expired" ? "Blocked" : van.status} />}
      tabs={tabs}
      tab={tab}
      setTab={setTab}
      actions={van.papers !== "Valid" ? <Btn kind="soft" onClick={() => show(`Reminder sent to ${carrier.owner}`)}>Remind Carrier to Upload Papers</Btn> : undefined}
      header={
        <div className="flex items-center gap-5">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-light text-brand"><Truck size={28} /></div>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <Text as="h2" className="text-xl font-bold text-heading">{van.plate}</Text>
              {van.branded && <span className="rounded bg-purple-bg px-2 py-0.5 text-xs font-bold text-purple">EXTRIA branded</span>}
            </div>
            <Text className="mt-1 text-sm text-muted">{van.type} · {van.capacity} · {carrier.company}</Text>
          </div>
          <Status value={van.papers} />
        </div>
      }
    >
      {tab === "overview" && (
        <div className="grid grid-cols-3 gap-5">
          <div className="col-span-2">
            {current ? (
              <div className="overflow-hidden rounded-2xl border border-border">
                <div className="flex items-center justify-between border-b border-border px-5 py-3">
                  <TwoLine top={`On the road · ${current.ref}`} bottom={`Driver ${current.driver}`} />
                  <Btn kind="outline" onClick={() => go(`/deliveries/${current.id}`)}>Open Delivery</Btn>
                </div>
                <LiveMap height={300} state={trackState(current)} progress={current.progress / 100} from={current.from.split(",")[0]} to={current.to.split(",")[0]} />
              </div>
            ) : (
              <Panel title="Now" className="border border-border shadow-none!"><Text className="text-sm text-muted">{van.papers === "Expired" ? "Blocked until the vehicle papers are renewed. The AI will not offer jobs for this van." : "Parked and free for new jobs."}</Text></Panel>
            )}
          </div>
          <Panel title="Details" className="border border-border shadow-none!">
            <KV cols={1} items={[["Type", van.type], ["Capacity", van.capacity], ["Branding", van.branded ? "EXTRIA branded · earns €0.04 / km" : "Not branded"], ["Owner", carrier.company]]} />
          </Panel>
        </div>
      )}
      {tab === "trips" && (
        <DataTable head={["Delivery", "Route", "Driver", "Status"]} isEmpty={trips.length === 0} empty="No trips in the sample data yet.">
          {trips.map((t) => (
            <Row key={t.id} onClick={() => go(`/deliveries/${t.id}`)}>
              <Td className="font-bold text-heading">{t.ref}</Td>
              <Td>{t.from} → {t.to}</Td>
              <Td>{t.driver ? <button className="font-semibold text-brand" onClick={(e) => { e.stopPropagation(); go(`/drivers/${slug(t.driver!)}`) }}>{t.driver}</button> : "—"}</Td>
              <Td><Status value={t.status} /></Td>
            </Row>
          ))}
        </DataTable>
      )}
      {tab === "papers" && (
        <div className="flex flex-col gap-2">
          {[["Vehicle registration", "Valid"], ["Technical inspection (ITV)", van.papers], ["Insurance", "Valid"]].map(([n, st]) => (
            <div key={n} className="flex items-center gap-4 rounded-xl border border-border px-4 py-3">
              <FileText size={18} className="text-muted" />
              <div className="flex-1"><TwoLine top={n} bottom="Expiry date read by the AI and tracked" /></div>
              <Btn kind="outline" onClick={() => show(`${n} opened`)}>View</Btn>
              <Status value={st} />
            </div>
          ))}
        </div>
      )}
      {toast}
    </DetailShell>
  )
}
