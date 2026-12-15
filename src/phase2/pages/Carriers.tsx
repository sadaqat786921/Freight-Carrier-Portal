import { useState } from "react"
import { useNavigate } from "react-router"
import { Send } from "lucide-react"
import Text from "@/components/ui/Text"
import TabsList from "@/components/ui/TabsList"
import TabsTrigger from "@/components/ui/TabsTrigger"
import Tabs from "@/components/ui/Tabs"
import { Bar, Btn, Chips, DataTable, Initials, Page, PageHead, Row, SearchBox, Stat, Status, Td, Toolbar, TwoLine } from "@/phase2/ui"
import { bonuses, carriers } from "@/phase2/data"

const statuses = ["All", "Invited", "Verifying", "Active", "Paused"] as const

export default function Carriers() {
  const go = useNavigate()
  const [view, setView] = useState("all")
  const [q, setQ] = useState("")
  const [st, setSt] = useState<(typeof statuses)[number]>("All")
  const counts = Object.fromEntries(statuses.map((s) => [s, s === "All" ? carriers.length : carriers.filter((c) => c.status === s).length]))
  const list = carriers.filter((c) => (st === "All" || c.status === st) && `${c.company} ${c.owner}`.toLowerCase().includes(q.toLowerCase()))
  const verification = carriers.filter((c) => c.status === "Verifying" || c.status === "Invited" || c.kyb !== "Passed" || c.kyc !== "Passed")
  const ranked = carriers.filter((c) => c.score > 0).sort((a, b) => b.score - a.score)

  return (
    <Page>
      <PageHead
        title="Carriers"
        sub="Transport providers onboarded in the Pipeline. They can only receive jobs once fully verified."
        right={<Btn kind="outline" icon={<Send size={14} />} onClick={() => go("/provider/pipeline")}>Invite from Pipeline</Btn>}
      />
      <div className="grid grid-cols-4 gap-4">
        <Stat label="Active carriers" value={counts.Active} sub="Receiving job offers" subColor="var(--color-success)" />
        <Stat label="In verification" value={verification.length} sub="1 needs a person to review" subColor="var(--color-shade-d97706)" />
        <Stat label="Average score" value="89" sub="+2 vs last month" subColor="var(--color-success)" />
        <Stat label="Branding Partners" value={carriers.filter((c) => c.partner).length} sub="Vans with EXTRIA branding" subColor="var(--color-purple)" />
      </div>
      <Tabs value={view} onValueChange={setView}>
        <TabsList>
          <TabsTrigger value="all">All Carriers</TabsTrigger>
          <TabsTrigger value="verify">Verification ({verification.length})</TabsTrigger>
          <TabsTrigger value="cards">Report Cards</TabsTrigger>
          <TabsTrigger value="partners">Branding Partners</TabsTrigger>
        </TabsList>
      </Tabs>

      {view === "all" && (
        <>
          <Toolbar>
            <SearchBox value={q} onChange={setQ} placeholder="Search carrier or owner..." />
            <Chips options={statuses} value={st} onChange={setSt} counts={counts} />
          </Toolbar>
          <DataTable head={["Carrier", "Service area", "Status", "Verification", "Vans / Drivers", "Score", "Owner"]} isEmpty={list.length === 0}>
            {list.map((c) => (
              <Row key={c.id} onClick={() => go(`/carriers/${c.id}`)}>
                <Td>
                  <div className="flex items-center gap-3">
                    <Initials name={c.company} />
                    <TwoLine top={<span className="flex items-center gap-1.5">{c.company}{c.partner && <span className="rounded bg-purple-bg px-1.5 py-0.5 text-[10px] font-bold text-purple">PARTNER</span>}</span>} bottom={c.location} />
                  </div>
                </Td>
                <Td>{c.area.join(" · ")}</Td>
                <Td><Status value={c.status} /></Td>
                <Td>
                  <div className="flex flex-col gap-1 text-xs">
                    <span className="text-muted">KYB · <b className={c.kyb === "Passed" ? "text-success" : "text-shade-d97706"}>{c.kyb}</b></span>
                    <span className="text-muted">KYC · <b className={c.kyc === "Passed" ? "text-success" : "text-shade-d97706"}>{c.kyc}</b></span>
                  </div>
                </Td>
                <Td>{c.vans.length} vans · {c.drivers.length} drivers</Td>
                <Td>
                  {c.score ? (
                    <div className="flex w-24 items-center gap-2"><Bar value={c.score} color={c.score > 85 ? "var(--color-brand)" : "var(--color-warning)"} /><b className="text-heading">{c.score}</b></div>
                  ) : (
                    <span className="text-shade-9ca3af">New</span>
                  )}
                </Td>
                <Td><TwoLine top={c.owner} bottom={c.ownerEmail} /></Td>
              </Row>
            ))}
          </DataTable>
        </>
      )}

      {view === "verify" && (
        <DataTable head={["Carrier", "Company (KYB)", "Owner (KYC)", "Licence expires", "Insurance expires", "Status"]}>
          {verification.map((c) => (
            <Row key={c.id} onClick={() => go(`/carriers/${c.id}`)}>
              <Td><div className="flex items-center gap-3"><Initials name={c.company} /><TwoLine top={c.company} bottom={`Onboarded ${c.onboardedOn}`} /></div></Td>
              <Td><Status value={c.kyb} /></Td>
              <Td><Status value={c.kyc} /></Td>
              <Td>{c.licenceExpiry}</Td>
              <Td className={c.insuranceExpiry.includes("2026") ? "font-semibold text-danger" : ""}>{c.insuranceExpiry}</Td>
              <Td><Status value={c.status} /></Td>
            </Row>
          ))}
        </DataTable>
      )}

      {view === "cards" && (
        <DataTable head={["Rank", "Carrier", "Score", "On-time", "Accepts offers", "Problems / 100", "Customer rating", "Deliveries"]}>
          {ranked.map((c, i) => (
            <Row key={c.id} onClick={() => go(`/carriers/${c.id}`)}>
              <Td className="font-bold text-heading">#{i + 1}</Td>
              <Td><div className="flex items-center gap-3"><Initials name={c.company} /><b className="text-heading">{c.company}</b></div></Td>
              <Td><div className="flex w-28 items-center gap-2"><Bar value={c.score} color={c.score > 85 ? "var(--color-brand)" : "var(--color-warning)"} /><b>{c.score}</b></div></Td>
              <Td>{c.onTime}%</Td>
              <Td>{c.accept}%</Td>
              <Td className={c.problems > 5 ? "font-semibold text-danger" : ""}>{c.problems}</Td>
              <Td>★ {c.rating.toFixed(1)}</Td>
              <Td>{c.deliveries}</Td>
            </Row>
          ))}
        </DataTable>
      )}

      {view === "partners" && (
        <>
          <Text className="text-sm text-muted">Carriers with EXTRIA branding on their vans earn a bonus for every kilometre driven. Kilometres come from GPS.</Text>
          <DataTable head={["Carrier", "Branded vans", "Kilometres", "Rate", "Bonus", "Month", "Status"]}>
            {bonuses.map((b, i) => (
              <Row key={i} onClick={() => { const k = carriers.find((x) => x.company === b.carrier); if (k) go(`/carriers/${k.id}`) }}>
                <Td><b className="text-heading">{b.carrier}</b></Td>
                <Td>{b.vans}</Td>
                <Td>{b.km.toLocaleString()} km</Td>
                <Td>{b.rate}</Td>
                <Td className="font-bold text-heading">{b.bonus}</Td>
                <Td>{b.month}</Td>
                <Td><Status value={b.status} /></Td>
              </Row>
            ))}
          </DataTable>
        </>
      )}
    </Page>
  )
}
