export default function Avatar({
  name,
  size = 36,
}: {
  name: string
  size?: number
}) {
  return (
    <div
      className="flex shrink-0 items-center justify-center rounded-full bg-brand-light font-bold text-brand"
      style={{ width: size, height: size, fontSize: size * 0.34 }}
    >
      {name === "auto-reply"
        ? "AR"
        : name
            .split(" ")
            .map((part) => part[0])
            .slice(0, 2)
            .join("")}
    </div>
  )
}
