import { useAppSelector } from "@/hooks/store"
import { INIT_USERS, ROLE_PRESETS } from "@/mock/Settings"
import { attention } from "@/phase2/data"
import { useNavigate } from "react-router"
import { DashboardData1 } from "@/mock/Dashboard"
import cn from "@/utils/cn"
import { Check as LucideCheck } from "lucide-react"
import Button from "@/components/ui/Button"
import Text from "@/components/ui/Text"
import Pill from "@/components/ui/Badge"
import type { DashboardData } from "@/types/DashboardData"
export default function DashboardView({ data }: {} & { data: DashboardData }) {
  const navigate = useNavigate()
  const { metrics, activity, pipeline } = data
  const viewAs = useAppSelector((st) => st.ui.viewAs)
  const allowed = ROLE_PRESETS[viewAs] || []
  const can = (id: string) => viewAs === "Admin" || allowed.includes(id)
  const person = viewAs === "Admin" ? "Albert" : (INIT_USERS.find((u) => u.role === viewAs)?.name || "there").split(" ")[0]
  const sales = can("pipeline") || can("my-leads")
  const metricLinks = ["/my-leads", "/messages", "/pipeline", "/pipeline"]
  const networkTiles = [
    { label: "Live deliveries", value: "14", sub: "2 at risk of being late", color: "var(--color-warning)", go: "/deliveries", need: "deliveries" },
    { label: "Open alerts", value: "4", sub: "1 high priority", color: "var(--color-danger)", go: "/alerts", need: "alerts" },
    { label: "Waiting for a carrier", value: "3", sub: "1 pickup tomorrow", color: "var(--color-brand)", go: "/deliveries", need: "deliveries" },
    { label: "Open support tickets", value: "3", sub: "1 waiting 18 min", color: "var(--color-warning)", go: "/support", need: "support" },
    { label: "Payouts to approve", value: "€2,450", sub: "2 payouts · 1 on hold", color: "var(--color-brand)", go: "/payments", need: "payments" },
    { label: "Overdue invoices", value: "€12,410", sub: "1 customer", color: "var(--color-danger)", go: "/payments", need: "payments" },
    { label: "Paid this month", value: "€48.2k", sub: "62 payouts", color: "var(--color-success)", go: "/payments", need: "payments" },
    { label: "AI cost per delivery", value: "€0.38", sub: "Within the €0.50 limit", color: "var(--color-success)", go: "/settings?section=ai", need: "settings-ai" },
    { label: "Reports ready", value: "5", sub: "All charts up to date", color: "var(--color-brand)", go: "/reports", need: "reports" },
    { label: "Users with access", value: "9", sub: "1 inactive", color: "var(--color-muted)", go: "/settings?section=users", need: "settings-users" },
    { label: "Audit entries today", value: "128", sub: "No unusual activity", color: "var(--color-success)", go: "/settings?section=audit", need: "settings-audit" },
  ].filter((t) => can(t.need))
  const shownTiles = (viewAs === "Admin" ? networkTiles.filter((t) => ["Live deliveries", "Open alerts", "Payouts to approve", "Overdue invoices"].includes(t.label)) : networkTiles).slice(0, 4)
  const todo = attention.filter((a) => can(a.go.split("/")[1]))

  const now = new Date()
  const dateStr = now.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  })
  const hour = now.getHours()
  const greeting =
    hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening"

  return (
    <div className="p-6 flex flex-col gap-5">
      {/* Greeting row */}
      <div className="flex items-start justify-between">
        <div>
          <Text
            as="h2"
            className={cn("text-2xl font-bold", "text-heading!", "preserve-12")}
          >
            {greeting}, {person} 👋
          </Text>
          <Text className={cn("text-sm mt-0.5", "text-muted!")}>
            {dateStr} · {sales ? "Here's what's happening today." : "Here's what needs you today."}
          </Text>
        </div>
      </div>

      {/* Delivery network and money tiles (by role) */}
      {shownTiles.length > 0 && (
        <div className="grid grid-cols-4 gap-4">
          {shownTiles.map((t) => (
            <button
              key={t.label}
              onClick={() => navigate(t.go)}
              className="flex flex-col gap-3 rounded-2xl bg-white p-5 text-left shadow-sm transition-shadow hover:shadow-md"
            >
              <Text className="text-sm font-medium text-muted">{t.label}</Text>
              <Text className="text-4xl font-bold tabular-nums text-heading">{t.value}</Text>
              <Text className="text-xs font-semibold" style={{ color: t.color }}>{t.sub}</Text>
            </button>
          ))}
        </div>
      )}

      {/* Metric cards */}
      {sales && (
      <div className="grid grid-cols-4 gap-4">
        {metrics.map((m, mi) => (
          <div
            key={m.label}
            onClick={() => navigate(metricLinks[mi] || "/pipeline")}
            className={cn(
              "rounded-2xl p-5 flex flex-col gap-3 cursor-pointer transition-shadow hover:shadow-md",
              "bg-white!",
              "preserve-2",
            )}
          >
            <div className="flex items-center justify-between">
              <Text
                className={cn(
                  "text-sm font-medium",
                  "text-muted!",
                  "preserve-1",
                )}
              >
                {m.label}
              </Text>
              <Pill variant={m.deltaVariant}>{m.delta}</Pill>
            </div>
            <Text
              className={cn(
                "text-4xl font-bold tabular",
                "text-heading!",
                "preserve-14",
              )}
            >
              {m.value}
            </Text>
            <Text
              className={cn("text-xs font-semibold", "preserve-1")}
              style={{ color: m.subColor }}
            >
              {m.sub}
            </Text>
          </div>
        ))}
      </div>

      )}

      {!sales && (
        <div className="rounded-2xl bg-white p-5 shadow-sm">
          <Text as="h3" className="mb-3 text-base font-bold text-heading">Needs your attention</Text>
          {todo.length === 0 && <Text className="py-6 text-center text-sm text-muted">Nothing waiting for you. 🎉</Text>}
          {todo.map((a) => (
            <button key={a.text} onClick={() => navigate(a.go)} className="flex w-full items-center gap-3 border-b border-neutral-bg py-3 text-left last:border-0 hover:bg-shade-f8faff">
              <span className={cn("h-2.5 w-2.5 shrink-0 rounded-full", a.level === "High" ? "bg-danger" : "bg-warning")} />
              <span className="flex-1">
                <Text className="text-sm font-semibold text-heading">{a.text}</Text>
                <Text className="text-xs text-muted">{a.kind} · {a.meta}</Text>
              </span>
              <span className="text-sm font-semibold text-brand">Open →</span>
            </button>
          ))}
        </div>
      )}

      {sales && <>
      {/* Two-column row */}
      <div className="grid grid-cols-3 gap-4">
        {/* Recent Activity */}
        <div
          className={cn(
            "col-span-2 rounded-2xl p-5",
            "bg-white!",
            "preserve-2",
          )}
        >
          <div className="flex items-center justify-between mb-4">
            <Text
              as="h3"
              className={cn(
                "font-bold text-base",
                "text-heading!",
                "preserve-1",
              )}
            >
              Recent Activity
            </Text>
            <Button
              onClick={() => navigate("/settings?section=audit")}
              className={cn("text-sm font-semibold", "text-brand!")}
            >
              View all →
            </Button>
          </div>
          <div className="flex flex-col">
            {activity.map((a, i) => (
              <div
                key={i}
                className="flex items-center gap-3 py-3"
                style={{
                  borderBottom:
                    i < activity.length - 1
                      ? "1px solid var(--color-neutral-bg)"
                      : "none",
                }}
              >
                <div
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ background: a.dot }}
                />
                <div className="flex-1 min-w-0">
                  <Text
                    className={cn(
                      "text-sm font-semibold truncate",
                      "text-heading!",
                      "preserve-1",
                    )}
                  >
                    {a.title}
                  </Text>
                  <Text
                    className={cn("text-xs truncate mt-0.5", "text-muted!")}
                  >
                    {a.company}
                  </Text>
                </div>
                <Text className={cn("text-xs shrink-0", "text-shade-9ca3af!")}>
                  {a.time}
                </Text>
              </div>
            ))}
          </div>
        </div>

        {/* Pipeline Snapshot */}
        <div className={cn("rounded-2xl p-5", "bg-white!", "preserve-2")}>
          <Text
            as="h3"
            className={cn(
              "font-bold text-base mb-1",
              "text-heading!",
              "preserve-1",
            )}
          >
            Pipeline Snapshot
          </Text>
          <Text className={cn("text-xs mb-4", "text-muted!")}>
            47 total leads in pipeline
          </Text>

          {/* Progress bar */}
          <div
            className={cn(
              "flex rounded-full overflow-hidden mb-5",
              "preserve-15",
            )}
          >
            {pipeline.map((p, i) => (
              <div
                key={i}
                style={{ width: `${p.pct}%`, background: p.color }}
              />
            ))}
          </div>

          {/* Legend */}
          <div className="flex flex-col gap-3">
            {pipeline.map((p, i) => (
              <div key={i} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ background: p.color }}
                  />
                  <Text className={cn("text-sm", "text-body!", "preserve-1")}>
                    {p.stage}
                  </Text>
                </div>
                <span
                  className={cn(
                    "text-xs font-bold px-2 py-0.5 rounded-full",
                    "bg-neutral-bg!",
                    "text-body!",
                    "preserve-1",
                  )}
                >
                  {p.count}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Upcoming tasks */}
      <div className={cn("rounded-2xl p-5", "bg-white!", "preserve-2")}>
        <div className="flex items-center justify-between mb-4">
          <Text
            as="h3"
            className={cn("font-bold text-base", "text-heading!", "preserve-1")}
          >
            Today's Tasks
          </Text>
          <Pill variant="brand">5 open</Pill>
        </div>
        <div className="grid grid-cols-3 gap-3">
          {DashboardData1.map((t, i) => (
            <div
              key={i}
              className={cn(
                "flex items-start gap-2.5 p-3 rounded-xl",
                t.done ? "bg-shade-f9fafb!" : "bg-shade-fafbff!",
              )}
              style={{
                border: `1px solid ${
                  t.done
                    ? "var(--color-neutral-bg)"
                    : "var(--color-shade-e8edff)"
                }`,
              }}
            >
              <div
                className={cn(
                  "mt-0.5 w-4 h-4 rounded flex items-center justify-center shrink-0",
                  t.done ? "bg-success-bg!" : "bg-brand-light!",
                )}
                style={{
                  border: t.done
                    ? "1.5px solid var(--color-success)"
                    : "1.5px solid var(--color-brand)",
                }}
              >
                {t.done && (
                  <LucideCheck
                    width="10"
                    height="10"
                    color="var(--color-success)"
                    strokeWidth={1.7}
                  />
                )}
              </div>
              <Text
                className={cn(
                  "text-sm",
                  t.done ? "text-shade-9ca3af!" : "text-body!",
                  "preserve-1",
                )}
                style={{ textDecoration: t.done ? "line-through" : "none" }}
              >
                {t.label}
              </Text>
            </div>
          ))}
        </div>
      </div>
      </>}
    </div>
  )
}
