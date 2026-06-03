import { motion } from "framer-motion"

export interface Pin {
  xPct: number
  yPct: number
  dir: "l" | "r"
  label: string
  sub: string
}

const ease = [0.16, 1, 0.3, 1] as const

// L-shape dimensions
const SHORT = 18   // short horizontal from dot
const RISE  = 13   // vertical step up
const LONG  = 62   // long horizontal to label
const SVG_W = SHORT + LONG + 4
const SVG_H = RISE + 3

export function AnnotationPin({
  xPct, yPct, dir, label, sub, visible, delay,
}: Pin & { visible: boolean; delay: number }) {

  // Unique gradient id per pin
  const gid = `pin-${dir}-${xPct}-${yPct}`.replace(/\./g, "_")

  // SVG paths
  // "r": start at bottom-left (dot side), step right SHORT, up RISE, right LONG
  const pathR = `M 2 ${RISE + 1} H ${SHORT + 2} V 1 H ${SHORT + LONG + 2}`
  // "l": mirror – start at bottom-right, step left SHORT, up RISE, left LONG
  const pathL = `M ${SHORT + LONG + 2} ${RISE + 1} H ${LONG + 2} V 1 H 2`

  return (
    <div
      className="absolute pointer-events-none"
      style={{ left: `${xPct}%`, top: `${yPct}%` }}
    >
      {/* Dot — traffic red */}
      <motion.span
        animate={{ opacity: visible ? 1 : 0, scale: visible ? 1 : 0 }}
        transition={{ duration: 0.18, ease, delay: visible ? delay : 0 }}
        className="absolute w-[6px] h-[6px] rounded-full -translate-x-1/2 -translate-y-1/2"
        style={{
          background: "#ff2200",
          boxShadow: "0 0 6px rgba(255,34,0,0.95), 0 0 14px rgba(255,34,0,0.4)",
        }}
      />

      {/* L-shape SVG line */}
      <motion.div
        animate={{ opacity: visible ? 1 : 0 }}
        transition={{ duration: 0.05, delay: visible ? delay + 0.06 : 0 }}
        className="absolute"
        style={{
          left: dir === "r" ? "3px" : undefined,
          right: dir === "l" ? "3px" : undefined,
          top: -(SVG_H),
        }}
      >
        <svg
          width={SVG_W}
          height={SVG_H}
          overflow="visible"
          style={{ display: "block" }}
        >
          <defs>
            <linearGradient id={gid} x1="0%" y1="0%" x2="100%" y2="0%">
              {dir === "r" ? (
                <>
                  <stop offset="0%"   stopColor="#ff2200" stopOpacity="0.9" />
                  <stop offset="55%"  stopColor="#ff6600" stopOpacity="0.65" />
                  <stop offset="100%" stopColor="#00e5ff" stopOpacity="0.7" />
                </>
              ) : (
                <>
                  <stop offset="0%"   stopColor="#00e5ff" stopOpacity="0.7" />
                  <stop offset="45%"  stopColor="#ff6600" stopOpacity="0.65" />
                  <stop offset="100%" stopColor="#ff2200" stopOpacity="0.9" />
                </>
              )}
            </linearGradient>
          </defs>
          <motion.path
            d={dir === "r" ? pathR : pathL}
            stroke={`url(#${gid})`}
            strokeWidth="0.9"
            fill="none"
            strokeLinecap="square"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: visible ? 1 : 0 }}
            transition={{ duration: 0.38, ease, delay: visible ? delay + 0.07 : 0 }}
            style={{
              filter: "drop-shadow(0 0 2px rgba(255,34,0,0.35)) drop-shadow(0 0 4px rgba(0,229,255,0.2))",
            }}
          />
        </svg>
      </motion.div>

      {/* Label */}
      <motion.div
        animate={{ opacity: visible ? 1 : 0, x: visible ? 0 : (dir === "r" ? -5 : 5) }}
        transition={{ duration: 0.2, ease, delay: visible ? delay + 0.28 : 0 }}
        className="absolute"
        style={{
          top: -(RISE + SVG_H + 1),
          left:  dir === "r" ? `${SHORT + LONG + 10}px` : undefined,
          right: dir === "l" ? `${SHORT + LONG + 10}px` : undefined,
          textAlign: dir === "l" ? "right" : "left",
        }}
      >
        <div className="font-mono text-[7.5px] tracking-[0.22em] text-white/80 uppercase whitespace-nowrap">
          {label}
        </div>
        <div
          className="font-mono text-[6.5px] tracking-[0.14em] uppercase whitespace-nowrap mt-px"
          style={{ color: "#ff2200", opacity: 0.75 }}
        >
          {sub}
        </div>
      </motion.div>
    </div>
  )
}
