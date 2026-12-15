import cn from "@/utils/cn"
import Button from "@/components/ui/Button"

export default function SecondaryBtn({
  children,
  onClick,
  className = "",
}: {
  children: React.ReactNode
  onClick?: () => void
  className?: string
}) {
  return (
    <Button
      type="button"
      onClick={onClick}
      className={cn(
        `inline-flex items-center gap-2 px-5 rounded-lg font-semibold transition-all cursor-pointer disabled:cursor-not-allowed ${className}`,
        "bg-white!",
        "text-body!",
        "preserve-261",
      )}
    >
      {children}
    </Button>
  )
}
