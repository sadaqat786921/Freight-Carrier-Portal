import { notify } from "@/components/ui/Toaster"
import Button from "@/components/ui/Button"
import Text from "@/components/ui/Text"

import type { Provider } from "@/types/ProviderMyLeads"
import Badge from "@/components/common/ProviderMyLeads/Badge"
export default function Contacts({ provider }: { provider: Provider }) {
  return (
    <div className="rounded-xl border border-border p-4">
      <div className="flex items-center gap-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-light font-bold text-brand">
          {provider.contact
            .split(" ")
            .map((x) => x[0])
            .join("")}
        </div>
        <div className="flex-1">
          <Text className="font-semibold">{provider.contact}</Text>
          <Text className="text-sm text-shade-9ca3af">{provider.role}</Text>
        </div>
        <div>
          <Text className="text-sm font-medium">{provider.email}</Text>
          <div className="mt-1">
            <Badge tone="green">Verified email</Badge>
          </div>
        </div>
        <Button onClick={() => notify(`Email draft opened for ${provider.contact}`)} className="rounded-lg bg-brand px-4 py-2 text-sm font-bold text-white">
          Send Email
        </Button>
      </div>
    </div>
  )
}
