import type { Classification } from "@/types/ProviderMessages"
import { badgeTheme } from "@/mock/ProviderMessages"
export default function ClassBadge({ value }: { value: Classification }) {
  const theme = badgeTheme[value]
  return (
    <span
      className="inline-flex rounded-full px-2.5 py-1 text-xs font-semibold"
      style={{ background: theme[0], color: theme[1] }}
    >
      {value}
    </span>
  )
}
