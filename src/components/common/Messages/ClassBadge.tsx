import cn from "@/utils/cn"

import type { Classification } from "@/types/Messages"
import { CLASS_CONFIG } from "@/mock/Messages"
export default function ClassBadge({ c }: { c: Classification }) {
  const cfg = CLASS_CONFIG[c]
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold",
        "preserve-1",
      )}
      style={{ background: cfg.bg, color: cfg.color }}
    >
      <span
        className="w-1.5 h-1.5 rounded-full shrink-0"
        style={{ background: cfg.dot }}
      />
      {cfg.label}
    </span>
  )
}
