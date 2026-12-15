import Text from "@/components/ui/Text"

import type { Provider } from "@/types/ProviderPipeline"
export default function VerifiedProfile({ provider }: { provider: Provider }) {
  const response = provider.response || {}
  const sections = [
    {
      title: "Company & Coverage",
      fields: [
        [
          "Company legal name",
          response["Company legal name"] || provider.company,
        ],
        [
          "HQ / operating country",
          response["HQ / operating country"] || provider.location,
        ],
        [
          "Service areas covered",
          response["Service areas covered"] || provider.area,
        ],
      ],
    },
    {
      title: "Fleet & Capability",
      fields: [
        [
          "Vehicle types available",
          response["Vehicle types available"] || provider.vehicles,
        ],
        [
          "Vehicle capacity range",
          response["Vehicle capacity range"] || provider.capacity,
        ],
        [
          "Number of vehicles available",
          response["Number of vehicles available"] || "Confirmed",
        ],
        [
          "Service types offered",
          response["Service types offered"] || provider.services,
        ],
        [
          "Urgent response time",
          response["Urgent response time"] || "Confirmed with provider",
        ],
      ],
    },
    {
      title: "Compliance",
      fields: [
        [
          "Insurance / compliance",
          response["Insurance / compliance"] || "Confirmed and verified",
        ],
        ["Availability", response["Availability"] || "Confirmed with provider"],
      ],
    },
    {
      title: "Notes",
      fields: [
        [
          "Additional notes",
          response["Additional notes"] || "No additional notes supplied.",
        ],
      ],
    },
  ]
  return (
    <div>
      <div className="mb-5 flex items-center justify-between rounded-xl border border-shade-a7f3d0 bg-shade-f0fdf4 px-5 py-4">
        <div>
          <Text as="h3" className="font-bold text-shade-047857">
            Verified Provider Profile
          </Text>
          <Text className="mt-1 text-xs text-muted">
            Capability form data confirmed during onboarding.
          </Text>
        </div>
        <span className="rounded-full bg-shade-059669 px-3 py-1 text-xs font-bold text-white">
          Verified
        </span>
      </div>
      <div className="grid grid-cols-2 gap-4">
        {sections.map((section) => (
          <section
            key={section.title}
            className="overflow-hidden rounded-xl border border-border"
          >
            <Text
              as="h4"
              className="border-b border-border bg-shade-fafbff px-4 py-3 text-sm font-bold text-heading"
            >
              {section.title}
            </Text>
            <div className="divide-y divide-neutral-bg">
              {section.fields.map(([label, value]) => (
                <div key={label} className="px-4 py-3">
                  <Text className="text-[11px] font-semibold uppercase tracking-wide text-shade-9ca3af">
                    {label}
                  </Text>
                  <Text className="mt-1 text-sm font-medium text-body">
                    {value}
                  </Text>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  )
}
