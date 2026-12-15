import { Dialog as RadixDialog } from "radix-ui"
import type { ReactNode } from "react"

export default function Dialog({
  children,
  onClose,
  title = "Dialog",
}: {
  children: ReactNode
  onClose?: () => void
  title?: string
}) {
  return (
    <RadixDialog.Root
      open
      onOpenChange={(open) => {
        if (!open) onClose?.()
      }}
    >
      <RadixDialog.Portal>
        <RadixDialog.Content
          className="fixed inset-0 z-50"
          aria-describedby={undefined}
        >
          <RadixDialog.Title className="sr-only">{title}</RadixDialog.Title>
          {children}
        </RadixDialog.Content>
      </RadixDialog.Portal>
    </RadixDialog.Root>
  )
}
