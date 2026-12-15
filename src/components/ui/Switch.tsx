import { Switch as RadixSwitch } from "radix-ui"
import { cva } from "class-variance-authority"

const variants = cva(
  "relative inline-flex items-center w-10 h-[22px] rounded-full border-none cursor-pointer transition-colors shrink-0 p-0 focus-visible:outline-2 focus-visible:outline-brand focus-visible:outline-offset-2",
  {
    variants: { checked: { true: "bg-brand", false: "bg-shade-d1d5db" } },
  },
)

export default function Switch({
  on,
  onChange,
}: {
  on: boolean
  onChange: (value: boolean) => void
}) {
  return (
    <RadixSwitch.Root
      aria-label="Enable setting"
      checked={on}
      onCheckedChange={onChange}
      className={variants({ checked: on })}
    >
      <RadixSwitch.Thumb className="absolute top-[3px] left-[3px] size-4 rounded-full bg-white shadow-sm transition-transform data-[state=checked]:translate-x-[18px]" />
    </RadixSwitch.Root>
  )
}
