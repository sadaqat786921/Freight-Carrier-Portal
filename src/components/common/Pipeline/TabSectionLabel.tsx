import cn from "@/utils/cn"
import Text from "@/components/ui/Text"

export default function TabSectionLabel({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <Text
      className={cn(
        "text-xs font-bold mb-4",
        "text-shade-9ca3af!",
        "preserve-113",
      )}
    >
      {children}
    </Text>
  )
}
