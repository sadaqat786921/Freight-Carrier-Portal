import cn from "@/utils/cn"

export default function CardHeading({
  children,
}: {
  children: React.ReactNode
}) {
  return <p className={cn("text-heading!", "preserve-17")}>{children}</p>
}
