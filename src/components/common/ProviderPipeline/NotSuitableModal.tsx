import { ProviderPipelineData3 } from "@/mock/ProviderPipeline"
import Dialog from "@/components/ui/Dialog"
import Button from "@/components/ui/Button"
import NativeSelect from "@/components/ui/NativeSelect"
import Text from "@/components/ui/Text"
import { useState } from "react"

import Modal from "@/components/common/ProviderPipeline/Modal"
export default function NotSuitableModal({
  onClose,
  onSubmit,
}: {
  onClose: () => void
  onSubmit: (reason: string) => void
}) {
  const [reason, setReason] = useState("")
  return (
    <Dialog onClose={onClose} title="Mark Not Suitable">
      <Modal>
        <Text as="h3" className="text-lg font-bold">
          Mark provider Not Suitable
        </Text>
        <Text className="mt-2 text-sm text-muted">
          The provider stays in your records. A reason is required before this
          move can complete.
        </Text>
        <label className="mt-5 block text-xs font-semibold uppercase text-muted">
          Reason *
        </label>
        <NativeSelect
          value={reason}
          onChange={(event) => setReason(event.target.value)}
          className="mt-2 h-11 w-full rounded-lg border border-shade-d1d5db px-3"
        >
          <option value="">Select a reason</option>
          {ProviderPipelineData3.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </NativeSelect>
        <div className="mt-6 flex justify-end gap-2">
          <Button
            onClick={onClose}
            className="rounded-lg border border-border px-4 py-2 font-semibold"
          >
            Cancel
          </Button>
          <Button
            disabled={!reason}
            onClick={() => onSubmit(reason)}
            className="rounded-lg bg-danger px-4 py-2 font-bold text-white disabled:opacity-40"
          >
            Confirm Not Suitable
          </Button>
        </div>
      </Modal>
    </Dialog>
  )
}
