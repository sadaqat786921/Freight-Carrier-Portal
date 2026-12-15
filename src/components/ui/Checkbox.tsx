import { Checkbox as RadixCheckbox } from "radix-ui"
import { Check, Minus } from "lucide-react"
import { cva } from "class-variance-authority"
import cn from "@/utils/cn"

const variants = cva(
  "flex items-center justify-center rounded transition-all shrink-0 preserve-59 border-control",
  {
    variants: {
      selected: {
        true: "bg-brand border-brand",
        false: "bg-white border-shade-d1d5db",
      },
    },
  },
)

export default function Checkbox({
  checked,
  indeterminate,
  onChange,
}: {
  checked: boolean
  indeterminate?: boolean
  onChange: () => void
}) {
  return (
    <RadixCheckbox.Root
      checked={indeterminate && !checked ? "indeterminate" : checked}
      aria-label="Select lead"
      onClick={(event) => event.stopPropagation()}
      onCheckedChange={onChange}
      className={cn(variants({ selected: checked || indeterminate }))}
    >
      <RadixCheckbox.Indicator className="text-white">
        {indeterminate && !checked ? (
          <Minus width={8} height={2} strokeWidth={1.7} />
        ) : (
          <Check width={9} height={7} strokeWidth={1.7} />
        )}
      </RadixCheckbox.Indicator>
    </RadixCheckbox.Root>
  )
}
