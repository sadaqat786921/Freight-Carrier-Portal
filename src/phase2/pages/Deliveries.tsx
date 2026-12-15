import { useState } from "react"
import { useNavigate } from "react-router"
import Text from "@/components/ui/Text"
import { List, Map as MapIcon } from "lucide-react"
import Button from "@/components/ui/Button"
import cn from "@/utils/cn"
import { FleetMap } from "@/phase2/map"
import { trackState } from "@/phase2/data"
import { Bar, Chips, DataTable, Page, PageHead, Row, SearchBox, Stat, Status, Td, Toolbar, TwoLine } from "@/phase2/ui"
import { deliveries } from "@/phase2/data"

const statuses = ["All", "New Request", "Waiting for Carrier", "Assigned", "On the Road", "Problem", "Delivered"] as const

export default function Deliveries() {
  const go = useNavigate()
  const [q, setQ] = useState("")
  const [st, setSt] = useState<(typeof statuses)[number]>("All")
  const [view, setView] = useState<"list" | "map">("list")
  const counts = Object.fromEntries(statuses.map((s) => [s, s === "All" ? deliveries.length : deliveries.filter((d) => d.status === s).length]))
  const list = deliveries.filter((d) => (st === "All" || d.status === st) && `${d.ref} ${d.customer} ${d.carrier || ""} ${d.to}`.toLowerCase().includes(q.toLowerCase()))
  return (
    <Page>
      <PageHead title="Deliveries" sub="Every delivery from request to proof of delivery. Click one to open its full page and Transport Room." />
      <div className="grid grid-cols-4 gap-4">
        <Stat label="On the road" value={counts["On the Road"]} sub="1 running late" subColor="var(--color-shade-d97706)" onClick={() => { setSt("On the Road"); setView("map") }} />
        <Stat label="Waiting for a carrier" value={counts["Waiting for Carrier"] + counts["New Request"]} sub="AI ranking ready" subColor="var(--color-brand)" onClick={() => { setSt("Waiting for Carrier"); setView("list") }} />
        <Stat label="Problems" value={counts.Problem} sub="See Alerts" subColor="var(--color-danger)" onClick={() => { setSt("Problem"); setView("list") }} />
        <Stat label="On-time this week" value="95%" sub="+3% vs last week" subColor="var(--color-success)" />
      </div>
      <Toolbar>
        <SearchBox value={q} onChange={setQ} placeholder="Search reference, customer, carrier or city..." />
        <Chips options={statuses} value={st} onChange={setSt} counts={counts} />
        <div className="ml-auto flex rounded-lg bg-white p-1 shadow-sm">
          {([["list", "List", List], ["map", "Live Map", MapIcon]] as const).map(([v, label, Icon]) => (
            <Button key={v} onClick={() => setView(v)} className={cn("flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-semibold", view === v ? "bg-brand text-white" : "text-muted hover:text-heading")}>
              <Icon size={14} /> {label}
            </Button>
          ))}
        </div>
      </Toolbar>
      {view === "map" && (
        <FleetMap
          onOpen={(id) => go(`/deliveries/${id}`)}
          items={deliveries
            .filter((d) => ["On the Road", "Problem", "Assigned"].includes(d.status))
            .map((d, i) => ({
              id: d.id,
              ref: d.ref,
              state: trackState(d) === "waiting" ? "ok" : trackState(d),
              label: `${d.ref} · ${d.status === "Problem" ? "Stopped" : d.status === "Assigned" ? "Pickup " + d.pickup.replace("Today ", "") : "ETA " + (d.id === "d1" ? "16:05" : d.eta.replace(/^(Today|Tomorrow) /, ""))}`,
              pos: ([[745, 228], [330, 400], [585, 345], [150, 495], [820, 175]][i] || [500, 300]) as [number, number],
            }))}
        />
      )}
      {view === "list" && <DataTable head={["Reference", "Customer", "Route", "Goods", "Pickup → Arrival", "Carrier / Driver", "Status", "Progress"]} isEmpty={list.length === 0}>
        {list.map((d) => (
          <Row key={d.id} onClick={() => go(`/deliveries/${d.id}`)}>
            <Td className="font-bold text-heading">{d.ref}</Td>
            <Td>{d.customer}</Td>
            <Td className="whitespace-nowrap">{d.from} → {d.to}</Td>
            <Td><TwoLine top={d.category} bottom={d.weight} /></Td>
            <Td><TwoLine top={d.pickup} bottom={`Arrives ${d.eta}`} /></Td>
            <Td>{d.carrier ? <TwoLine top={d.carrier} bottom={d.driver || "Driver not added"} /> : <Text className="text-xs font-semibold text-shade-d97706">Not assigned</Text>}</Td>
            <Td><Status value={d.status} /></Td>
            <Td><div className="w-24"><Bar value={d.progress} color={d.status === "Problem" ? "var(--color-danger)" : d.status === "Delivered" ? "var(--color-success)" : "var(--color-brand)"} /></div></Td>
          </Row>
        ))}
      </DataTable>}
    </Page>
  )
}
