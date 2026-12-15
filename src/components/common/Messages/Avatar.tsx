import { MessagesData1 } from "@/mock/Messages"
import cn from "@/utils/cn"

export default function Avatar({
  name,
  size = 36,
}: {
  name: string
  size?: number
}) {
  const initials =
    name === "auto-reply"
      ? "AR"
      : name
          .split(" ")
          .map((w) => w[0])
          .slice(0, 2)
          .join("")
          .toUpperCase()
  const hues = MessagesData1
  const h = hues[name.charCodeAt(0) % hues.length]
  return (
    <div
      className={cn(
        "shrink-0 flex items-center justify-center rounded-full font-bold",
        "preserve-1",
      )}
      style={{
        width: size,
        height: size,
        background: `hsl(${h} 70% 92%)`,
        color: `hsl(${h} 55% 40%)`,
        fontSize: size * 0.36,
      }}
    >
      {initials}
    </div>
  )
}
