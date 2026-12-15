import { Plus as LucidePlus } from "lucide-react"
import Button from "@/components/ui/Button"
import Text from "@/components/ui/Text"

export default function OnboardedSummary({
  count,
  onClick,
}: {
  count: number
  onClick: () => void
}) {
  return (
    <Button
      onClick={onClick}
      className="group w-[220px] shrink-0 rounded-2xl border border-shade-a7f3d0 bg-white p-5 text-left shadow-sm transition-all hover:-translate-y-0.5 hover:border-shade-6ee7b7 hover:shadow-md"
    >
      <div className="flex items-center justify-between">
        <span className="rounded-full bg-shade-059669 px-3 py-1 text-xs font-bold text-white">
          Onboarded
        </span>
        <LucidePlus
          className="text-shade-059669 transition-transform group-hover:translate-x-0.5"
          width="18"
          height="18"
          aria-hidden="true"
          strokeWidth={1.7}
        />
      </div>
      <Text className="mt-5 text-3xl font-extrabold leading-none text-heading">
        {count}
      </Text>
      <Text className="mt-1.5 text-sm font-semibold text-shade-047857">
        Verified
      </Text>
      <Text className="mt-4 border-t border-shade-ecfdf5 pt-3 text-xs text-muted">
        View provider database
      </Text>
    </Button>
  )
}
