import { useState } from "react"
import { useNavigate } from "react-router"
import { Send } from "lucide-react"
import Text from "@/components/ui/Text"
import NativeSelect from "@/components/ui/NativeSelect"
import { Btn, Chips, DataTable, Initials, Page, PageHead, Row, SearchBox, Stat, Status, Td, Toolbar, TwoLine } from "@/phase2/ui"
import { customers } from "@/phase2/data"

const statuses = ["All", "Invited", "Verifying", "Active", "On Hold"] as const

export default function Customers() {
  const go = useNavigate()
  const [q, setQ] = useState("")
  const [st, setSt] = useState<(typeof statuses)[number]>("All")
  const [ind, setInd] = useState("All industries")
  const counts = Object.fromEntries(statuses.map((s) => [s, s === "All" ? customers.length : customers.filter((c) => c.status === s).length]))
  const list = customers.filter(
    (c) =>
      (st === "All" || c.status === st) &&
      (ind === "All industries" || c.industry === ind) &&
      `${c.company} ${c.contact}`.toLowerCase().includes(q.toLowerCase()),
  )
  return (
    <Page>
      <PageHead
        title="Customers"
        sub="Every shipper won in the Pipeline. They sign up through their invitation link and pass KYC / KYB."
        right={<Btn kind="outline" icon={<Send size={14} />} onClick={() => go("/pipeline")}>Invite from Pipeline</Btn>}
      />
      <div className="grid grid-cols-4 gap-4">
        <Stat label="Active customers" value={counts.Active} sub="Verified and booking" subColor="var(--color-success)" />
        <Stat label="Verifying" value={counts.Verifying} sub="1 needs a person to review" subColor="var(--color-shade-d97706)" />
        <Stat label="Invited" value={counts.Invited} sub="Waiting for sign-up" subColor="var(--color-brand)" />
        <Stat label="On hold" value={counts["On Hold"]} sub="Company check failed" subColor="var(--color-danger)" />
      </div>
      <Toolbar>
        <SearchBox value={q} onChange={setQ} placeholder="Search company or contact..." />
        <NativeSelect value={ind} onChange={(e) => setInd(e.target.value)} className="h-10 rounded-lg border border-border bg-white px-3 text-sm font-medium text-body">
          <option>All industries</option>
          {[...new Set(customers.map((c) => c.industry))].map((i) => (
            <option key={i}>{i}</option>
          ))}
        </NativeSelect>
        <Chips options={statuses} value={st} onChange={setSt} counts={counts} />
      </Toolbar>
      <DataTable
        head={["Company", "Industry", "Status", "Verification", "Main contact", "Deliveries", "Account owner"]}
        isEmpty={list.length === 0}
        empty="No customers match these filters."
      >
        {list.map((c) => (
          <Row key={c.id} onClick={() => go(`/customers/${c.id}`)}>
            <Td>
              <div className="flex items-center gap-3">
                <Initials name={c.company} />
                <TwoLine top={c.company} bottom={c.location} />
              </div>
            </Td>
            <Td>{c.industry}</Td>
            <Td><Status value={c.status} /></Td>
            <Td>
              <div className="flex flex-col gap-1 text-xs">
                <span className="text-muted">KYB · <b className={c.kyb === "Passed" ? "text-success" : c.kyb === "Failed" ? "text-danger" : "text-shade-d97706"}>{c.kyb}</b></span>
                <span className="text-muted">KYC · <b className={c.kyc === "Passed" ? "text-success" : c.kyc === "Failed" ? "text-danger" : "text-shade-d97706"}>{c.kyc}</b></span>
              </div>
            </Td>
            <Td><TwoLine top={c.contact} bottom={c.role} /></Td>
            <Td>
              <Text className="text-sm font-semibold text-heading">{c.deliveries}</Text>
              <Text className="text-xs text-shade-9ca3af">{c.active} active</Text>
            </Td>
            <Td>{c.owner}</Td>
          </Row>
        ))}
      </DataTable>
    </Page>
  )
}
