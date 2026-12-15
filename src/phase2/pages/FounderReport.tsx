import { useNavigate } from "react-router"
import Text from "@/components/ui/Text"
import { AIBox, Page, Panel, Stat } from "@/phase2/ui"

const weeks = ["W45", "W46", "W47", "W48", "W49", "W50"]
const deliveries = [212, 228, 241, 236, 259, 274]
const margin = [14.1, 14.6, 15.0, 14.2, 15.4, 15.9]

/** One-page business view for the founder. Sample data. */
export default function FounderReport() {
  const go = useNavigate()
  const max = Math.max(...deliveries)
  return (
    <Page>
      <AIBox title="This week in plain words">
        Deliveries are up 6% and margin is 15.9%, the best this quarter. Two things need you: Pyrenees Freight’s bank details changed late at night (Finance is checking), and Valencia Fresh Foods is 18 days late on €12,410.
      </AIBox>
      <div className="grid grid-cols-4 gap-4">
        <Stat label="Deliveries this week" value="274" sub="+6% vs last week" subColor="var(--color-success)" onClick={() => go("/deliveries")} />
        <Stat label="Money in this month" value="€412k" sub="Margin 15.9%" subColor="var(--color-success)" onClick={() => go("/payments")} />
        <Stat label="On-time deliveries" value="94%" sub="Target 95%" subColor="var(--color-shade-d97706)" />
        <Stat label="Customers waiting to pay" value="€86k" sub="€12.4k overdue" subColor="var(--color-danger)" onClick={() => go("/payments")} />
      </div>
      <div className="grid grid-cols-3 gap-5">
        <Panel title="Deliveries per week" className="col-span-2">
          <div className="flex h-48 items-end gap-4">
            {deliveries.map((v, i) => (
              <div key={weeks[i]} className="flex flex-1 flex-col items-center gap-2">
                <Text className="text-xs font-bold text-heading">{v}</Text>
                <div className="w-full rounded-t-md bg-brand" style={{ height: `${(v / max) * 150}px`, opacity: i === deliveries.length - 1 ? 1 : 0.45 }} />
                <Text className="text-xs text-muted">{weeks[i]}</Text>
              </div>
            ))}
          </div>
        </Panel>
        <Panel title="Margin per week">
          <div className="flex flex-col gap-2">
            {margin.map((m, i) => (
              <div key={weeks[i]} className="flex items-center gap-3 text-sm">
                <span className="w-10 text-muted">{weeks[i]}</span>
                <div className="h-2 flex-1 rounded-full bg-neutral-bg"><div className="h-full rounded-full bg-success" style={{ width: `${(m / 20) * 100}%` }} /></div>
                <b className="w-12 text-right text-heading">{m}%</b>
              </div>
            ))}
          </div>
        </Panel>
      </div>
      <div className="grid grid-cols-3 gap-5">
        {[["Sales", [["New leads", "118"], ["Deals won", "9"], ["New customers live", "4"]]], ["Network", [["Active carriers", "64"], ["Vans", "212"], ["Carriers in verification", "6"]]], ["AI", [["Work done by the AI", "71%"], ["Changed by people", "4.1%"], ["AI cost per delivery", "€0.38"]]]].map(([t, rows]) => (
          <Panel key={t as string} title={t as string}>
            {(rows as string[][]).map(([k, v]) => (
              <div key={k} className="flex justify-between border-b border-neutral-bg py-2 text-sm last:border-0"><span className="text-body">{k}</span><b className="text-heading">{v}</b></div>
            ))}
          </Panel>
        ))}
      </div>
    </Page>
  )
}
