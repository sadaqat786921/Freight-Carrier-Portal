import { useState, type ReactNode } from "react"
import { Search as LucideSearch, X } from "lucide-react"
import Button from "@/components/ui/Button"
import InputControl from "@/components/ui/InputControl"
import Table from "@/components/ui/Table"
import Text from "@/components/ui/Text"
import Badge from "@/components/ui/Badge"
import cn from "@/utils/cn"

/* ---------- Status pills ---------- */
type Variant = "brand" | "success" | "warning" | "danger" | "neutral" | "purple"
const statusMap: Record<string, Variant> = {
  Active: "success",
  Verified: "success",
  Passed: "success",
  Paid: "success",
  Delivered: "success",
  Valid: "success",
  Accepted: "success",
  Approved: "success",
  Resolved: "success",
  Closed: "success",
  Healthy: "success",
  On: "success",
  "On Time": "success",
  Invited: "brand",
  "In Transit": "brand",
  "On the Road": "brand",
  Assigned: "brand",
  Open: "brand",
  "Ready to Approve": "brand",
  "Choose Funding": "warning",
  "With Transcash": "purple",
  "Paid Early": "brand",
  Scheduled: "neutral",
  "Choose how to be paid": "warning",
  "Waiting for EXTRIA": "purple",
  "Being paid": "brand",
  "ID Check": "warning",
  "Picked Up": "brand",
  "Waiting for approval": "warning",
  Signed: "success",
  Missed: "danger",
  Completed: "success",
  Available: "success",
  Maintenance: "warning",
  Current: "success",
  Never: "neutral",
  Settled: "success",
  "Credit Note Sent": "success",
  Replaced: "neutral",
  "At delivery": "neutral",
  "Ready to Check": "brand",
  "Missing Info": "warning",
  "Possible Duplicate": "warning",
  "Not a Customer": "neutral",
  "Sent to Sales": "purple",
  "Asked Customer": "brand",
  Created: "success",
  "Out of Date": "warning",
  Connected: "success",
  Repaid: "success",
  "Carrier paid": "brand",
  "Offer received": "warning",
  Sent: "brand",
  Live: "brand",
  Verifying: "warning",
  "Needs Review": "warning",
  Pending: "warning",
  "Waiting for Carrier": "warning",
  "Expiring Soon": "warning",
  "At Risk": "warning",
  Waiting: "warning",
  Medium: "warning",
  Draft: "warning",
  "New Request": "purple",
  Escalated: "purple",
  "With Manager": "purple",
  "Sent to a Person": "purple",
  Checking: "brand",
  "Reply sent": "brand",
  Investigating: "warning",
  Blocked: "danger",
  "Off today": "neutral",
  "Branding Partner": "purple",
  "On Hold": "danger",
  Failed: "danger",
  Rejected: "danger",
  Expired: "danger",
  Problem: "danger",
  Overdue: "danger",
  High: "danger",
  Inactive: "neutral",
  "Not Started": "neutral",
  Low: "neutral",
  Off: "neutral",
  Paused: "neutral",
  "New offer": "warning",
  Applied: "brand",
  "Wrap booked": "warning",
  "Photos sent": "brand",
  Branded: "purple",
  Declined: "danger",
  Disputed: "warning",
  Adjusted: "success",
  "Good match": "success",
  "Not available today": "neutral",
  "Upload your invoice": "warning",
  "Delivery running": "neutral",
}
export function Status({ value, dot = true }: { value: string; dot?: boolean }) {
  return (
    <Badge variant={statusMap[value] || "neutral"} dot={dot} className="whitespace-nowrap">
      {value}
    </Badge>
  )
}

/* ---------- Avatars ---------- */
const avatarColors = [
  ["#E0E7FF", "#315BEA"],
  ["#DCFCE7", "#15803D"],
  ["#FEF3C7", "#B45309"],
  ["#F3E8FF", "#7C3AED"],
  ["#CFFAFE", "#0E7490"],
  ["#FEE2E2", "#B91C1C"],
]
export function Initials({
  name,
  size = 36,
  square = true,
}: {
  name: string
  size?: number
  square?: boolean
}) {
  const parts = name.replace(/[^A-Za-z ]/g, "").split(" ").filter(Boolean)
  const text = (parts[0]?.[0] || "") + (parts[1]?.[0] || parts[0]?.[1] || "")
  const c = avatarColors[name.length % avatarColors.length]
  return (
    <div
      className={cn(
        "flex shrink-0 items-center justify-center font-bold",
        square ? "rounded-lg" : "rounded-full",
      )}
      style={{
        width: size,
        height: size,
        background: c[0],
        color: c[1],
        fontSize: size > 44 ? 18 : 12,
      }}
    >
      {text.toUpperCase()}
    </div>
  )
}

/* ---------- Page scaffolding ---------- */
export function Page({ children }: { children: ReactNode }) {
  return (
    <div className="h-full overflow-auto bg-canvas">
      <div className="flex flex-col gap-5 p-6">{children}</div>
    </div>
  )
}

export function PageHead({
  title,
  sub,
  right,
}: {
  title: string
  sub?: string
  right?: ReactNode
}) {
  return (
    <div className="flex min-h-9 items-center justify-between gap-4">
      <div>
        <Text as="h2" className="sr-only">
          {title}
        </Text>
        {sub && <Text className="text-sm text-muted">{sub}</Text>}
      </div>
      {right && <div className="flex items-center gap-2">{right}</div>}
    </div>
  )
}

export function Panel({
  title,
  right,
  children,
  className,
  pad = true,
}: {
  title?: ReactNode
  right?: ReactNode
  children: ReactNode
  className?: string
  pad?: boolean
}) {
  return (
    <div className={cn("rounded-2xl bg-white preserve-2", pad && "p-5", className)}>
      {(title || right) && (
        <div className={cn("mb-4 flex items-center justify-between", !pad && "px-5 pt-5")}>
          {title && (
            <Text as="h3" className="text-base font-bold text-heading">
              {title}
            </Text>
          )}
          {right}
        </div>
      )}
      {children}
    </div>
  )
}

export function Stat({
  label,
  value,
  sub,
  subColor = "var(--color-muted)",
  pill,
  pillVariant = "brand",
  onClick,
}: {
  label: string
  value: ReactNode
  sub?: string
  subColor?: string
  pill?: string
  pillVariant?: Variant
  onClick?: () => void
}) {
  return (
    <div
      onClick={onClick}
      className={cn(
        "flex flex-col gap-3 rounded-2xl bg-white p-5 preserve-2",
        onClick && "cursor-pointer transition-shadow hover:shadow-md",
      )}
    >
      <div className="flex items-center justify-between">
        <Text className="text-sm font-medium text-muted">{label}</Text>
        {pill && <Badge variant={pillVariant}>{pill}</Badge>}
      </div>
      <Text className="text-4xl font-bold tabular-nums text-heading">{value}</Text>
      {sub && (
        <Text className="text-xs font-semibold" style={{ color: subColor }}>
          {sub}
        </Text>
      )}
    </div>
  )
}

/* ---------- Buttons ---------- */
export function Btn({
  children,
  onClick,
  kind = "primary",
  icon,
  className,
  disabled,
}: {
  children: ReactNode
  onClick?: () => void
  kind?: "primary" | "outline" | "ghost" | "danger" | "success" | "soft"
  icon?: ReactNode
  className?: string
  disabled?: boolean
}) {
  const k = {
    primary: "bg-brand text-white hover:bg-brand-hover",
    outline: "border border-border bg-white text-body hover:border-brand hover:text-brand",
    ghost: "text-brand hover:bg-brand-light",
    danger: "bg-danger-bg text-danger hover:bg-shade-fecaca",
    success: "bg-shade-059669 text-white hover:bg-shade-047857",
    soft: "bg-brand-light text-brand hover:bg-shade-c7d7fd",
  }[kind]
  return (
    <Button
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "inline-flex h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg px-4 text-sm font-bold transition-colors disabled:cursor-not-allowed disabled:opacity-50",
        k,
        className,
      )}
    >
      {icon}
      {children}
    </Button>
  )
}

/* ---------- Toolbar / search ---------- */
export function SearchBox({
  value,
  onChange,
  placeholder,
}: {
  value: string
  onChange: (v: string) => void
  placeholder: string
}) {
  return (
    <div className="flex h-10 min-w-[260px] flex-1 items-center gap-2 rounded-lg bg-surface px-3">
      <LucideSearch width="16" height="16" color="var(--color-shade-9ca3af)" strokeWidth={1.7} />
      <InputControl
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-transparent text-sm outline-none"
      />
    </div>
  )
}

export function Chips<T extends string>({
  options,
  value,
  onChange,
  counts,
}: {
  options: readonly T[]
  value: T
  onChange: (v: T) => void
  counts?: Partial<Record<T, number>>
}) {
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      {options.map((o) => (
        <Button
          key={o}
          onClick={() => onChange(o)}
          className={cn(
            "rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors",
            value === o
              ? "border-brand bg-brand-light text-brand"
              : "border-border bg-white text-muted hover:text-body",
          )}
        >
          {o}
          {counts?.[o] !== undefined && (
            <span className="ml-1.5 opacity-70">{counts[o]}</span>
          )}
        </Button>
      ))}
    </div>
  )
}

export function Toolbar({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-wrap items-center gap-3 rounded-xl border border-border bg-white p-3">
      {children}
    </div>
  )
}

/* ---------- Tables ---------- */
export function DataTable({
  head,
  children,
  empty,
  isEmpty,
}: {
  head: string[]
  children: ReactNode
  empty?: string
  isEmpty?: boolean
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-white shadow-sm">
      <Table className="w-full">
        <thead>
          <tr className="border-b border-border bg-shade-fafbff">
            {head.map((h) => (
              <th
                key={h}
                className="px-5 py-3.5 text-left text-[11px] font-bold uppercase tracking-wide text-muted"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {children}
          {isEmpty && (
            <tr>
              <td colSpan={head.length} className="px-5 py-14 text-center text-sm text-shade-9ca3af">
                {empty || "Nothing here yet."}
              </td>
            </tr>
          )}
        </tbody>
      </Table>
    </div>
  )
}
export function Row({ children, onClick }: { children: ReactNode; onClick?: () => void }) {
  return (
    <tr
      onClick={onClick}
      className={cn(
        "border-b border-neutral-bg transition-colors last:border-0",
        onClick && "cursor-pointer hover:bg-shade-f8faff",
      )}
    >
      {children}
    </tr>
  )
}
export function Td({ children, className }: { children?: ReactNode; className?: string }) {
  return <td className={cn("px-5 py-4 text-sm text-body", className)}>{children}</td>
}
export function TwoLine({ top, bottom }: { top: ReactNode; bottom?: ReactNode }) {
  return (
    <div>
      <Text className="text-sm font-bold text-heading">{top}</Text>
      {bottom && <Text className="mt-0.5 text-xs text-shade-9ca3af">{bottom}</Text>}
    </div>
  )
}

/* ---------- Detail page shell ---------- */
export function DetailShell({
  backLabel,
  onBack,
  crumb,
  status,
  actions,
  header,
  tabs,
  tab,
  setTab,
  children,
}: {
  backLabel: string
  onBack: () => void
  crumb: string
  status?: ReactNode
  actions?: ReactNode
  header: ReactNode
  tabs: [string, string][]
  tab: string
  setTab: (t: string) => void
  children: ReactNode
}) {
  return (
    <div className="flex h-full flex-col overflow-hidden bg-canvas">
      <div className="flex items-center gap-3 border-b border-border bg-white px-6 py-3">
        <Button onClick={onBack} className="rounded-lg bg-neutral-bg px-3 py-2 text-sm font-semibold">
          ← {backLabel}
        </Button>
        <span className="text-shade-d1d5db">/</span>
        <b className="text-heading">{crumb}</b>
        {status}
        <div className="ml-auto flex gap-2">{actions}</div>
      </div>
      <div className="flex-1 overflow-auto p-6">
        <div className="mx-auto max-w-6xl">
          <div className="rounded-2xl bg-white p-6 shadow-sm">{header}</div>
          <div className="mt-5 overflow-hidden rounded-2xl bg-white shadow-sm">
            <div className="flex overflow-x-auto border-b border-neutral-bg">
              {tabs.map(([id, label]) => (
                <Button
                  key={id}
                  onClick={() => setTab(id)}
                  className={cn(
                    "whitespace-nowrap px-5 py-4 text-sm font-semibold",
                    tab === id ? "text-brand!" : "text-shade-9ca3af!",
                  )}
                  style={{ borderBottom: `2px solid ${tab === id ? "var(--color-brand)" : "transparent"}` }}
                >
                  {label}
                </Button>
              ))}
            </div>
            <div className="p-6">{children}</div>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ---------- Key/value grid ---------- */
export function KV({ items, cols = 3 }: { items: [string, ReactNode][]; cols?: number }) {
  return (
    <div className="grid gap-x-6 gap-y-5" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0,1fr))` }}>
      {items.map(([k, v]) => (
        <div key={k}>
          <Text className="text-[11px] font-bold uppercase tracking-wide text-shade-9ca3af">{k}</Text>
          <div className="mt-1 text-sm font-semibold text-heading">{v}</div>
        </div>
      ))}
    </div>
  )
}

export function SubTitle({ children, right }: { children: ReactNode; right?: ReactNode }) {
  return (
    <div className="mb-3 flex items-center justify-between">
      <Text className="text-[11px] font-bold uppercase tracking-wide text-muted">{children}</Text>
      {right}
    </div>
  )
}

export function Bar({ value, color = "var(--color-brand)" }: { value: number; color?: string }) {
  return (
    <div className="h-1.5 w-full overflow-hidden rounded-full bg-neutral-bg">
      <div className="h-full rounded-full" style={{ width: `${value}%`, background: color }} />
    </div>
  )
}

export function Check({ ok, label, sub, state }: { ok?: boolean; label: string; sub?: string; state?: string }) {
  const s = state || (ok ? "Passed" : "Needs Review")
  return (
    <div className="flex items-center justify-between rounded-xl border border-border px-4 py-3">
      <div>
        <Text className="text-sm font-semibold text-heading">{label}</Text>
        {sub && <Text className="mt-0.5 text-xs text-muted">{sub}</Text>}
      </div>
      <Status value={s} />
    </div>
  )
}

export function Timeline({ items }: { items: { when: string; text: string; who?: string; color?: string }[] }) {
  return (
    <div className="flex flex-col">
      {items.map((a, i) => (
        <div key={i} className="flex gap-4">
          <div className="flex flex-col items-center">
            <div className="mt-1.5 h-2.5 w-2.5 rounded-full" style={{ background: a.color || "var(--color-brand)" }} />
            {i < items.length - 1 && <div className="w-px flex-1 bg-border" />}
          </div>
          <div className="pb-5">
            <Text className="text-sm font-semibold text-heading">{a.text}</Text>
            <Text className="mt-0.5 text-xs text-muted">
              {a.when}
              {a.who ? ` · ${a.who}` : ""}
            </Text>
          </div>
        </div>
      ))}
    </div>
  )
}

export function AIBox({ title = "AI Helper", children }: { title?: string; children: ReactNode }) {
  return (
    <div className="rounded-xl border border-shade-c7d7fd bg-shade-f0f4ff p-4">
      <div className="mb-1.5 flex items-center gap-2">
        <span className="rounded-md bg-brand px-1.5 py-0.5 text-[10px] font-bold text-white">AI</span>
        <Text className="text-sm font-bold text-heading">{title}</Text>
      </div>
      <div className="text-sm leading-relaxed text-body">{children}</div>
    </div>
  )
}

/* ---------- Modal ---------- */
export function Modal({
  title,
  sub,
  onClose,
  children,
  footer,
  width = 480,
}: {
  title: string
  sub?: string
  onClose: () => void
  children: ReactNode
  footer?: ReactNode
  width?: number
}) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-6"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="max-h-full overflow-auto rounded-2xl bg-white p-6 shadow-xl" style={{ width }}>
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <Text as="h3" className="text-base font-bold text-heading">{title}</Text>
            {sub && <Text className="mt-0.5 text-xs text-muted">{sub}</Text>}
          </div>
          <Button onClick={onClose} className="rounded-lg p-1 text-muted hover:bg-neutral-bg">
            <X size={16} />
          </Button>
        </div>
        {children}
        {footer && <div className="mt-6 flex justify-end gap-2">{footer}</div>}
      </div>
    </div>
  )
}

export function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-xs font-semibold text-body">{label}</span>
      {children}
    </label>
  )
}
export const inputCls =
  "h-10 w-full rounded-lg border border-border bg-white px-3 text-sm text-heading outline-none focus:border-brand"

/* ---------- Toast ---------- */
export function useToast(): [ReactNode, (msg: string) => void] {
  const [msg, setMsg] = useState<string | null>(null)
  const show = (m: string) => {
    setMsg(m)
    window.setTimeout(() => setMsg(null), 2600)
  }
  const node = msg ? (
    <div className="fixed bottom-6 left-1/2 z-[60] -translate-x-1/2 rounded-xl bg-sidebar px-5 py-3 text-sm font-semibold text-white shadow-xl">
      {msg}
    </div>
  ) : null
  return [node, show]
}

export function Toggle({ on, onChange }: { on: boolean; onChange?: (v: boolean) => void }) {
  return (
    <Button
      onClick={() => onChange?.(!on)}
      className={cn("relative h-5 w-9 shrink-0 rounded-full transition-colors", on ? "bg-brand" : "bg-shade-d1d5db")}
    >
      <span
        className="absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-all"
        style={{ left: on ? 18 : 2 }}
      />
    </Button>
  )
}
