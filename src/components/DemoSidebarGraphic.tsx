import React, { useMemo } from 'react'
import { motion } from 'framer-motion'
import { Globe2, ShieldCheck } from 'lucide-react'

type LonLat = [number, number]

// Simplified continental polygons in [longitude, latitude] degrees
const CONTINENT_POLYGONS: LonLat[][] = [
  // North & Central America
  [
    [-168, 65],
    [-160, 71],
    [-140, 70],
    [-125, 71],
    [-110, 73],
    [-95, 72],
    [-80, 68],
    [-65, 62],
    [-53, 52],
    [-55, 46],
    [-66, 44],
    [-75, 36],
    [-80, 26],
    [-83, 29],
    [-89, 30],
    [-97, 26],
    [-96, 19],
    [-88, 21],
    [-83, 15],
    [-79, 9],
    [-85, 10],
    [-93, 15],
    [-105, 20],
    [-113, 30],
    [-118, 33],
    [-124, 41],
    [-125, 49],
    [-137, 58],
    [-152, 60],
    [-162, 56],
  ],
  // Greenland
  [
    [-55, 68],
    [-45, 77],
    [-22, 78],
    [-18, 70],
    [-42, 60],
    [-52, 64],
  ],
  // South America
  [
    [-79, 9],
    [-72, 12],
    [-61, 10],
    [-50, 1],
    [-35, -6],
    [-38, -14],
    [-40, -22],
    [-48, -28],
    [-55, -35],
    [-63, -41],
    [-67, -50],
    [-69, -55],
    [-75, -52],
    [-73, -40],
    [-71, -30],
    [-71, -18],
    [-78, -12],
    [-81, -4],
  ],
  // UK & Ireland
  [
    [-10, 52],
    [-8, 57],
    [-2, 59],
    [2, 53],
    [1.5, 50.5],
    [-5, 50],
    [-9, 51.5],
  ],
  // Continental Europe
  [
    [-9, 37],
    [-9, 43],
    [-2, 43],
    [-4, 48],
    [2, 51],
    [8, 54],
    [10, 58],
    [6, 61],
    [15, 69],
    [28, 71],
    [34, 68],
    [28, 60],
    [21, 56],
    [19, 54],
    [24, 54],
    [30, 50],
    [32, 46],
    [28, 42],
    [24, 38],
    [20, 39],
    [18, 41],
    [15, 38],
    [12, 44],
    [8, 44],
    [3, 42],
    [0, 38],
    [-5, 36],
  ],
  // Africa
  [
    [-17, 15],
    [-16, 22],
    [-10, 32],
    [-5, 36],
    [10, 37],
    [12, 33],
    [24, 32],
    [32, 31],
    [39, 20],
    [43, 12],
    [51, 12],
    [49, 4],
    [41, -2],
    [40, -11],
    [35, -20],
    [32, -28],
    [26, -34],
    [18, -35],
    [15, -26],
    [12, -16],
    [12, -6],
    [9, 4],
    [2, 6],
    [-8, 4],
    [-15, 11],
  ],
  // Madagascar
  [
    [44, -25],
    [47, -25],
    [50, -16],
    [49, -12],
    [45, -17],
  ],
  // Asia (Middle East, Russia, India, China, SE Asia)
  [
    [28, 42],
    [36, 42],
    [40, 44],
    [38, 55],
    [45, 66],
    [65, 70],
    [95, 74],
    [130, 72],
    [165, 67],
    [176, 65],
    [162, 59],
    [156, 51],
    [141, 53],
    [135, 44],
    [128, 35],
    [126, 38],
    [121, 39],
    [122, 31],
    [116, 23],
    [109, 20],
    [109, 12],
    [104, 1],
    [100, 7],
    [98, 16],
    [91, 22],
    [85, 19],
    [80, 12],
    [77, 8],
    [73, 18],
    [68, 23],
    [60, 25],
    [56, 25],
    [50, 29],
    [52, 24],
    [59, 22],
    [52, 16],
    [44, 13],
    [39, 20],
    [35, 30],
    [35, 36],
    [27, 37],
  ],
  // Japan
  [
    [130, 32],
    [135, 34],
    [140, 36],
    [142, 41],
    [145, 44],
    [141, 45],
    [139, 40],
    [134, 35],
  ],
  // Maritime SE Asia (Sumatra / Java / Borneo)
  [
    [96, 5],
    [104, 0],
    [106, -6],
    [114, -8],
    [112, -7],
    [102, -3],
    [98, 2],
  ],
  [
    [109, 1],
    [117, 6],
    [118, 0],
    [114, -3],
    [110, -2],
  ],
  // Australia
  [
    [114, -22],
    [122, -17],
    [130, -12],
    [136, -12],
    [136, -15],
    [141, -16],
    [142, -11],
    [149, -20],
    [153, -28],
    [150, -37],
    [141, -38],
    [136, -35],
    [129, -32],
    [122, -34],
    [115, -34],
    [114, -27],
  ],
  // New Zealand
  [
    [167, -46],
    [173, -42],
    [178, -37],
    [175, -35],
    [172, -41],
    [168, -45],
  ],
]

function pointInPolygon(lon: number, lat: number, polygon: LonLat[]): boolean {
  let inside = false
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const [xi, yi] = polygon[i]
    const [xj, yj] = polygon[j]
    const intersect =
      yi > lat !== yj > lat &&
      lon < ((xj - xi) * (lat - yi)) / (yj - yi) + xi
    if (intersect) inside = !inside
  }
  return inside
}

function generateWorldDots(): { x: number; y: number }[] {
  const dots: { x: number; y: number }[] = []
  const step = 4.2
  for (let lat = -56; lat <= 78; lat += step) {
    for (let lon = -172; lon <= 178; lon += step) {
      if (CONTINENT_POLYGONS.some((poly) => pointInPolygon(lon, lat, poly))) {
        dots.push({
          x: Number((lon + 180).toFixed(1)),
          y: Number((90 - lat).toFixed(1)),
        })
      }
    }
  }
  return dots
}

interface HubPoint {
  code: string
  lon: number
  lat: number
  pillOffsetX: number
  pillOffsetY: number
}

const ACTIVE_HUBS: HubPoint[] = [
  { code: 'US', lon: -98, lat: 39, pillOffsetX: 0, pillOffsetY: -13 },
  { code: 'UK', lon: -2, lat: 53, pillOffsetX: -16, pillOffsetY: -13 },
  { code: 'DE', lon: 11, lat: 51, pillOffsetX: 16, pillOffsetY: -13 },
  { code: 'IN', lon: 78, lat: 19, pillOffsetX: -5, pillOffsetY: 14 },
  { code: 'SG', lon: 104, lat: 1.5, pillOffsetX: 14, pillOffsetY: 13 },
]

function project(lon: number, lat: number) {
  return { x: lon + 180, y: 90 - lat }
}

export const DemoSidebarGraphic: React.FC = () => {
  const worldDots = useMemo(() => generateWorldDots(), [])

  const projectedHubs = useMemo(
    () =>
      ACTIVE_HUBS.map((hub) => {
        const pt = project(hub.lon, hub.lat)
        return { ...hub, x: pt.x, y: pt.y }
      }),
    []
  )

  const [us, uk, de, india, sg] = projectedHubs

  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#08091A]/80 p-4 backdrop-blur-xl shadow-[0_18px_50px_-15px_rgba(0,0,0,0.65)]">
      {/* Ambient Indigo Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-[#6366F1]/30 blur-2xl"
      />

      {/* Header Row */}
      <div className="relative z-10 flex items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10B981] opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#10B981]" />
          </span>
          <span className="font-mono text-[10px] uppercase tracking-wider text-emerald-300">
            Live Global Hiring Snapshot
          </span>
        </div>
        <Globe2 className="w-3.5 h-3.5 text-[#6366F1] shrink-0" />
      </div>

      {/* Real Dotted World Map Illustration with Plotted Country Hubs */}
      <div className="relative w-full aspect-[2.3/1] overflow-hidden rounded-xl border border-white/[0.08] bg-gradient-to-br from-[#0F1056]/80 via-[#08091A] to-[#060714]">
        <svg
          viewBox="0 10 360 152"
          fill="none"
          className="h-full w-full"
          role="img"
          aria-label="Dotted world map highlighting active SKYWAY GLOBAL hubs in US, UK, Germany, India, and Singapore"
        >
          <defs>
            <radialGradient id="demoMapGlow" cx="52%" cy="45%" r="55%">
              <stop offset="0%" stopColor="#6366F1" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#6366F1" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="demoArcGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#818CF8" stopOpacity="0.45" />
              <stop offset="50%" stopColor="#6366F1" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#10B981" stopOpacity="0.85" />
            </linearGradient>
          </defs>

          {/* Subtle Radial Map Glow & Equator/Tropic Guides */}
          <rect x="0" y="10" width="360" height="152" fill="url(#demoMapGlow)" />
          <line
            x1="0"
            y1="90"
            x2="360"
            y2="90"
            stroke="rgba(148,163,184,0.08)"
            strokeDasharray="2 3"
          />
          <line
            x1="180"
            y1="10"
            x2="180"
            y2="162"
            stroke="rgba(148,163,184,0.08)"
            strokeDasharray="2 3"
          />

          {/* Dotted Continents */}
          <g fill="rgba(199, 210, 254, 0.34)">
            {worldDots.map((dot, idx) => (
              <circle key={idx} cx={dot.x} cy={dot.y} r="1.25" />
            ))}
          </g>

          {/* Network Arcs Connecting Real Hub Coordinates */}
          <path
            d={`M${us.x} ${us.y} Q${(us.x + uk.x) / 2} 14 ${uk.x} ${uk.y}`}
            stroke="url(#demoArcGrad)"
            strokeWidth="1.2"
            strokeDasharray="2.5 2"
          />
          <path
            d={`M${uk.x} ${uk.y} Q${(uk.x + india.x) / 2} 28 ${india.x} ${india.y}`}
            stroke="url(#demoArcGrad)"
            strokeWidth="1.2"
          />
          <path
            d={`M${de.x} ${de.y} Q${(de.x + india.x) / 2} 38 ${india.x} ${india.y}`}
            stroke="url(#demoArcGrad)"
            strokeWidth="1.15"
          />
          <path
            d={`M${india.x} ${india.y} Q${(india.x + sg.x) / 2} 66 ${sg.x} ${sg.y}`}
            stroke="url(#demoArcGrad)"
            strokeWidth="1.2"
          />

          {/* Active Hub Map Markers & Labels */}
          {projectedHubs.map((hub, idx) => {
            const labelX = hub.x + hub.pillOffsetX
            const labelY = hub.y + hub.pillOffsetY

            return (
              <motion.g
                key={hub.code}
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
              >
                {/* Hairline Connector from Country Coordinate to Pill */}
                <line
                  x1={hub.x}
                  y1={hub.y}
                  x2={labelX}
                  y2={labelY}
                  stroke="rgba(16,185,129,0.55)"
                  strokeWidth="0.75"
                />

                {/* Pulsing Map Pin Halo */}
                <circle
                  cx={hub.x}
                  cy={hub.y}
                  r="5.5"
                  fill="rgba(16,185,129,0.2)"
                />
                <circle
                  cx={hub.x}
                  cy={hub.y}
                  r="2.4"
                  fill="#10B981"
                  stroke="#060714"
                  strokeWidth="0.8"
                />

                {/* Country Code Pill */}
                <rect
                  x={labelX - 11.5}
                  y={labelY - 6.5}
                  width="23"
                  height="13"
                  rx="6.5"
                  fill="#0F1056"
                  stroke="rgba(99,102,241,0.65)"
                  strokeWidth="0.9"
                />
                <text
                  x={labelX}
                  y={labelY + 2.4}
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="7"
                  fontWeight="700"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {hub.code}
                </text>
              </motion.g>
            )
          })}
        </svg>
      </div>

      {/* Bottom Hub Strip */}
      <div className="relative z-10 mt-3 flex items-center justify-between gap-2 text-[11px] text-slate-300">
        <span className="font-mono text-[10.5px] text-slate-300 truncate">
          ● US · UK · IN · DE · SG — 48h Onboarding
        </span>
        <span className="inline-flex items-center gap-1 font-mono text-[10px] text-indigo-300 shrink-0">
          <ShieldCheck className="w-3 h-3 text-[#10B981]" />
          Active
        </span>
      </div>
    </div>
  )
}
