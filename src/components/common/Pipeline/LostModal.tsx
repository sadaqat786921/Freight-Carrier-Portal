import { PipelineData2 } from "@/mock/Pipeline"
import Dialog from "@/components/ui/Dialog"
import cn from "@/utils/cn"
import { X as LucideX } from "lucide-react"
import Button from "@/components/ui/Button"
import TextareaControl from "@/components/ui/TextareaControl"
import Text from "@/components/ui/Text"
import { useState } from "react"

import type { Opp } from "@/types/Pipeline"
export default function LostModal({
  opp,
  onConfirm,
  onClose,
}: {
  opp: Opp
  onConfirm: (r: string, n: string) => void
  onClose: () => void
}) {
  const [reason, setReason] = useState("")
  const [notes, setNotes] = useState("")
  const REASONS = PipelineData2
  return (
    <Dialog onClose={onClose} title="Mark Deal Lost">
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
          className={cn("modal-panel w-[480px] rounded-2xl p-6", "bg-white!")}
        >
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-3">
              <div
                className={cn(
                  "w-10 h-10 rounded-xl flex items-center justify-center",
                  "bg-danger-bg!",
                )}
              >
                <LucideX
                  width="16"
                  height="16"
                  color="var(--color-danger)"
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
                  Mark as Lost
                </Text>
                <Text className={cn("text-xs", "text-muted!")}>
                  {opp.company}
                </Text>
              </div>
            </div>
            <Button onClick={onClose} className={cn("text-shade-9ca3af!")}>
              <LucideX width="14" height="14" strokeWidth={1.7} />
            </Button>
          </div>
          <div className="mb-4">
            <Text
              className={cn(
                "text-xs font-semibold mb-2",
                "text-body!",
                "preserve-84",
              )}
            >
              REASON
            </Text>
            <div className="flex flex-wrap gap-2">
              {REASONS.map((r) => (
                <Button
                  key={r}
                  onClick={() => setReason(r)}
                  className={cn(
                    "px-3 py-1.5 text-xs font-semibold rounded-lg",
                    reason === r ? "bg-danger-bg!" : "bg-neutral-bg!",
                    reason === r ? "text-danger!" : "text-muted!",
                    "preserve-1",
                  )}
                  style={{
                    border: `1.5px solid ${
                      reason === r ? "var(--color-danger)" : "transparent"
                    }`,
                  }}
                >
                  {r}
                </Button>
              ))}
            </div>
          </div>
          <div className="mb-5">
            <Text
              className={cn(
                "text-xs font-semibold mb-2",
                "text-body!",
                "preserve-84",
              )}
            >
              NOTES (OPTIONAL)
            </Text>
            <TextareaControl
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={3}
              placeholder="Add notes about why this was lost..."
              className={cn(
                "w-full text-sm outline-none resize-none",
                "text-body!",
                "bg-shade-f8f9ff!",
                "preserve-92",
              )}
              onFocus={(e) =>
                (e.target.style.borderColor = "var(--color-brand)")
              }
              onBlur={(e) =>
                (e.target.style.borderColor = "var(--color-border)")
              }
            />
          </div>
          <div className="flex gap-2">
            <Button
              onClick={() => reason && onConfirm(reason, notes)}
              disabled={!reason}
              className={cn(
                "flex-1 py-2.5 text-sm font-bold rounded-lg",
                reason ? "bg-danger!" : "bg-border!",
                reason ? "text-white!" : "text-shade-9ca3af!",
                "preserve-1",
              )}
            >
              Mark as Lost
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
