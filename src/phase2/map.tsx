import { useEffect, useMemo, useRef, useState } from "react"
import { Crosshair, Minus, Plus } from "lucide-react"
import Button from "@/components/ui/Button"
import cn from "@/utils/cn"

/*
 * Live tracking map (sample). Drawn in SVG so it works without a map key.
 * For the real product, swap the <BaseMap/> layer for Mapbox / Google Maps and feed
 * the van position from the GPS API. Everything else (markers, route, ETA) stays.
 */

export type TrackState = "ok" | "delay" | "problem" | "done" | "waiting"

const ROUTE = "M 120 505 C 230 490, 285 420, 355 392 S 520 330, 590 286 S 735 205, 795 168 S 880 110, 905 92"

const ROADS = [
  "M -20 420 C 200 400, 420 330, 600 300 S 900 230, 1040 210",
  "M 80 620 C 150 500, 240 400, 300 250 S 380 40, 420 -20",
  "M 520 640 C 560 520, 600 420, 640 300 S 720 120, 760 -20",
  "M -20 170 C 180 190, 360 200, 520 170 S 820 80, 1040 60",
  "M 300 640 C 420 560, 560 500, 760 470 S 960 430, 1040 420",
  "M 860 640 C 850 520, 880 380, 940 250 S 1000 120, 1040 60",
]

function BaseMap() {
  return (
    <g>
      <rect x="-200" y="-200" width="1400" height="1000" fill="#EDEFF2" />
      {/* sea */}
      <path d="M 1040 300 C 960 330, 930 400, 980 470 C 1010 520, 1000 600, 1040 640 Z" fill="#CFE2F3" />
      <path d="M -40 620 C 20 580, 60 590, 110 640 Z" fill="#CFE2F3" />
      {/* river */}
      <path d="M 640 -20 C 660 80, 700 150, 760 230 S 860 360, 1000 380" fill="none" stroke="#CFE2F3" strokeWidth="10" strokeLinecap="round" />
      {/* parks */}
      {[
        [170, 250, 90, 60], [430, 110, 120, 70], [700, 380, 110, 80], [250, 560, 140, 50], [880, 500, 70, 60], [40, 60, 110, 80],
      ].map(([x, y, w, h], i) => (
        <rect key={i} x={x} y={y} width={w} height={h} rx="18" fill="#DDEEDA" />
      ))}
      {/* street grid */}
      <g transform="rotate(-9 500 300)" stroke="#FFFFFF" strokeWidth="2.4" opacity="0.9">
        {Array.from({ length: 30 }, (_, i) => <line key={`h${i}`} x1="-200" x2="1200" y1={-200 + i * 38} y2={-200 + i * 38} />)}
        {Array.from({ length: 40 }, (_, i) => <line key={`v${i}`} y1="-200" y2="900" x1={-200 + i * 38} x2={-200 + i * 38} />)}
      </g>
      {/* main roads */}
      {ROADS.map((d, i) => (
        <g key={i}>
          <path d={d} fill="none" stroke="#DADDE3" strokeWidth="13" strokeLinecap="round" />
          <path d={d} fill="none" stroke="#FFFFFF" strokeWidth="9" strokeLinecap="round" />
        </g>
      ))}
      {/* motorway under the route */}
      <path d={ROUTE} fill="none" stroke="#D3D8E0" strokeWidth="17" strokeLinecap="round" />
      <path d={ROUTE} fill="none" stroke="#FFFFFF" strokeWidth="13" strokeLinecap="round" />
      {/* place names */}
      {[
        [60, 470, "Barcelona"], [235, 360, "Girona"], [380, 440, "Figueres"], [470, 300, "Perpignan"],
        [600, 345, "Narbonne"], [690, 250, "Montpellier"], [795, 215, "Valence"], [905, 140, "Lyon"], [880, 560, "Golfe du Lion"],
      ].map(([x, y, t]) => (
        <text key={t as string} x={x} y={y} fontSize="13" fontWeight="600" fill={t === "Golfe du Lion" ? "#7FA6C9" : "#6B7280"} fontFamily="Inter, sans-serif">{t}</text>
      ))}
    </g>
  )
}

function useRouteGeometry() {
  const ref = useRef<SVGPathElement>(null)
  const [len, setLen] = useState(0)
  useEffect(() => {
    if (ref.current) setLen(ref.current.getTotalLength())
  }, [])
  const at = (t: number) => {
    const p = ref.current?.getPointAtLength(Math.max(0, Math.min(1, t)) * len)
    return p ? { x: p.x, y: p.y } : { x: 120, y: 505 }
  }
  return { ref, len, at }
}

/** Animate from 0 to target, then keep moving slowly while the van is driving. */
function useLiveProgress(target: number, moving: boolean) {
  const [p, setP] = useState(0)
  useEffect(() => {
    let raf = 0
    const start = performance.now()
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / 1400)
      const eased = 1 - Math.pow(1 - t, 3)
      const creep = moving ? ((now - start - 1400) / 1000) * 0.0025 : 0
      setP(t < 1 ? target * eased : Math.min(target + 0.06, target + Math.max(0, creep)))
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [target, moving])
  return p
}

function VanMarker({ x, y, state, label }: { x: number; y: number; state: TrackState; label?: string }) {
  const color = state === "problem" ? "#D64545" : state === "done" ? "#2E9E5B" : "#315BEA"
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r="30" fill={color} opacity="0.16">
        <animate attributeName="r" values="18;34;18" dur="2.2s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.28;0;0.28" dur="2.2s" repeatCount="indefinite" />
      </circle>
      <circle r="19" fill="#FFFFFF" />
      <circle r="16" fill={color} />
      {/* van icon */}
      <g transform="translate(-9 -7)" fill="#FFFFFF">
        <rect x="0" y="1" width="11" height="9" rx="1.5" />
        <path d="M11 4 H15 L18 7.5 V10 H11 Z" />
        <circle cx="4" cy="11.5" r="2" stroke={color} strokeWidth="1" />
        <circle cx="14" cy="11.5" r="2" stroke={color} strokeWidth="1" />
      </g>
      {label && (
        <g transform="translate(0 -44)">
          <rect x={-label.length * 3.7 - 12} y="-15" width={label.length * 7.4 + 24} height="28" rx="14" fill="#0B1020" />
          <path d="M -6 13 L 0 20 L 6 13 Z" fill="#0B1020" />
          <text x="0" y="4" textAnchor="middle" fontSize="13" fontWeight="700" fill="#FFFFFF" fontFamily="Inter, sans-serif">{label}</text>
        </g>
      )}
    </g>
  )
}

function Stop({ x, y, kind, name }: { x: number; y: number; kind: "pickup" | "dropoff"; name?: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {kind === "pickup" ? (
        <>
          <circle r="11" fill="#FFFFFF" stroke="#0B1020" strokeWidth="5" />
        </>
      ) : (
        <>
          <rect x="-11" y="-11" width="22" height="22" rx="3" fill="#0B1020" />
          <rect x="-4" y="-4" width="8" height="8" fill="#FFFFFF" />
        </>
      )}
      {name && (
        <g transform={kind === "pickup" ? "translate(18 22)" : "translate(-18 -22)"}>
          <rect x={kind === "pickup" ? 0 : -name.length * 7.2 - 18} y="-13" width={name.length * 7.2 + 18} height="26" rx="8" fill="#FFFFFF" stroke="#E5E7EB" />
          <text x={kind === "pickup" ? 9 : -9} y="5" textAnchor={kind === "pickup" ? "start" : "end"} fontSize="12" fontWeight="700" fill="#0B1020" fontFamily="Inter, sans-serif">{name}</text>
        </g>
      )}
    </g>
  )
}

function Controls({ zoom, setZoom }: { zoom: number; setZoom: (z: number) => void }) {
  return (
    <div className="absolute right-3 top-3 flex flex-col overflow-hidden rounded-xl bg-white shadow-md">
      <Button aria-label="Zoom in" title="Zoom in" onClick={() => setZoom(Math.min(2.4, zoom + 0.35))} className="flex h-9 w-9 items-center justify-center text-heading hover:bg-neutral-bg"><Plus size={16} /></Button>
      <div className="h-px bg-border" />
      <Button aria-label="Zoom out" title="Zoom out" disabled={zoom <= 1} onClick={() => setZoom(Math.max(1, zoom - 0.35))} className="flex h-9 w-9 items-center justify-center text-heading hover:bg-neutral-bg disabled:opacity-30"><Minus size={16} /></Button>
      <div className="h-px bg-border" />
      <Button aria-label="Centre on the van" title="Centre on the van" onClick={() => setZoom(1.6)} className="flex h-9 w-9 items-center justify-center text-brand hover:bg-neutral-bg"><Crosshair size={16} /></Button>
    </div>
  )
}

/** One delivery: route, pickup, drop-off and the moving van. */
export function LiveMap({
  progress = 0.55,
  state = "ok",
  from = "Barcelona",
  to = "Lyon",
  eta,
  height = 420,
  compact = false,
  className,
  children,
}: {
  progress?: number
  state?: TrackState
  from?: string
  to?: string
  eta?: string
  height?: number | string
  compact?: boolean
  className?: string
  children?: React.ReactNode
}) {
  const { ref, len, at } = useRouteGeometry()
  const target = state === "done" ? 1 : state === "waiting" ? 0 : progress
  const p = useLiveProgress(target, state === "ok" || state === "delay")
  const [zoom, setZoom] = useState(compact ? 1.5 : 1)
  const van = at(p)
  const vb = useMemo(() => {
    const w = 1000 / zoom
    const h = 600 / zoom
    const cx = zoom > 1.05 ? van.x : 500
    const cy = zoom > 1.05 ? van.y : 300
    return `${Math.max(-80, Math.min(1080 - w, cx - w / 2))} ${Math.max(-60, Math.min(660 - h, cy - h / 2))} ${w} ${h}`
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [zoom, Math.round(van.x / 25), Math.round(van.y / 25)])
  const dash = len ? `${p * len} ${len}` : undefined
  const delayFrom = Math.min(1, p + 0.04)
  const delayTo = Math.min(1, p + 0.2)

  return (
    <div className={cn("relative overflow-hidden bg-[#EDEFF2]", className)} style={{ height }}>
      <svg viewBox={vb} preserveAspectRatio={compact ? "xMidYMid slice" : "xMidYMid meet"} className="block h-full w-full">
        <BaseMap />
        {/* remaining route */}
        <path ref={ref} d={ROUTE} fill="none" stroke="#0B1020" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        {/* traffic ahead */}
        {state === "delay" && len > 0 && (
          <path d={ROUTE} fill="none" stroke="#F59E0B" strokeWidth="7" strokeLinecap="round"
            strokeDasharray={`0 ${delayFrom * len} ${(delayTo - delayFrom) * len} ${len}`} />
        )}
        {/* travelled part */}
        <path d={ROUTE} fill="none" stroke="#A3ACBA" strokeWidth="7" strokeLinecap="round" strokeDasharray={dash} />
        <Stop {...at(0)} kind="pickup" name={compact ? undefined : `Pickup · ${from}`} />
        <Stop {...at(1)} kind="dropoff" name={compact ? undefined : `Drop-off · ${to}`} />
        {state !== "waiting" && <VanMarker x={van.x} y={van.y} state={state} label={eta} />}
      </svg>
      {!compact && <Controls zoom={zoom} setZoom={setZoom} />}
      {children}
    </div>
  )
}

/** All active deliveries on one map (dispatcher view). */
export function FleetMap({
  items,
  onOpen,
  height = 520,
}: {
  items: { id: string; ref: string; state: TrackState; label: string; pos: [number, number] }[]
  onOpen: (id: string) => void
  height?: number
}) {
  const [hover, setHover] = useState<string | null>(null)
  return (
    <div className="relative overflow-hidden rounded-2xl border border-border bg-[#EDEFF2]" style={{ height }}>
      <svg viewBox="0 0 1000 600" preserveAspectRatio="xMidYMid meet" className="block h-full w-full">
        <BaseMap />
        {items.map((it) => {
          const [x, y] = it.pos
          const color = it.state === "problem" ? "#D64545" : it.state === "delay" ? "#D97706" : "#315BEA"
          return (
            <g key={it.id} transform={`translate(${x} ${y})`} className="cursor-pointer" onClick={() => onOpen(it.id)}
              onMouseEnter={() => setHover(it.id)} onMouseLeave={() => setHover(null)}>
              {it.state !== "ok" && (
                <circle r="26" fill={color} opacity="0.2">
                  <animate attributeName="r" values="14;30;14" dur="1.8s" repeatCount="indefinite" />
                </circle>
              )}
              <circle r="16" fill="#FFFFFF" />
              <circle r="13" fill={color} />
              <text y="4.5" textAnchor="middle" fontSize="11" fontWeight="800" fill="#FFFFFF" fontFamily="Inter, sans-serif">{it.ref.slice(-2)}</text>
              <g transform="translate(0 -32)" opacity={hover === it.id ? 1 : 0.92}>
                <rect x={-it.label.length * 3.4 - 10} y="-13" width={it.label.length * 6.8 + 20} height="24" rx="12" fill={hover === it.id ? "#0B1020" : "#FFFFFF"} stroke="#E5E7EB" />
                <text y="4" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={hover === it.id ? "#FFFFFF" : "#0B1020"} fontFamily="Inter, sans-serif">{it.label}</text>
              </g>
            </g>
          )
        })}
      </svg>
      <div className="absolute bottom-3 left-3 flex gap-3 rounded-xl bg-white/95 px-3 py-2 text-xs font-semibold text-body shadow-sm">
        <span className="flex items-center gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-brand" /> On time</span>
        <span className="flex items-center gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-shade-d97706" /> At risk</span>
        <span className="flex items-center gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-danger" /> Problem</span>
      </div>
    </div>
  )
}
