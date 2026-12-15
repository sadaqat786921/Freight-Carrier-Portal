import cn from "@/utils/cn"

export default function TabCard({
  children,
  className = "",
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(`rounded-2xl ${className}`, "bg-white!", "preserve-112")}
    >
      {children}
    </div>
  )
}
