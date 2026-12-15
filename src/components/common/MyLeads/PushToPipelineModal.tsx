import Dialog from "@/components/ui/Dialog"
import cn from "@/utils/cn"
import {
  ArrowLeft as LucideArrowLeft,
  X as LucideX,
  Check as LucideCheck,
} from "lucide-react"
import Button from "@/components/ui/Button"
import Text from "@/components/ui/Text"

export default function PushToPipelineModal({
  total,
  eligible,
  blocked,
  onConfirm,
  onClose,
}: {
  total: number
  eligible: number
  blocked: number
  onConfirm: () => void
  onClose: () => void
}) {
  const now = new Date()
  const dateStr = now.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  })
  const timeStr = now.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  })

  return (
    <Dialog onClose={onClose} title="Push to Pipeline">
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
            "modal-panel w-[480px] rounded-2xl overflow-hidden",
            "bg-white!",
          )}
        >
          {/* Header */}
          <div className={cn("px-6 pt-6 pb-4", "preserve-10")}>
            <div className="flex items-center justify-between mb-1">
              <div className="flex items-center gap-2.5">
                <div
                  className={cn(
                    "w-9 h-9 rounded-xl flex items-center justify-center shrink-0",
                    "bg-shade-eff6ff!",
                  )}
                >
                  <LucideArrowLeft
                    width="16"
                    height="16"
                    color="var(--color-brand)"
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
                    Push to Pipeline
                  </Text>
                  <Text
                    className={cn(
                      "text-xs",
                      "text-shade-9ca3af!",
                      "preserve-1",
                    )}
                  >
                    {dateStr} at {timeStr}
                  </Text>
                </div>
              </div>
              <Button onClick={onClose} className={cn("text-shade-9ca3af!")}>
                <LucideX width="14" height="14" strokeWidth={1.7} />
              </Button>
            </div>
          </div>

          {/* Stats */}
          <div className="px-6 py-5">
            <Text className={cn("text-sm mb-4", "text-body!", "preserve-1")}>
              You are adding{" "}
              <strong className={cn("text-heading!")}>
                {eligible} lead{eligible !== 1 ? "s" : ""}
              </strong>{" "}
              to the Pipeline as new opportunities.
            </Text>

            <div className="grid grid-cols-3 gap-3 mb-5">
              {[
                {
                  label: "Selected",
                  value: total,
                  bg: "var(--color-shade-f8f9ff)",
                  border: "var(--color-brand-light)",
                  valColor: "var(--color-heading)",
                },
                {
                  label: "Eligible",
                  value: eligible,
                  bg: "var(--color-shade-f0fdf4)",
                  border: "var(--color-shade-a7f3d0)",
                  valColor: "var(--color-shade-059669)",
                },
                {
                  label: "Blocked",
                  value: blocked,
                  bg:
                    blocked > 0
                      ? "var(--color-shade-fef2f2)"
                      : "var(--color-shade-f9fafb)",
                  border:
                    blocked > 0
                      ? "var(--color-shade-fecaca)"
                      : "var(--color-border)",
                  valColor:
                    blocked > 0
                      ? "var(--color-danger)"
                      : "var(--color-shade-9ca3af)",
                },
              ].map((s) => (
                <div
                  key={s.label}
                  className="rounded-xl p-3 text-center"
                  style={{
                    background: s.bg,
                    border: `1.5px solid ${s.border}`,
                  }}
                >
                  <Text
                    className={cn(
                      "text-2xl font-bold tabular mb-0.5",
                      "preserve-13",
                    )}
                    style={{ color: s.valColor }}
                  >
                    {s.value}
                  </Text>
                  <Text
                    className={cn(
                      "text-xs font-semibold",
                      "text-muted!",
                      "preserve-11",
                    )}
                  >
                    {s.label.toUpperCase()}
                  </Text>
                </div>
              ))}
            </div>

            {blocked > 0 && (
              <div
                className={cn(
                  "rounded-xl px-4 py-3 mb-4 flex items-start gap-2.5",
                  "bg-shade-fffbeb!",
                  "preserve-67",
                )}
              >
                <LucideArrowLeft
                  width="14"
                  height="14"
                  className="shrink-0 mt-0.5"
                  color="var(--color-shade-d97706)"
                  strokeWidth={1.7}
                />
                <Text
                  className={cn("text-xs", "text-shade-92400e!", "preserve-72")}
                >
                  {blocked} lead{blocked !== 1 ? "s are" : " is"} not eligible
                  (Pending Review or Rejected). Only Qualified leads will be
                  added.
                </Text>
              </div>
            )}

            <div
              className={cn(
                "rounded-xl px-4 py-3",
                "bg-shade-f8f9ff!",
                "preserve-73",
              )}
            >
              <Text className={cn("text-xs", "text-body!", "preserve-74")}>
                Leads will be added to Pipeline as{" "}
                <strong>"New Opportunity"</strong> stage. You can manage
                progress and contact details from the Pipeline page.
              </Text>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-2 px-6 pb-6">
            <Button
              onClick={onConfirm}
              className={cn(
                "flex-1 flex items-center justify-center gap-2 py-2.5 text-sm font-bold rounded-lg",
                "bg-brand!",
                "text-white!",
                "preserve-1",
              )}
            >
              <LucideCheck
                width="14"
                height="14"
                color="white"
                strokeWidth={1.7}
              />
              Add {eligible} to Pipeline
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
