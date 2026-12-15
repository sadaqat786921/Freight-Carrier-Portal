import { notify } from "@/components/ui/Toaster"
import Dialog from "@/components/ui/Dialog"
import Button from "@/components/ui/Button"
import InputControl from "@/components/ui/InputControl"
import TextareaControl from "@/components/ui/TextareaControl"
import Text from "@/components/ui/Text"

import type { Provider } from "@/types/ProviderMyLeads"
import Modal from "@/components/common/ProviderMyLeads/Modal"
export default function CorrectModal({
  provider,
  onClose,
}: {
  provider: Provider
  onClose: () => void
}) {
  return (
    <Dialog onClose={onClose} title="Correct provider data">
      <Modal>
        <Text as="h3" className="text-lg font-bold">
          Correct provider data
        </Text>
        <Text className="mt-1 text-sm text-muted">
          Changes remain attributed to Albert Flores.
        </Text>
        <label className="mt-5 block text-xs font-semibold uppercase text-muted">
          Vehicle types
        </label>
        <InputControl
          defaultValue={provider.vehicles}
          className="mt-2 h-10 w-full rounded-lg border border-shade-d1d5db px-3 outline-none focus:border-brand"
        />
        <label className="mt-4 block text-xs font-semibold uppercase text-muted">
          Reason for correction
        </label>
        <TextareaControl
          placeholder="Add a note for the audit trail"
          className="mt-2 h-24 w-full resize-none rounded-lg border border-shade-d1d5db p-3 outline-none focus:border-brand"
        />
        <div className="mt-5 flex justify-end gap-2">
          <Button
            onClick={onClose}
            className="rounded-lg border border-border px-4 py-2 font-semibold"
          >
            Cancel
          </Button>
          <Button
            onClick={() => {
              notify("Correction saved and recorded in the history")
              onClose()
            }}
            className="rounded-lg bg-brand px-4 py-2 font-bold text-white"
          >
            Save Correction
          </Button>
        </div>
      </Modal>
    </Dialog>
  )
}
