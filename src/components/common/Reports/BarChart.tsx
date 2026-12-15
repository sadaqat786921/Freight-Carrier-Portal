import { ReportsData1 } from "@/mock/Reports"
import cn from "@/utils/cn"
import Text from "@/components/ui/Text"
import { useState } from "react"

export default function BarChart({
  data,
  labels,
  color = "var(--color-brand)",
  formatter = String,
}: {
  data: number[]
  labels: string[]
  color?: string
  formatter?: (v: number) => string
}) {
  const [hov, setHov] = useState<number | null>(null)
  const max = Math.max(...data, 1)
  const H = 140

  return (
    <div className="relative select-none" style={{ height: H + 36 }}>
      {/* Gridlines */}
      {ReportsData1.map((f) => (
        <div
          key={f}
          className={cn("absolute w-full", "bg-neutral-bg!", "preserve-114")}
          style={{ bottom: 28 + f * H }}
        />
      ))}
      {/* Bars */}
      <div className="absolute inset-0 flex items-end gap-1 pb-7 pt-0">
        {data.map((v, i) => {
          const barH = Math.max(4, Math.round((v / max) * H))
          const isHov = hov === i
          return (
            <div
              key={i}
              className="flex-1 flex flex-col items-center justify-end relative"
              style={{ height: H }}
              onMouseEnter={() => setHov(i)}
              onMouseLeave={() => setHov(null)}
            >
              {/* Tooltip */}
              {isHov && (
                <div
                  className={cn(
                    "absolute z-10 px-2.5 py-1.5 rounded-lg pointer-events-none",
                    "bg-heading!",
                    "preserve-115",
                  )}
                  style={{ bottom: barH + 8 }}
                >
                  <Text
                    className={cn(
                      "text-xs font-semibold",
                      "text-white!",
                      "preserve-1",
                    )}
                  >
                    {formatter(v)}
                  </Text>
                  <Text
                    className={cn(
                      "text-xs",
                      "text-shade-9ca3af!",
                      "preserve-1",
                    )}
                  >
                    {labels[i]}
                  </Text>
                </div>
              )}
              <div
                className={cn(
                  "w-full rounded-t-md transition-all",
                  "preserve-116",
                )}
                style={{
                  height: barH,
                  background: isHov ? color : color,
                  opacity: isHov ? 1 : 0.8,
                  transform: isHov ? "scaleX(0.92)" : "scaleX(0.78)",
                }}
              />
            </div>
          )
        })}
      </div>
      {/* X-axis labels */}
      <div className="absolute bottom-0 left-0 right-0 flex">
        {labels.map((l, i) => (
          <div key={i} className="flex-1 text-center">
            <span
              className={cn(
                "text-xs",
                hov === i ? "text-body!" : "text-shade-9ca3af!",
                "preserve-1",
              )}
              style={{ fontWeight: hov === i ? 600 : 400 }}
            >
              {l}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
