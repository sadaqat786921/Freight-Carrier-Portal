import { useNavigate } from "react-router"
import { AlertTriangle, Truck, ShieldCheck, LifeBuoy, Wallet, ArrowRight } from "lucide-react"
import Text from "@/components/ui/Text"
import Button from "@/components/ui/Button"
import { AIBox, Page, PageHead, Panel, Stat, Status } from "@/phase2/ui"
import { attention, todayTiles } from "@/phase2/data"
import { useAppSelector } from "@/hooks/store"
import { ROLE_PRESETS } from "@/mock/Settings"

const icons: Record<string, typeof Truck> = {
  Alert: AlertTriangle,
  Delivery: Truck,
  Verification: ShieldCheck,
  Support: LifeBuoy,
  Payment: Wallet,
}

export default function Today() {
  const go = useNavigate()
  const viewAs = useAppSelector((st) => st.ui.viewAs)
  const allowed = ROLE_PRESETS[viewAs] || []
  const can = (path: string) => viewAs === "Admin" || allowed.includes(path.split("/")[1])
  const manager = viewAs === "Admin" || viewAs === "Operations Manager"
  const date = new Date().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" })
  return (
    <Page>
      <PageHead title="Today" sub={`${date} · What needs your attention right now`} />
      <AIBox title="Morning summary">
        14 deliveries are on the road and 12 are on time. <b>One van has stopped near Narbonne</b> with chilled
        strawberries — please check the alert first. Three requests are waiting for a carrier, and two verifications
        need a person to review. Two carrier payouts (€2,450) are ready to approve.
      </AIBox>
      {can("/deliveries") && (
        <Panel title="Live deliveries by exception" right={<Text className="text-xs font-semibold text-muted">Look only at what needs help</Text>}>
          <div className="grid grid-cols-4 gap-3">
            {[["On track", 11, "var(--color-success)", "No action needed"], ["At risk", 2, "var(--color-shade-d97706)", "Late or GPS older than 15 min"], ["Blocked", 1, "var(--color-danger)", "Van stopped near Narbonne"], ["Unresolved", 0, "var(--color-muted)", "Nothing older than 1 hour"]].map(([k, v, c, sub]) => (
              <Button key={k as string} onClick={() => go(k === "On track" ? "/deliveries" : "/alerts")} className="rounded-xl border border-border p-4 text-left hover:border-brand">
                <Text className="text-3xl font-extrabold" style={{ color: c as string }}>{v}</Text>
                <Text className="text-sm font-bold text-heading">{k}</Text>
                <Text className="text-xs text-muted">{sub}</Text>
              </Button>
            ))}
          </div>
          <div className="mt-4 flex h-2.5 overflow-hidden rounded-full bg-neutral-bg">
            <div style={{ width: "78.5%", background: "var(--color-success)" }} />
            <div style={{ width: "14.3%", background: "var(--color-shade-d97706)" }} />
            <div style={{ width: "7.2%", background: "var(--color-danger)" }} />
          </div>
          <Text className="mt-2 text-xs text-muted">A van whose GPS has not updated for 15 minutes is always counted as “At risk”, never as on track.</Text>
        </Panel>
      )}
      <div className="grid grid-cols-4 gap-4">
        {todayTiles.filter((t) => can(t.go)).map((t) => (
          <Stat key={t.label} label={t.label} value={t.value} sub={t.sub} subColor={t.color} onClick={() => go(t.go)} />
        ))}
      </div>
      <Panel title="Needs attention" right={<Text className="text-xs font-semibold text-muted">Sorted by urgency</Text>}>
        <div className="flex flex-col">
          {attention.filter((a) => can(a.go)).map((a, i) => {
            const Icon = icons[a.kind]
            return (
              <Button
                key={i}
                onClick={() => go(a.go)}
                className="group flex items-center gap-4 border-b border-neutral-bg py-3.5 text-left last:border-0 hover:bg-shade-f8faff"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-light text-brand">
                  <Icon size={17} />
                </div>
                <div className="min-w-0 flex-1">
                  <Text className="truncate text-sm font-semibold text-heading">{a.text}</Text>
                  <Text className="mt-0.5 text-xs text-muted">
                    {a.kind} · {a.meta}
                  </Text>
                </div>
                <Status value={a.level} />
                <span className="flex items-center gap-1 text-xs font-bold text-brand opacity-0 transition-opacity group-hover:opacity-100">
                  Open <ArrowRight size={13} />
                </span>
              </Button>
            )
          })}
        </div>
      </Panel>
      {manager && (
        <Panel title="Dispatchers today" right={<Text className="text-xs font-semibold text-muted">How busy each person is</Text>}>
          <div className="grid grid-cols-3 gap-4">
            {[["Raúl Campos", 8, 2, "Busy"], ["Elena Ruiz", 4, 1, "OK"], ["Sofia Marin", 2, 0, "Free"]].map(([n, d, a, s]) => (
              <div key={n as string} className="rounded-xl border border-border p-4">
                <div className="flex items-center justify-between"><Text className="font-bold text-heading">{n}</Text><Status value={s === "Busy" ? "At Risk" : "On Time"} /></div>
                <Text className="mt-1 text-xs text-muted">{d} live deliveries · {a} open alerts</Text>
                <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-neutral-bg"><div className="h-full rounded-full bg-brand" style={{ width: `${((d as number) / 10) * 100}%` }} /></div>
              </div>
            ))}
          </div>
        </Panel>
      )}
    </Page>
  )
}
