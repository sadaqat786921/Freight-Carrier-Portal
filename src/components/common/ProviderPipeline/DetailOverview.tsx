import { ProviderPipelineData2 } from "@/mock/ProviderPipeline"
import Text from "@/components/ui/Text"

import type { Provider } from "@/types/ProviderPipeline"
import FormResponse from "@/components/common/ProviderPipeline/FormResponse"
export default function DetailOverview({ provider }: { provider: Provider }) {
  return (
    <div className="grid grid-cols-[1.2fr_.8fr] gap-6">
      <div>
        <Text as="h3" className="mb-4 font-bold">
          {provider.stage === "Onboarded"
            ? "Verified provider capabilities"
            : "Capabilities"}
        </Text>
        <div className="grid grid-cols-2 gap-3">
          {[
            ["Service areas", provider.area],
            ["Vehicle types", provider.vehicles],
            ["Capacity", provider.capacity],
            ["Services", provider.services],
          ].map(([label, value]) => (
            <div
              key={label}
              className="rounded-xl border border-border bg-shade-fafbff p-4"
            >
              <Text className="text-xs font-semibold uppercase text-shade-9ca3af">
                {label}
              </Text>
              <Text className="mt-1 text-sm font-semibold">{value}</Text>
              {provider.stage === "Onboarded" && (
                <Text className="mt-2 text-xs font-medium text-shade-059669">
                  Provider submitted
                </Text>
              )}
            </div>
          ))}
        </div>
      </div>
      <div className="rounded-xl border border-shade-bfdbfe bg-shade-f5f8ff p-5">
        <div className="mb-4 flex justify-between">
          <b>Provider fit reasons</b>
          <span className="rounded-full bg-shade-dbeafe px-2 py-1 text-xs font-bold text-brand">
            {provider.score} / 100
          </span>
        </div>
        {ProviderPipelineData2.map((reason) => (
          <Text key={reason} className="mb-3 text-sm text-body">
            <span className="mr-2 font-bold text-shade-059669">✓</span>
            {reason}
          </Text>
        ))}
      </div>
      {provider.formReturned && provider.response && (
        <div className="col-span-2 mt-2">
          <FormResponse response={provider.response} />
        </div>
      )}
    </div>
  )
}
