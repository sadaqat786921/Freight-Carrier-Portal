import {
  ProviderMyLeadsData2,
  ProviderMyLeadsData3,
  ProviderMyLeadsData4,
  ProviderMyLeadsData5,
} from "@/mock/ProviderMyLeads"

export default function Badge({
  children,
  tone,
}: {
  children: React.ReactNode
  tone: "blue" | "green" | "amber" | "gray"
}) {
  const colors = {
    blue: ProviderMyLeadsData2,
    green: ProviderMyLeadsData3,
    amber: ProviderMyLeadsData4,
    gray: ProviderMyLeadsData5,
  }[tone]
  return (
    <span
      className="inline-flex rounded-full px-2.5 py-1 text-xs font-semibold"
      style={{ background: colors[0], color: colors[1] }}
    >
      {children}
    </span>
  )
}
