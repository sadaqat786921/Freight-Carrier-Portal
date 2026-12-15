import cn from "@/utils/cn"
import Text from "@/components/ui/Text"

export default function ModalTitle({
  children,
}: {
  children: React.ReactNode
}) {
  return <Text className={cn("text-heading!", "preserve-130")}>{children}</Text>
}
