import Dialog from "@/components/ui/Dialog"
import cn from "@/utils/cn"

export default function Modal({
  children,
  onClose,
  width = 440,
  title = "Settings",
}: {
  children: React.ReactNode
  onClose: () => void
  width?: 440 | 480
  title?: string
}) {
  return (
    <Dialog onClose={onClose} title={title}>
      <div
        className={cn(
          "modal-backdrop fixed inset-0 flex items-center justify-center z-50",
          "preserve-63",
        )}
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose()
        }}
      >
        <div
          className={cn(
            "modal-panel rounded-card p-6 bg-white preserve-129 max-w-full",
            width === 480 ? "w-modal-wide" : "w-modal",
          )}
        >
          {children}
        </div>
      </div>
    </Dialog>
  )
}
