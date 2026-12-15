import { ReportsData2 } from "@/mock/Reports"
import cn from "@/utils/cn"

import { useState } from "react"

export default function LineChart({
  data,
  labels,
  formatter = String,
}: {
  data: number[]
  labels: string[]
  formatter?: (v: number) => string
}) {
  const [hov, setHov] = useState<number | null>(null)
  const W = 500
  const H = 120
  const pad = { l: 8, r: 8, t: 12, b: 8 }
  const cw = W - pad.l - pad.r
  const ch = H - pad.t - pad.b

  const min = Math.min(...data)
  const max = Math.max(...data)
  const range = max - min || 1

  const x = (i: number) => pad.l + (i / (data.length - 1)) * cw
  const y = (v: number) =>
    pad.t + ch - ((v - min) / range) * ch * 0.85 - ch * 0.075

  // Smooth cubic bezier path
  const pts = data.map((v, i) => [x(i), y(v)])
  let path = `M ${pts[0][0]} ${pts[0][1]}`
  for (let i = 1; i < pts.length; i++) {
    const cp1x = pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * 0.5
    const cp2x = pts[i][0] - (pts[i][0] - pts[i - 1][0]) * 0.5
    path += ` C ${cp1x} ${pts[i - 1][1]}, ${cp2x} ${pts[i][1]}, ${pts[i][0]} ${pts[i][1]}`
  }
  const area = `${path} L ${pts[pts.length - 1][0]} ${H} L ${pts[0][0]} ${H} Z`

  return (
    <div className="select-none">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className={cn("w-full overflow-visible", "preserve-121")}
      >
        <defs>
          <linearGradient id="rr-grad" x1="0" y1="0" x2="0" y2="1">
            <stop
              offset="0%"
              stopColor="var(--color-brand)"
              stopOpacity="0.18"
            />
            <stop
              offset="100%"
              stopColor="var(--color-brand)"
              stopOpacity="0"
            />
          </linearGradient>
        </defs>
        {/* Gridlines */}
        {ReportsData2.map((f) => (
          <line
            key={f}
            x1={pad.l}
            y1={pad.t + ch * (1 - f * 0.85 + 0.075)}
            x2={W - pad.r}
            y2={pad.t + ch * (1 - f * 0.85 + 0.075)}
            stroke="var(--color-neutral-bg)"
            strokeWidth="1"
          />
        ))}
        {/* Area fill */}
        <path d={area} fill="url(#rr-grad)" />
        {/* Line */}
        <path
          d={path}
          fill="none"
          stroke="var(--color-brand)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Dot markers */}
        {pts.map((p, i) => (
          <g key={i}>
            {hov === i && (
              <circle
                cx={p[0]}
                cy={p[1]}
                r="8"
                fill="var(--color-brand)"
                fillOpacity="0.1"
              />
            )}
            <circle
              cx={p[0]}
              cy={p[1]}
              r={hov === i ? 5 : 3.5}
              fill="var(--color-white)"
              stroke="var(--color-brand)"
              strokeWidth="2"
              onMouseEnter={() => setHov(i)}
              onMouseLeave={() => setHov(null)}
              className={cn("preserve-122")}
            />
          </g>
        ))}
        {/* Tooltip */}
        {hov !== null &&
          (() => {
            const p = pts[hov]
            const tipX = Math.min(p[0], W - 72)
            return (
              <g>
                <rect
                  x={tipX - 2}
                  y={p[1] - 44}
                  width={70}
                  height={38}
                  rx="6"
                  fill="var(--color-heading)"
                />
                <text
                  x={tipX + 33}
                  y={p[1] - 27}
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="600"
                  fill="var(--color-white)"
                  fontFamily="Inter, sans-serif"
                >
                  {formatter(data[hov])}
                </text>
                <text
                  x={tipX + 33}
                  y={p[1] - 13}
                  textAnchor="middle"
                  fontSize="10"
                  fill="var(--color-shade-9ca3af)"
                  fontFamily="Inter, sans-serif"
                >
                  {labels[hov]}
                </text>
              </g>
            )
          })()}
      </svg>
      {/* X labels */}
      <div className="flex mt-1">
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
