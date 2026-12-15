import Dialog from "@/components/ui/Dialog"
import cn from "@/utils/cn"
import Button from "@/components/ui/Button"
import InputControl from "@/components/ui/InputControl"
import Text from "@/components/ui/Text"

import type { Lead } from "@/types/MyLeads"
export default function CorrectDataModal({
  lead,
  onClose,
}: {
  lead: Lead | null
  onClose: () => void
}) {
  return (
    <Dialog onClose={onClose} title="Correct Lead Data">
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
          <Text
            as="h3"
            className={cn(
              "font-bold text-base mb-4",
              "text-heading!",
              "preserve-1",
            )}
          >
            Correct Lead Data
          </Text>
          <div className="flex flex-col gap-3 mb-5">
            {[
              ["Company Name", lead?.company || ""],
              ["Industry", lead?.industry || ""],
              ["Route (From)", lead?.route.split("→")[0]?.trim() || ""],
              ["Route (To)", lead?.route.split("→")[1]?.trim() || ""],
            ].map(([lbl, val]) => (
              <div key={lbl}>
                <label
                  className={cn(
                    "text-xs font-semibold block mb-1",
                    "text-muted!",
                    "preserve-1",
                  )}
                >
                  {lbl}
                </label>
                <InputControl
                  defaultValue={val}
                  className={cn(
                    "w-full text-sm outline-none",
                    "text-sidebar!",
                    "bg-shade-f8f9ff!",
                    "preserve-64",
                  )}
                  onFocus={(e) =>
                    (e.target.style.borderColor = "var(--color-brand)")
                  }
                  onBlur={(e) =>
                    (e.target.style.borderColor = "var(--color-border)")
                  }
                />
              </div>
            ))}
          </div>
          <div className="flex gap-2">
            <Button
              onClick={onClose}
              className={cn(
                "flex-1 py-2.5 text-sm font-bold rounded-lg",
                "bg-brand!",
                "text-white!",
                "preserve-1",
              )}
            >
              Save Correction
            </Button>
            <Button
              onClick={onClose}
              className={cn(
                "px-4 py-2.5 text-sm font-semibold rounded-lg border",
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
