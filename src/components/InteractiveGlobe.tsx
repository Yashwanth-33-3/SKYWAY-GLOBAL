import React, { useEffect, useMemo, useRef, useState } from 'react'
import createGlobe from 'cobe'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, Clock, Globe2, ShieldCheck, Sparkles } from 'lucide-react'
import {
  COUNTRY_HUBS,
  CountryHub,
  REGION_FOCUS_ANGLES,
  Region,
  locationToAngles,
} from '../data/countries'
import { CountryFlag } from './CountryFlag'

interface InteractiveGlobeProps {
  onSelectForCalculator: (countryId: string) => void
}

interface ProjectedPin {
  country: CountryHub
  xPct: number
  yPct: number
  depth: number
  visible: boolean
}

const REGIONS: Region[] = ['All', 'Americas', 'EMEA', 'APAC']
const GLOBE_SCALE = 1.15

// Shortest angular difference in [-PI, PI] so globe always takes the shortest path
function shortestAngleDelta(from: number, to: number): number {
  const twoPi = Math.PI * 2
  let diff = (((to - from) % twoPi) + twoPi) % twoPi
  if (diff > Math.PI) diff -= twoPi
  return diff
}

// Project (lat, lng) into cobe camera space for clickable/hoverable pin overlays
function projectCountry(
  country: CountryHub,
  phi: number,
  theta: number
): ProjectedPin {
  const latRad = (country.lat * Math.PI) / 180
  const lngRad = (country.lng * Math.PI) / 180
  const px = Math.cos(latRad) * Math.cos(lngRad)
  const py = Math.sin(latRad)
  const pz = -Math.cos(latRad) * Math.sin(lngRad)

  const cp = Math.cos(phi)
  const sp = Math.sin(phi)
  const ct = Math.cos(theta)
  const st = Math.sin(theta)

  // cobe shader computes m = l * L with L = J(theta, phi), so l = L * m (rows of L dot P)
  const lx = px * cp + pz * sp
  const ly = px * (sp * st) + py * ct + pz * (-cp * st)
  const lz = px * (-sp * ct) + py * st + pz * (cp * ct)

  // cobe sphere clip radius is sqrt(0.64) * scale = 0.8 * scale of half-canvas
  const xPct = 50 + lx * 40 * GLOBE_SCALE
  const yPct = 50 - ly * 40 * GLOBE_SCALE

  return {
    country,
    xPct,
    yPct,
    depth: lz,
    visible: lz > 0.12,
  }
}

export const InteractiveGlobe: React.FC<InteractiveGlobeProps> = ({
  onSelectForCalculator,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const containerRef = useRef<HTMLDivElement | null>(null)
  const pinElsRef = useRef<Record<string, HTMLButtonElement | null>>({})

  const [activeRegion, setActiveRegion] = useState<Region>('All')
  const [selectedCountry, setSelectedCountry] = useState<CountryHub>(
    COUNTRY_HUBS.find((c) => c.id === 'germany') ?? COUNTRY_HUBS[0]
  )
  const [isDragging, setIsDragging] = useState(false)

  // Mutable animation refs to avoid React re-render overhead inside 60fps loop
  const phiRef = useRef<number>(REGION_FOCUS_ANGLES.All.phi)
  const thetaRef = useRef<number>(REGION_FOCUS_ANGLES.All.theta)
  const targetPhiRef = useRef<number | null>(null)
  const targetThetaRef = useRef<number | null>(null)
  const pointerDownRef = useRef<{ x: number; y: number } | null>(null)
  const velocityRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 })
  const hoveredPinRef = useRef<boolean>(false)
  const pauseAutoRotateUntilRef = useRef<number>(0)
  const selectedIdRef = useRef<string>(selectedCountry.id)

  useEffect(() => {
    selectedIdRef.current = selectedCountry.id
  }, [selectedCountry.id])

  const filteredCountries = useMemo(() => {
    if (activeRegion === 'All') return COUNTRY_HUBS
    return COUNTRY_HUBS.filter((c) => c.region === activeRegion)
  }, [activeRegion])

  const handleRegionChange = (region: Region) => {
    setActiveRegion(region)
    const target = REGION_FOCUS_ANGLES[region]
    targetPhiRef.current = phiRef.current + shortestAngleDelta(phiRef.current, target.phi)
    targetThetaRef.current = Math.max(-0.75, Math.min(1.05, target.theta))
    pauseAutoRotateUntilRef.current = performance.now() + 3000

    if (region !== 'All') {
      const firstInRegion = COUNTRY_HUBS.find((c) => c.region === region)
      if (firstInRegion) setSelectedCountry(firstInRegion)
    }
  }

  const handleSelectCountry = (country: CountryHub) => {
    setSelectedCountry(country)
    const target = locationToAngles(country.lat, country.lng)
    targetPhiRef.current = phiRef.current + shortestAngleDelta(phiRef.current, target.phi)
    targetThetaRef.current = Math.max(-0.75, Math.min(1.05, target.theta))
    pauseAutoRotateUntilRef.current = performance.now() + 3500
  }

  useEffect(() => {
    const canvas = canvasRef.current
    const container = containerRef.current
    if (!canvas || !container) return

    let width = container.offsetWidth || 480
    let globe: ReturnType<typeof createGlobe> | null = null

    const markers = COUNTRY_HUBS.map((c) => ({
      location: [c.lat, c.lng] as [number, number],
      size: c.id === selectedCountry.id ? 0.08 : 0.045,
    }))

    const initGlobe = () => {
      width = container.offsetWidth || 420
      const dpr = Math.min(window.devicePixelRatio || 1, 2)

      globe = createGlobe(canvas, {
        devicePixelRatio: dpr,
        width: width * dpr,
        height: width * dpr,
        phi: phiRef.current,
        theta: thetaRef.current,
        dark: 1,
        diffuse: 1.35,
        scale: GLOBE_SCALE,
        mapSamples: 18000,
        mapBrightness: 6.5,
        mapBaseBrightness: 0.06,
        baseColor: [0.09, 0.11, 0.42],
        markerColor: [0.39, 0.4, 0.96],
        glowColor: [0.24, 0.27, 0.85],
        opacity: 0.94,
        markers,
        onRender: (state) => {
          // Smoothly fly to target if user selected a region or country
          if (targetPhiRef.current !== null && targetThetaRef.current !== null) {
            const dPhi = targetPhiRef.current - phiRef.current
            const dTheta = targetThetaRef.current - thetaRef.current
            phiRef.current += dPhi * 0.1
            thetaRef.current += dTheta * 0.1

            if (Math.abs(dPhi) < 0.002 && Math.abs(dTheta) < 0.002) {
              phiRef.current = targetPhiRef.current
              thetaRef.current = targetThetaRef.current
              targetPhiRef.current = null
              targetThetaRef.current = null
            }
          } else if (!pointerDownRef.current) {
            // Apply drag inertia
            phiRef.current += velocityRef.current.x
            thetaRef.current = Math.max(
              -0.75,
              Math.min(1.05, thetaRef.current + velocityRef.current.y)
            )
            velocityRef.current.x *= 0.92
            velocityRef.current.y *= 0.92

            // Auto-rotate gently when idle, not hovering a pin, and not right after selecting a hub
            if (
              !hoveredPinRef.current &&
              performance.now() > pauseAutoRotateUntilRef.current &&
              Math.abs(velocityRef.current.x) < 0.0005
            ) {
              phiRef.current += 0.0026
            }
          }

          state.phi = phiRef.current
          state.theta = thetaRef.current
          state.width = width * dpr
          state.height = width * dpr
          state.markers = COUNTRY_HUBS.map((c) => ({
            location: [c.lat, c.lng],
            size: c.id === selectedIdRef.current ? 0.085 : 0.042,
          }))

          // Update DOM pin positions smoothly at 60fps without React state churn
          for (const country of COUNTRY_HUBS) {
            const el = pinElsRef.current[country.id]
            if (!el) continue
            const proj = projectCountry(country, phiRef.current, thetaRef.current)
            el.style.left = `${proj.xPct}%`
            el.style.top = `${proj.yPct}%`
            if (proj.visible) {
              const fade = Math.min(1, (proj.depth - 0.12) * 3.5)
              el.style.opacity = String(fade)
              el.style.pointerEvents = 'auto'
              el.style.transform = `translate(-50%, -50%) scale(${
                country.id === selectedIdRef.current ? 1.15 : 0.9 + fade * 0.1
              })`
            } else {
              el.style.opacity = '0'
              el.style.pointerEvents = 'none'
            }
          }
        },
      })
    }

    initGlobe()

    const updateSize = () => {
      if (!container) return
      const nextWidth = container.offsetWidth
      if (nextWidth > 0 && Math.abs(nextWidth - width) > 2) {
        globe?.destroy()
        initGlobe()
      }
    }

    const resizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(updateSize)
        : null
    resizeObserver?.observe(container)
    window.addEventListener('resize', updateSize)

    return () => {
      resizeObserver?.disconnect()
      window.removeEventListener('resize', updateSize)
      globe?.destroy()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    // Cancel active target animation if user grabs the globe
    targetPhiRef.current = null
    targetThetaRef.current = null
    pointerDownRef.current = { x: e.clientX, y: e.clientY }
    velocityRef.current = { x: 0, y: 0 }
    setIsDragging(true)
  }

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!pointerDownRef.current) return
    const dx = e.clientX - pointerDownRef.current.x
    const dy = e.clientY - pointerDownRef.current.y
    pointerDownRef.current = { x: e.clientX, y: e.clientY }

    const deltaPhi = dx * 0.0065
    const deltaTheta = dy * 0.005

    phiRef.current += deltaPhi
    thetaRef.current = Math.max(-0.75, Math.min(1.05, thetaRef.current + deltaTheta))
    velocityRef.current = { x: deltaPhi * 0.65, y: deltaTheta * 0.5 }
  }

  const endDrag = () => {
    pointerDownRef.current = null
    setIsDragging(false)
  }

  return (
    <div className="relative w-full rounded-[28px] bg-[#030418] bg-[radial-gradient(115%_95%_at_74%_56%,rgba(99,102,241,0.34)_0%,rgba(28,31,122,0.72)_34%,rgba(7,8,46,0.96)_68%,#020312_100%)] p-5 sm:p-6 border border-white/10 text-white overflow-hidden">
      {/* Outer Space Cosmic Nebula & Starfield */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_42%_at_72%_24%,rgba(129,140,248,0.22),transparent_72%),radial-gradient(ellipse_55%_45%_at_18%_84%,rgba(34,211,238,0.14),transparent_70%),radial-gradient(ellipse_45%_35%_at_15%_15%,rgba(99,102,241,0.16),transparent_70%)]"
      />
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-75"
        preserveAspectRatio="none"
        viewBox="0 0 800 560"
      >
        <g fill="#FFFFFF">
          <circle cx="48" cy="64" r="1" opacity="0.65" />
          <circle cx="132" cy="42" r="0.8" opacity="0.45" />
          <circle cx="215" cy="96" r="1.1" opacity="0.55" />
          <circle cx="298" cy="38" r="0.7" opacity="0.4" />
          <circle cx="410" cy="54" r="1.2" opacity="0.7" />
          <circle cx="520" cy="32" r="0.8" opacity="0.5" />
          <circle cx="640" cy="62" r="1" opacity="0.6" />
          <circle cx="742" cy="48" r="1.3" opacity="0.75" />
          <circle cx="770" cy="136" r="0.8" opacity="0.45" />
          <circle cx="72" cy="186" r="0.9" opacity="0.5" />
          <circle cx="176" cy="210" r="1.2" opacity="0.6" />
          <circle cx="268" cy="168" r="0.7" opacity="0.4" />
          <circle cx="348" cy="232" r="0.9" opacity="0.45" />
          <circle cx="46" cy="312" r="1.1" opacity="0.55" />
          <circle cx="144" cy="348" r="0.8" opacity="0.4" />
          <circle cx="242" cy="296" r="1" opacity="0.5" />
          <circle cx="58" cy="442" r="1.2" opacity="0.6" />
          <circle cx="192" cy="492" r="0.9" opacity="0.45" />
          <circle cx="318" cy="518" r="1.1" opacity="0.55" />
          <circle cx="754" cy="284" r="1" opacity="0.5" />
          <circle cx="728" cy="412" r="1.2" opacity="0.65" />
          <circle cx="768" cy="498" r="0.8" opacity="0.45" />
          <circle cx="628" cy="524" r="1" opacity="0.5" />
        </g>
        <g fill="#A5B4FC">
          <circle cx="92" cy="118" r="1.3" opacity="0.7" />
          <circle cx="372" cy="108" r="1.1" opacity="0.6" />
          <circle cx="696" cy="96" r="1.4" opacity="0.75" />
          <circle cx="288" cy="416" r="1.2" opacity="0.55" />
          <circle cx="712" cy="188" r="1.1" opacity="0.6" />
        </g>
        <g fill="#67E8F9">
          <circle cx="114" cy="472" r="1.2" opacity="0.65" />
          <circle cx="584" cy="84" r="1.1" opacity="0.6" />
          <circle cx="744" cy="356" r="1.2" opacity="0.55" />
        </g>
      </svg>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -right-24 h-72 w-72 rounded-full bg-[#6366F1]/25 blur-[95px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-cyan-400/15 blur-[85px]"
      />

      {/* Top Bar: Live Coverage Pill + Region Filter Pills */}
      <div className="relative z-10 flex flex-col gap-3 mb-2">
        <div className="flex items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/[0.07] border border-white/10 px-3 py-1 backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
            </span>
            <span className="font-mono text-[11px] uppercase tracking-wider text-slate-200">
              Live EOR Network · Drag to Explore
            </span>
          </div>
          <div className="hidden sm:flex items-center gap-1.5 text-xs font-mono text-indigo-200/80">
            <Globe2 className="w-3.5 h-3.5 text-[#6366F1]" />
            <span>120+ Entities</span>
          </div>
        </div>

        {/* Region Filter Pills */}
        <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Filter globe by region">
          {REGIONS.map((region) => {
            const isActive = activeRegion === region
            return (
              <button
                key={region}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleRegionChange(region)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-[#6366F1] text-white shadow-[0_0_20px_rgba(99,102,241,0.55)]'
                    : 'bg-white/[0.06] text-slate-300 hover:bg-white/[0.12] hover:text-white border border-white/10'
                }`}
              >
                {REGION_FOCUS_ANGLES[region].label}
              </button>
            )
          })}
        </div>
      </div>

      {/* Left Column (Featured EOR Hubs above Country Card) + Large Right-Side Globe */}
      <div className="relative z-10 mt-5 flex flex-col sm:flex-row sm:items-stretch justify-between gap-4">
        {/* Left Column: Featured EOR Hubs (top, frameless 3x4) + Country Details Card (bottom) */}
        <div className="order-2 sm:order-1 w-full sm:w-[244px] lg:w-[248px] xl:w-[260px] shrink-0 flex flex-col justify-between gap-4">
          {/* Featured EOR Hubs in the space above the country details card (no bounding frame, 3x4 grid) */}
          <div className="pt-1">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11px] font-mono uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#6366F1]" />
                Featured EOR Hubs ({filteredCountries.length})
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {filteredCountries.map((country) => {
                const active = selectedCountry.id === country.id
                return (
                  <button
                    key={country.id}
                    type="button"
                    onClick={() => handleSelectCountry(country)}
                    className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-2.5 py-2 font-mono text-[11px] font-semibold transition-all ${
                      active
                        ? 'bg-white text-[#0F1056] shadow-sm'
                        : 'bg-white/[0.06] text-white hover:bg-white/[0.14] border border-white/10'
                    }`}
                  >
                    <CountryFlag code={country.code} />
                    <span>{country.code}</span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Left Side Bottom: Glassmorphic Country Status Card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedCountry.id}
              initial={{ opacity: 0, y: 10, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.97 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              className="w-full z-20 rounded-2xl bg-[#07082E]/90 backdrop-blur-xl border border-white/15 p-3.5 text-white shadow-[0_18px_45px_-12px_rgba(0,0,0,0.65)]"
            >
              <div className="flex items-start justify-between gap-2 mb-2.5">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="inline-flex items-center gap-1.5 rounded-lg bg-white/[0.1] border border-white/15 px-2 py-1.5 shrink-0">
                    <CountryFlag code={selectedCountry.code} />
                    <span className="font-mono text-[11px] font-bold leading-none text-white">
                      {selectedCountry.code}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display text-sm font-bold text-white leading-tight truncate">
                      {selectedCountry.name}
                    </h3>
                    <div className="mt-1 inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/25 px-2 py-0.5 whitespace-nowrap">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shrink-0" />
                      <span className="font-mono text-[9.5px] font-medium text-emerald-300 whitespace-nowrap">
                        {selectedCountry.entityStatus}
                      </span>
                    </div>
                  </div>
                </div>
                <span className="shrink-0 rounded-md bg-white/[0.1] px-2 py-0.5 font-mono text-[10px] font-semibold text-white border border-white/15">
                  {selectedCountry.currency}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2.5 py-2.5 my-2.5 border-y border-white/10 text-xs">
                <div>
                  <div className="flex items-center gap-1 text-[9.5px] uppercase tracking-wider text-slate-400">
                    <Clock className="w-3 h-3 text-[#6366F1]" />
                    <span>Onboarding</span>
                  </div>
                  <p className="mt-0.5 text-[11px] font-medium text-white">
                    {selectedCountry.onboardingSpeed}
                  </p>
                </div>
                <div>
                  <div className="flex items-center gap-1 text-[9.5px] uppercase tracking-wider text-slate-400">
                    <ShieldCheck className="w-3 h-3 text-cyan-400" />
                    <span>Payroll</span>
                  </div>
                  <p className="mt-0.5 font-mono text-[11px] font-medium text-white">
                    {selectedCountry.currency} ({selectedCountry.currencySymbol})
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onSelectForCalculator(selectedCountry.id)}
                className="group w-full inline-flex items-center justify-between rounded-xl bg-[#6366F1]/25 hover:bg-[#6366F1] border border-[#6366F1]/50 px-3.5 py-2.5 text-xs font-semibold text-white transition-all duration-200"
              >
                <span>Calculate Hiring Cost</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
              </button>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right Side: Maximized Proportional 3D Globe */}
        <div className="order-1 sm:order-2 flex-1 min-w-0 flex items-center justify-center sm:justify-end">
          <div className="relative w-full max-w-[380px] sm:max-w-[390px] lg:max-w-[400px] aspect-square flex items-center justify-center">
            {/* Subtle decorative orbital ring */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-[4%] rounded-full border border-indigo-400/15"
            />

            <div
              ref={containerRef}
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={endDrag}
              onPointerCancel={endDrag}
              onPointerLeave={endDrag}
              className={`relative w-full h-full select-none touch-pan-y ${
                isDragging ? 'cursor-grabbing' : 'cursor-grab'
              }`}
            >
              <canvas
                ref={canvasRef}
                aria-label="Interactive 3D Global EOR Coverage Globe"
                className="w-full h-full block"
              />

              {/* Interactive Projected Country Pins */}
              <div className="pointer-events-none absolute inset-0 overflow-hidden">
                {COUNTRY_HUBS.map((country) => {
                  const isSelected = selectedCountry.id === country.id
                  const inRegion =
                    activeRegion === 'All' || country.region === activeRegion
                  return (
                    <button
                      key={country.id}
                      ref={(el) => {
                        pinElsRef.current[country.id] = el
                      }}
                      type="button"
                      aria-label={`Inspect ${country.name} EOR entity`}
                      onPointerDown={(e) => e.stopPropagation()}
                      onMouseEnter={() => {
                        hoveredPinRef.current = true
                        setSelectedCountry(country)
                      }}
                      onMouseLeave={() => {
                        hoveredPinRef.current = false
                      }}
                      onClick={(e) => {
                        e.stopPropagation()
                        handleSelectCountry(country)
                      }}
                      className={`group absolute flex items-center justify-center rounded-full transition-colors duration-200 focus:outline-none ${
                        inRegion ? 'visible' : 'opacity-25'
                      }`}
                      style={{ opacity: 0 }}
                    >
                      <span
                        className={`relative flex items-center justify-center rounded-full ${
                          isSelected ? 'h-6 w-6' : 'h-4 w-4'
                        }`}
                      >
                        {isSelected && (
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-60" />
                        )}
                        <span
                          className={`relative inline-flex rounded-full border transition-all ${
                            isSelected
                              ? 'h-3.5 w-3.5 bg-cyan-300 border-white shadow-[0_0_14px_rgba(34,211,238,0.95)]'
                              : 'h-2.5 w-2.5 bg-[#6366F1] border-indigo-200/80 group-hover:scale-125 group-hover:bg-cyan-300'
                          }`}
                        />
                      </span>
                      <span
                        className={`pointer-events-none absolute left-1/2 -top-6 -translate-x-1/2 whitespace-nowrap rounded-md px-1.5 py-0.5 font-mono text-[10px] font-medium tracking-tight transition-all ${
                          isSelected
                            ? 'bg-[#07082E]/95 text-white border border-cyan-400/50 shadow-lg opacity-100'
                            : 'bg-[#07082E]/80 text-white border border-white/10 opacity-0 group-hover:opacity-100'
                        }`}
                      >
                        {country.code}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
