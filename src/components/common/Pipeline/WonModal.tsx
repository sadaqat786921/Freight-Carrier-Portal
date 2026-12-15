import Dialog from "@/components/ui/Dialog"
import cn from "@/utils/cn"
import { Check as LucideCheck } from "lucide-react"
import Button from "@/components/ui/Button"
import Text from "@/components/ui/Text"

import type { Opp } from "@/types/Pipeline"
export default function WonModal({
  opp,
  onConfirm,
  onClose,
}: {
  opp: Opp
  onConfirm: () => void
  onClose: () => void
}) {
  return (
    <Dialog onClose={onClose} title="Mark Deal Won">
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
          className={cn("modal-panel w-[440px] rounded-2xl p-6", "bg-white!")}
        >
          <div className="flex items-center gap-3 mb-5">
            <div
              className={cn(
                "w-10 h-10 rounded-xl flex items-center justify-center",
                "bg-shade-f0fdf4!",
              )}
            >
              <LucideCheck
                width="18"
                height="18"
                color="var(--color-shade-059669)"
                strokeWidth={1.7}
              />
            </div>
            <div>
              <Text
                as="h3"
                className={cn(
                  "font-bold text-base",
                  "text-heading!",
                  "preserve-1",
                )}
              >
                Mark as Won
              </Text>
              <Text className={cn("text-xs", "text-muted!")}>
                This will close the opportunity as Won
              </Text>
            </div>
          </div>
          <div
            className={cn(
              "rounded-xl p-4 mb-5",
              "bg-shade-f0fdf4!",
              "preserve-108",
            )}
          >
            <Text
              className={cn(
                "text-sm font-bold mb-1",
                "text-heading!",
                "preserve-1",
              )}
            >
              {opp.company}
            </Text>
            <Text className={cn("text-xs", "text-shade-047857!")}>
              {opp.route} · {opp.value || "Value TBC"}
            </Text>
          </div>
          <div className="flex gap-2">
            <Button
              onClick={onConfirm}
              className={cn(
                "flex-1 py-2.5 text-sm font-bold rounded-lg",
                "bg-shade-059669!",
                "text-white!",
                "preserve-1",
              )}
            >
              Confirm Won
            </Button>
            <Button
              onClick={onClose}
              className={cn(
                "px-5 py-2.5 text-sm font-semibold rounded-lg",
                "text-muted!",
                "preserve-7",
              )}
            >
              Cancel
            </Button>
          </div>
        </div>
      </div>
    </Dialog>
  )
}
