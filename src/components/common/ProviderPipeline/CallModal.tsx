import { ProviderPipelineData1 } from "@/mock/ProviderPipeline"
import Dialog from "@/components/ui/Dialog"
import cn from "@/utils/cn"
import Button from "@/components/ui/Button"
import InputControl from "@/components/ui/InputControl"
import TextareaControl from "@/components/ui/TextareaControl"
import Text from "@/components/ui/Text"
import { useState } from "react"

import Modal from "@/components/common/ProviderPipeline/Modal"
export default function CallModal({
  onClose,
  onSubmit,
}: {
  onClose: () => void
  onSubmit: (outcome: string, description: string) => void
}) {
  const [outcome, setOutcome] = useState("Positive")
  const [description, setDescription] = useState("")
  return (
    <Dialog onClose={onClose} title="Log Call">
      <Modal>
        <Text as="h3" className="text-lg font-bold">
          Log Call
        </Text>
        <Text className="mt-1 text-sm text-muted">
          A completed call counts as first contact and is added to the timeline.
        </Text>
        <label className="mt-5 block text-xs font-semibold uppercase text-muted">
          Date & time
        </label>
        <InputControl
          value="11 Sep 2026, 11:42 AM"
          readOnly
          className="mt-2 h-10 w-full rounded-lg border border-border bg-shade-f9fafb px-3 text-sm"
        />
        <label className="mt-4 block text-xs font-semibold uppercase text-muted">
          What was discussed?
        </label>
        <TextareaControl
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          placeholder="Add a clear summary of the conversation..."
          className="mt-2 h-24 w-full resize-none rounded-lg border border-shade-d1d5db p-3 outline-none focus:border-brand"
        />
        <label className="mt-4 block text-xs font-semibold uppercase text-muted">
          Outcome
        </label>
        <div className="mt-2 grid grid-cols-4 gap-2">
          {ProviderPipelineData1.map((item) => (
            <Button
              key={item}
              onClick={() => setOutcome(item)}
              className={cn(
                "rounded-lg border py-2 text-xs font-semibold",
                outcome === item ? "border-brand!" : "border-border!",
                outcome === item ? "text-brand!" : "text-muted!",
                outcome === item ? "bg-shade-eff6ff!" : "bg-white!",
              )}
            >
              {item}
            </Button>
          ))}
        </div>
        <div className="mt-6 flex justify-end gap-2">
          <Button
            onClick={onClose}
            className="rounded-lg border border-border px-4 py-2 font-semibold"
          >
            Cancel
          </Button>
          <Button
            onClick={() =>
              onSubmit(
                outcome,
                description ||
                  "Call completed; follow-up details to be confirmed.",
              )
            }
            className="rounded-lg bg-brand px-4 py-2 font-bold text-white"
          >
            Log Call
          </Button>
        </div>
      </Modal>
    </Dialog>
  )
}
