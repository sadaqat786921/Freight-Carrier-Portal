import type { ReactNode } from "react"
import cn from "@/utils/cn"
import InputControl from "@/components/ui/InputControl"

export default function DesignInput({
  type = "text",
  value,
  onChange,
  placeholder,
  className = "",
  suffix,
}: {
  type?: string
  value: string
  onChange: (value: string) => void
  placeholder?: string
  className?: string
  suffix?: ReactNode
}) {
  return (
    <div className={cn("group relative w-full h-control", className)}>
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none rounded-control border-control border-border group-focus-within:border-brand transition-colors"
      />
      <InputControl
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
        className={cn(
          "w-full h-full outline-none rounded-control bg-shade-f8f9ff text-sidebar px-control-inset font-body text-sm font-medium border-none",
          suffix && "pr-10",
        )}
      />
      {suffix && (
        <div className="absolute right-3 top-1/2 -translate-y-1/2">
          {suffix}
        </div>
      )}
    </div>
  )
}
