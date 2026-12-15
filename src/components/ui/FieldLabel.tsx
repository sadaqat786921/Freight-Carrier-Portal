import type { ReactNode } from "react"
import Text from "@/components/ui/Text"

export default function FieldLabel({ children }: { children: ReactNode }) {
  return (
    <Text className="font-body text-xs font-semibold text-body tracking-field uppercase">
      {children}
    </Text>
  )
}
