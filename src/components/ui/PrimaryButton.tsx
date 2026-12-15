import cn from "@/utils/cn"
import Button from "@/components/ui/Button"

export default function PrimaryBtn({
  children,
  onClick,
  disabled = false,
  icon,
  type = "button",
  className = "",
}: {
  children: React.ReactNode
  onClick?: () => void
  disabled?: boolean
  icon?: React.ReactNode
  type?: "button" | "submit"
  className?: string
}) {
  return (
    <Button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={cn(
        `inline-flex items-center gap-2 px-5 rounded-lg font-semibold transition-all cursor-pointer disabled:cursor-not-allowed ${className}`,
        disabled ? "bg-shade-93b5f7!" : "bg-brand!",
        "text-white!",
        "preserve-260",
      )}
    >
      {icon}
      {children}
    </Button>
  )
}
