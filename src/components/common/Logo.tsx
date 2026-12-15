import cn from "@/utils/cn"

import logoSrc from "@/assets/imgs/Exteria_Logo_v3.png"

interface LogoProps {
  dark?: boolean
  size?: "sm" | "md" | "lg"
}

export default function Logo({ dark = false, size = "md" }: LogoProps) {
  const height = size === "sm" ? 28 : size === "lg" ? 44 : 36

  return (
    <div
      className="select-none flex items-center"
      style={{ filter: dark ? "brightness(0)" : "none" }}
    >
      <img
        src={logoSrc}
        alt="Extria"
        style={{ height }}
        draggable={false}
        className={cn("preserve-47")}
      />
    </div>
  )
}
