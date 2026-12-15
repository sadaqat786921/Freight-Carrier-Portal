import Text from "@/components/ui/Text"

export default function FormResponse({
  response,
}: {
  response: Record<string, string>
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-shade-a7f3d0">
      <div className="flex items-center bg-shade-f0fdf4 px-5 py-4">
        <div>
          <Text as="h3" className="font-bold text-shade-047857">
            Form Response
          </Text>
          <Text className="mt-0.5 text-xs text-muted">
            Returned by provider · Read-only
          </Text>
        </div>
        <span className="ml-auto rounded-full bg-shade-d1fae5 px-2.5 py-1 text-xs font-bold text-shade-047857">
          Complete
        </span>
      </div>
      <div className="grid grid-cols-2 gap-px bg-border">
        {Object.entries(response).map(([label, value]) => (
          <div key={label} className="bg-white p-4">
            <Text className="text-xs font-semibold uppercase text-shade-9ca3af">
              {label}
            </Text>
            <Text className="mt-1.5 text-sm font-medium text-heading">
              {value}
            </Text>
          </div>
        ))}
      </div>
    </div>
  )
}
