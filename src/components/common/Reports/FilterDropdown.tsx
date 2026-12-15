import cn from "@/utils/cn"
import { Plus as LucidePlus } from "lucide-react"
import Button from "@/components/ui/Button"
import { useState } from "react"

export default function FilterDropdown({
  label,
  value,
  options,
  onChange,
}: {
  label: string
  value: string | null
  options: string[]
  onChange: (v: string | null) => void
}) {
  const [open, setOpen] = useState(false)
  const active = value !== null
  return (
    <div className="relative">
      <Button
        onClick={() => setOpen((o) => !o)}
        className={cn(
          "flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium",
          active ? "bg-shade-eef2ff!" : "bg-white!",
          active ? "text-brand!" : "text-body!",
          "preserve-1",
        )}
        style={{
          border: `1px solid ${
            active ? "var(--color-brand)" : "var(--color-border)"
          }`,
        }}
      >
        <span>
          {label}
          {active ? `: ${value}` : ""}
        </span>
        <LucidePlus width="10" height="10" strokeWidth={1.7} />
      </Button>
      {open && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} />
          <div
            className={cn(
              "absolute top-full mt-1 left-0 z-20 rounded-xl overflow-hidden py-1",
              "bg-white!",
              "preserve-118",
            )}
          >
            <Button
              className={cn(
                "w-full text-left px-4 py-2.5 text-sm",
                value === null ? "text-brand!" : "text-muted!",
                "preserve-119",
              )}
              style={{ fontWeight: value === null ? 600 : 400 }}
              onClick={() => {
                onChange(null)
                setOpen(false)
              }}
            >
              All {label}s
            </Button>
            {options.map((opt) => (
              <Button
                key={opt}
                className={cn(
                  "w-full text-left px-4 py-2.5 text-sm",
                  value === opt ? "text-brand!" : "text-body!",
                  "preserve-120",
                )}
                style={{
                  fontWeight: value === opt ? 600 : 400,
                  background:
                    value === opt ? "var(--color-shade-f5f8ff)" : "none",
                }}
                onMouseEnter={(e) => {
                  if (value !== opt)
                    (e.currentTarget as HTMLElement).style.background =
                      "var(--color-shade-f9fafb)"
                }}
                onMouseLeave={(e) => {
                  ;(e.currentTarget as HTMLElement).style.background =
                    value === opt ? "var(--color-shade-f5f8ff)" : "none"
                }}
                onClick={() => {
                  onChange(opt)
                  setOpen(false)
                }}
              >
                {opt}
              </Button>
            ))}
          </div>
        </>
      )}
    </div>
  )
}
