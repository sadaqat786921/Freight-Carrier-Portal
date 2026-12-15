import cn from "@/utils/cn"
import Button from "@/components/ui/Button"
import Text from "@/components/ui/Text"

export default function ChipField({
  label,
  options,
  value,
  onChange,
}: {
  label: string
  options: string[]
  value: string
  onChange: (value: string) => void
}) {
  return (
    <div className="flex flex-col gap-2">
      <Text className="text-xs font-semibold tracking-wide text-body">
        {label}
      </Text>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <Button
            key={option}
            onClick={() => onChange(option)}
            className={cn(
              "h-9 rounded-lg border px-3 text-[13px] font-medium transition-all",
              value === option ? "text-brand!" : "text-muted!",
              value === option ? "bg-shade-eff6ff!" : "bg-white!",
              value === option ? "border-brand!" : "border-border!",
            )}
          >
            {option}
          </Button>
        ))}
      </div>
    </div>
  )
}
