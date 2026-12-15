import cn from "@/utils/cn"
import { ArrowRight as LucideArrowRight } from "lucide-react"

export default function ArrowSep() {
  return (
    <div
      className={cn(
        "flex items-center justify-center shrink-0",
        "preserve-258",
      )}
    >
      <LucideArrowRight
        width="16"
        height="16"
        color="var(--color-shade-9ca3af)"
        strokeWidth={1.7}
      />
    </div>
  )
}
