import Dialog from "@/components/ui/Dialog"
import cn from "@/utils/cn"
import { ArrowLeft as LucideArrowLeft, X as LucideX } from "lucide-react"
import Button from "@/components/ui/Button"
import Text from "@/components/ui/Text"

import type { Lead } from "@/types/MyLeads"
export default function ManualReviewModal({
  lead,
  onConfirm,
  onCorrect,
  onClose,
}: {
  lead: Lead
  onConfirm: () => void
  onCorrect: () => void
  onClose: () => void
}) {
  return (
    <Dialog onClose={onClose} title="Manual Review">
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
          className={cn("modal-panel w-[520px] rounded-2xl p-6", "bg-white!")}
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div
                className={cn(
                  "w-8 h-8 rounded-lg flex items-center justify-center",
                  "bg-warning-bg!",
                )}
              >
                <LucideArrowLeft
                  width="16"
                  height="16"
                  color="var(--color-warning)"
                  strokeWidth={1.7}
                />
              </div>
              <Text
                as="h3"
                className={cn(
                  "font-bold text-base",
                  "text-heading!",
                  "preserve-1",
                )}
              >
                Manual Review Required
              </Text>
            </div>
            <Button onClick={onClose} className={cn("text-shade-9ca3af!")}>
              <LucideX width="14" height="14" strokeWidth={1.7} />
            </Button>
          </div>
          <div
            className={cn(
              "rounded-xl p-4 mb-4",
              "bg-shade-fffbeb!",
              "preserve-67",
            )}
          >
            <Text
              className={cn(
                "text-sm font-semibold mb-1",
                "text-shade-92400e!",
                "preserve-1",
              )}
            >
              AI Confidence: 61% — below threshold
            </Text>
            <Text className={cn("text-sm", "text-shade-b45309!")}>
              The AI flagged this lead because industry classification is
              ambiguous and fewer than 3 route matches were found. Your review
              is required before this lead advances.
            </Text>
          </div>
          <div
            className={cn(
              "rounded-xl p-4 mb-5",
              "bg-shade-f8f9ff!",
              "preserve-8",
            )}
          >
            <Text
              className={cn(
                "text-xs font-semibold mb-2",
                "text-muted!",
                "preserve-58",
              )}
            >
              COMPANY
            </Text>
            <Text
              className={cn(
                "font-bold text-base mb-1",
                "text-heading!",
                "preserve-1",
              )}
            >
              {lead.company}
            </Text>
            <Text className={cn("text-sm", "text-muted!")}>
              {lead.industry} · {lead.route}
            </Text>
          </div>
          <div className="flex gap-2">
            <Button
              onClick={onConfirm}
              className={cn(
                "flex-1 py-2.5 text-sm font-bold rounded-lg",
                "bg-brand!",
                "text-white!",
                "preserve-1",
              )}
            >
              Confirm Lead
            </Button>
            <Button
              onClick={onCorrect}
              className={cn(
                "flex-1 py-2.5 text-sm font-semibold rounded-lg border",
                "text-body!",
                "preserve-7",
              )}
            >
              Correct Data
            </Button>
            <Button
              onClick={onClose}
              className={cn(
                "px-4 py-2.5 text-sm font-semibold rounded-lg",
                "bg-danger-bg!",
                "text-danger!",
                "preserve-1",
              )}
            >
              Reject
            </Button>
          </div>
        </div>
      </div>
    </Dialog>
  )
}
