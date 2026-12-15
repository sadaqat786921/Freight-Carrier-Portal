import Button from "@/components/ui/Button"
import InputControl from "@/components/ui/InputControl"
import TextareaControl from "@/components/ui/TextareaControl"
import Text from "@/components/ui/Text"

import type { Provider } from "@/types/ProviderPipeline"
import { formFields } from "@/mock/ProviderPipeline"
export default function CapabilityForm({
  provider,
  preview,
  onBack,
  onPreview,
  onSend,
}: {
  provider: Provider
  preview: boolean
  onBack: () => void
  onPreview: () => void
  onSend: () => void
}) {
  return (
    <div className="h-full overflow-auto bg-canvas">
      <div className="sticky top-0 z-10 flex items-center border-b border-border bg-white px-6 py-4">
        <Button
          onClick={onBack}
          className="rounded-lg bg-neutral-bg px-3 py-2 text-sm font-semibold"
        >
          ← {preview ? "Edit Form" : "Opportunity"}
        </Button>
        <div className="ml-4">
          <Text as="h2" className="font-bold">
            {preview ? "Provider Form Preview" : "Compose Capability Form"}
          </Text>
          <Text className="text-xs text-shade-9ca3af">
            {preview
              ? "This is exactly what the provider will see"
              : `Pre-filled for ${provider.company}`}
          </Text>
        </div>
        {!preview && (
          <Button
            onClick={onPreview}
            className="ml-auto rounded-lg border border-brand px-4 py-2 text-sm font-bold text-brand"
          >
            Preview Form
          </Button>
        )}
        <Button
          onClick={onSend}
          className={`${
            preview ? "ml-auto" : "ml-2"
          } rounded-lg bg-brand px-5 py-2 text-sm font-bold text-white`}
        >
          Send Form
        </Button>
      </div>
      <div className="mx-auto max-w-4xl p-6">
        <div className="rounded-2xl bg-white p-8 shadow-sm">
          <div className="mb-7 border-b border-border pb-6">
            <Text className="text-xs font-bold uppercase tracking-widest text-brand">
              Extria provider network
            </Text>
            <Text as="h1" className="mt-2 text-2xl font-bold">
              Transportation Provider Capability Form
            </Text>
            <Text className="mt-2 text-sm leading-6 text-muted">
              Please confirm your company, fleet and operating capabilities.
              Your answers help our team match suitable freight requests.
            </Text>
            <div className="mt-4 rounded-lg bg-shade-f5f8ff px-4 py-3 text-sm">
              <b>Contact:</b> {provider.contact} · {provider.company}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-5">
            {formFields.map(([label, type], index) => (
              <label
                key={label}
                className={type === "textarea" ? "col-span-2" : ""}
              >
                <span className="text-xs font-semibold uppercase tracking-wide text-muted">
                  {index + 1}. {label}
                </span>
                {type.includes(",") ? (
                  <div className="mt-2 flex min-h-11 flex-wrap gap-2 rounded-lg border border-shade-d1d5db p-2">
                    {type.split(", ").map((option) => (
                      <span
                        key={option}
                        className="rounded-md bg-neutral-bg px-2.5 py-1.5 text-xs text-muted"
                      >
                        {option}
                      </span>
                    ))}
                  </div>
                ) : type === "Confirmation required" ? (
                  <div className="mt-2 flex h-11 items-center gap-5 rounded-lg border border-shade-d1d5db px-3 text-sm text-muted">
                    <span>○ Yes, confirmed</span>
                    <span>○ Documentation available</span>
                  </div>
                ) : type === "textarea" ? (
                  <TextareaControl
                    disabled={preview}
                    placeholder="Share any additional fleet or operating details"
                    className="mt-2 h-24 w-full resize-none rounded-lg border border-shade-d1d5db p-3"
                  />
                ) : (
                  <InputControl
                    disabled={preview}
                    defaultValue={
                      label === "Company legal name"
                        ? provider.company
                        : label.includes("HQ")
                          ? provider.location
                          : ""
                    }
                    type={type}
                    className="mt-2 h-11 w-full rounded-lg border border-shade-d1d5db px-3"
                  />
                )}
              </label>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
