import Text from "@/components/ui/Text"

import type { Provider } from "@/types/ProviderPipeline"
import Timeline from "@/components/common/ProviderPipeline/Timeline"
export default function Communication({ provider }: { provider: Provider }) {
  const contacts = provider.activity.filter(
    (item) =>
      item.title.includes("email") ||
      item.title.includes("Call") ||
      item.title.includes("reply") ||
      item.title.includes("form"),
  )
  return (
    <div>
      {contacts.length ? (
        <Timeline activity={contacts} />
      ) : (
        <div className="py-12 text-center">
          <Text className="font-semibold">No communication yet</Text>
          <Text className="mt-1 text-sm text-shade-9ca3af">
            Send an email or log a call to begin the relationship.
          </Text>
        </div>
      )}
    </div>
  )
}
