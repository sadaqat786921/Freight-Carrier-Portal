import {
  Children,
  isValidElement,
  type ReactElement,
  type ReactNode,
} from "react"
import { Select as RadixSelect } from "radix-ui"
import { ChevronDown } from "lucide-react"
import { cva } from "class-variance-authority"
import cn from "@/utils/cn"

const triggerVariants = cva(
  "w-full h-full outline-none rounded-control bg-shade-f8f9ff text-sidebar preserve-262 text-left flex items-center",
  {
    variants: {
      empty: { true: "text-shade-9ca3af font-normal", false: "font-medium" },
    },
  },
)

interface OptionProps {
  value?: string
  children: ReactNode
}
type Option = ReactElement<OptionProps>

export default function Select({
  value,
  onChange,
  placeholder,
  children,
  className = "",
}: {
  value: string
  onChange: (value: string) => void
  placeholder?: string
  children: ReactNode
  className?: string
}) {
  const options = Children.toArray(children).filter(isValidElement) as Option[]
  return (
    <RadixSelect.Root
      value={value}
      onValueChange={(next) => onChange(next === "__empty" ? "" : next)}
    >
      <div className={cn("group relative w-full h-control", className)}>
        <div
          aria-hidden
          className="absolute inset-0 pointer-events-none rounded-control border-control border-border group-focus-within:border-brand transition-colors"
        />
        <RadixSelect.Trigger
          aria-label={placeholder || "Select an option"}
          className={triggerVariants({ empty: !value })}
        >
          <RadixSelect.Value placeholder={placeholder} />
          <RadixSelect.Icon className="absolute right-control-inset top-1/2 -translate-y-1/2 text-muted">
            <ChevronDown size={12} strokeWidth={1.7} />
          </RadixSelect.Icon>
        </RadixSelect.Trigger>
      </div>
      <RadixSelect.Portal>
        <RadixSelect.Content
          position="popper"
          sideOffset={4}
          className="z-50 min-w-(--radix-select-trigger-width) rounded-control bg-white border border-border p-1 shadow-lg max-h-72 overflow-auto"
        >
          <RadixSelect.Viewport>
            {placeholder && (
              <RadixSelect.Item
                value="__empty"
                className="rounded-lg px-3 py-2 text-sm text-muted outline-none data-highlighted:bg-brand-light"
              >
                <RadixSelect.ItemText>{placeholder}</RadixSelect.ItemText>
              </RadixSelect.Item>
            )}
            {options.map((option, index) => (
              <RadixSelect.Item
                key={index}
                value={option.props.value ?? String(option.props.children)}
                className="rounded-lg px-3 py-2 text-sm text-sidebar outline-none cursor-pointer data-highlighted:bg-brand-light"
              >
                <RadixSelect.ItemText>
                  {option.props.children}
                </RadixSelect.ItemText>
              </RadixSelect.Item>
            ))}
          </RadixSelect.Viewport>
        </RadixSelect.Content>
      </RadixSelect.Portal>
    </RadixSelect.Root>
  )
}
