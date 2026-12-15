import { LayoutGrid as LucideLayoutGrid } from "lucide-react"

export default function SectionIcon({ id }: { id: string }) {
  const icons: Record<string, React.ReactNode> = {
    dashboard: <LucideLayoutGrid width="14" height="14" strokeWidth={1.7} />,
    "find-leads": <LucideLayoutGrid width="14" height="14" strokeWidth={1.7} />,
    "my-leads": <LucideLayoutGrid width="14" height="14" strokeWidth={1.7} />,
    pipeline: <LucideLayoutGrid width="14" height="14" strokeWidth={1.7} />,
    messages: <LucideLayoutGrid width="14" height="14" strokeWidth={1.7} />,
    reports: <LucideLayoutGrid width="14" height="14" strokeWidth={1.7} />,
  }
  return <>{icons[id] ?? null}</>
}
