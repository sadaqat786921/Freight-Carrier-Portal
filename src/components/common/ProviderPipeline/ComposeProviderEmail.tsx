import Button from "@/components/ui/Button"
import InputControl from "@/components/ui/InputControl"
import TextareaControl from "@/components/ui/TextareaControl"
import Text from "@/components/ui/Text"

import type { Provider } from "@/types/ProviderPipeline"
export default function ComposeProviderEmail({
  provider,
  onBack,
  onSend,
}: {
  provider: Provider
  onBack: () => void
  onSend: () => void
}) {
  return (
    <div className="h-full overflow-auto bg-canvas">
      <div className="flex items-center border-b border-border bg-white px-6 py-4">
        <Button
          onClick={onBack}
          className="rounded-lg bg-neutral-bg px-3 py-2 text-sm font-semibold"
        >
          ← Opportunity
        </Button>
        <Text as="h2" className="ml-4 font-bold">
          Compose Email
        </Text>
        <Button
          onClick={onSend}
          className="ml-auto rounded-lg bg-brand px-5 py-2.5 text-sm font-bold text-white"
        >
          Send Email
        </Button>
      </div>
      <div className="mx-auto max-w-4xl p-6">
        <div className="rounded-2xl bg-white p-6 shadow-sm">
          <div className="grid grid-cols-[80px_1fr] items-center gap-y-4 border-b border-border pb-5 text-sm">
            <b className="text-muted">To</b>
            <div>
              {provider.contact}{" "}
              <span className="text-shade-9ca3af">
                &lt;{provider.email}&gt;
              </span>
            </div>
            <b className="text-muted">Subject</b>
            <InputControl
              defaultValue={`Transport partnership with ${provider.company}`}
              className="rounded-lg border border-border px-3 py-2 outline-none focus:border-brand"
            />
          </div>
          <TextareaControl
            defaultValue={`Hi ${provider.contact.split(" ")[0]},\n\nWe're building a trusted network of transportation providers for time-critical European freight. ${provider.company}'s ${provider.services.toLowerCase()} capabilities look like a strong fit.\n\nWould you be open to a short conversation about your fleet and service coverage?\n\nBest regards,\nAlbert Flores\nExtria`}
            className="mt-5 h-72 w-full resize-none leading-7 outline-none"
          />
        </div>
      </div>
    </div>
  )
}
