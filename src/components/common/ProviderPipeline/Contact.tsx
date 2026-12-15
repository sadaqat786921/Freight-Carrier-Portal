import Text from "@/components/ui/Text"

import type { Provider } from "@/types/ProviderPipeline"
export default function Contact({ provider }: { provider: Provider }) {
  return (
    <div className="flex items-center gap-4 rounded-xl border border-border p-4">
      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-light font-bold text-brand">
        {provider.contact
          .split(" ")
          .map((x) => x[0])
          .join("")}
      </div>
      <div className="flex-1">
        <b>{provider.contact}</b>
        <Text className="text-sm text-shade-9ca3af">{provider.role}</Text>
      </div>
      <div>
        <Text className="text-sm font-medium">{provider.email}</Text>
        <Text className="mt-1 text-xs font-semibold text-shade-059669">
          ✓ Verified email
        </Text>
      </div>
    </div>
  )
}
