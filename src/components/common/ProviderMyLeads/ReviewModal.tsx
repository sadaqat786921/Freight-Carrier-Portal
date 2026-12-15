import Dialog from "@/components/ui/Dialog"
import Button from "@/components/ui/Button"
import Text from "@/components/ui/Text"

import type { Provider } from "@/types/ProviderMyLeads"
import Modal from "@/components/common/ProviderMyLeads/Modal"
export default function ReviewModal({
  provider,
  onClose,
  onCorrect,
}: {
  provider: Provider
  onClose: () => void
  onCorrect: () => void
}) {
  return (
    <Dialog onClose={onClose} title="Review provider">
      <Modal>
        <Text as="h3" className="text-lg font-bold">
          Review {provider.company}
        </Text>
        <Text className="mt-2 text-sm leading-6 text-muted">
          Two sources disagree about flatbed availability. Review the evidence
          before approving this provider.
        </Text>
        <div className="mt-5 rounded-xl bg-shade-fffbeb p-4 text-sm text-shade-92400e">
          <b>Conflict:</b> Company website lists light commercial vehicles;
          business directory also lists flatbeds.
        </div>
        <div className="mt-6 flex justify-end gap-2">
          <Button
            onClick={onClose}
            className="rounded-lg border border-border px-4 py-2 font-semibold"
          >
            Cancel
          </Button>
          <Button
            onClick={onCorrect}
            className="rounded-lg border border-brand px-4 py-2 font-semibold text-brand"
          >
            Correct Data
          </Button>
          <Button
            onClick={onClose}
            className="rounded-lg bg-brand px-4 py-2 font-bold text-white"
          >
            Confirm Review
          </Button>
        </div>
      </Modal>
    </Dialog>
  )
}
