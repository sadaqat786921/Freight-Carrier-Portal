import Text from "@/components/ui/Text"

import type { Provider } from "@/types/ProviderPipeline"
export default function Intelligence({ provider }: { provider: Provider }) {
  return (
    <div className="divide-y divide-neutral-bg">
      {[
        [
          "Company description",
          `${provider.company} provides road freight services from ${provider.location}.`,
          "Verified",
        ],
        [
          "Vehicle availability",
          provider.vehicles,
          provider.formReturned ? "Provider submitted" : "Verified",
        ],
        ["Freight capabilities", provider.services, "Inferred"],
        ["Service areas", provider.area, "Verified"],
      ].map(([label, value, source]) => (
        <div key={label} className="grid grid-cols-[180px_1fr_130px] py-4">
          <b className="text-sm">{label}</b>
          <Text className="text-sm text-muted">{value}</Text>
          <span className="w-fit rounded-full bg-success-bg px-2.5 py-1 text-xs font-semibold text-shade-15803d">
            {source}
          </span>
        </div>
      ))}
    </div>
  )
}
