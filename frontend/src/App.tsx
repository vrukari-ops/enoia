import { motion, useScroll, useTransform } from "framer-motion"
import { useRef, useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { AnnotationPin, type Pin } from "./components/AnnotationPin"

const ease = [0.16, 1, 0.3, 1] as const
const viewportOnce = { once: true, margin: "-80px" } as const

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
}

function fadeIn(delay = 0) {
  return {
    initial: { opacity: 0, y: 28 },
    whileInView: { opacity: 1, y: 0 },
    viewport: viewportOnce,
    transition: { duration: 1, ease, delay },
  } as const
}

function fadeInAnimate(delay = 0) {
  return {
    initial: { opacity: 0, y: 28 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 1, ease, delay },
  } as const
}

const emotionColors = [
  { label: "Passion", sub: "Aggression", color: "#ff4500", glow: "rgba(255,69,0,0.75)" },
  { label: "Love", sub: "Romance", color: "#ff2d6e", glow: "rgba(255,45,110,0.75)" },
  { label: "Calm", sub: "Sadness", color: "#00aaff", glow: "rgba(0,170,255,0.75)" },
  { label: "Growth", sub: "Balance", color: "#00d97e", glow: "rgba(0,217,126,0.75)" },
  { label: "Joy", sub: "Energy", color: "#ffe033", glow: "rgba(255,224,51,0.75)" },
  { label: "Neutral", sub: "Reset", color: "#e8e8e8", glow: "rgba(232,232,232,0.5)" },
]

// ─── F1/MOTOGP ANNOTATION SYSTEM — imported from ./components/AnnotationPin ──

// ─── ABSTRACT EMOTI-CORE DEVICE ───────────────────────────────────────────────

function EmotiCoreDevice() {
  return (
    <div
      className="relative w-[360px] h-[230px] flex-shrink-0"
      style={{
        background:
          "linear-gradient(135deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.02) 100%)",
        backdropFilter: "blur(24px)",
        WebkitBackdropFilter: "blur(24px)",
        border: "1px solid rgba(255,255,255,0.1)",
        borderRadius: "10px",
        boxShadow:
          "0 0 80px rgba(255,69,0,0.06), inset 0 1px 0 rgba(255,255,255,0.08), inset 0 -1px 0 rgba(0,0,0,0.3)",
      }}
    >
      {/* Top bar */}
      <div
        className="absolute top-0 left-0 right-0 h-7 flex items-center justify-between px-4"
        style={{ borderBottom: "1px solid rgba(255,255,255,0.06)", borderRadius: "10px 10px 0 0" }}
      >
        <span className="font-mono text-[7px] tracking-[0.3em] text-white/30 uppercase">
          EMOTI-CORE  /  EC-01
        </span>
        <div className="flex items-center gap-1.5">
          <span
            className="h-[5px] w-[5px] rounded-full animate-pulse"
            style={{ background: "#ff4500", boxShadow: "0 0 5px rgba(255,69,0,0.9)" }}
          />
          <span className="font-mono text-[6px] tracking-[0.2em] text-white/22 uppercase">LIVE</span>
        </div>
      </div>

      {/* OLED screen */}
      <div
        className="absolute top-[36px] left-[20px] w-[220px] h-[140px] flex flex-col items-center justify-center gap-2"
        style={{
          background: "rgba(0,0,0,0.55)",
          border: "1px solid rgba(255,255,255,0.06)",
          borderRadius: "4px",
        }}
      >
        <span className="font-mono text-[8px] tracking-[0.35em] text-white/45 uppercase">
          MEASURING
        </span>
        {/* Waveform */}
        <div className="w-full px-3">
          <svg viewBox="0 0 100 18" className="w-full h-5">
            <polyline
              points="0,9 6,9 11,3 16,15 21,9 27,9 32,5 37,13 42,9 48,9 53,6 58,12 63,9 69,9 74,3 79,15 84,9 90,9 94,7 97,11 100,9"
              stroke="rgba(0,229,255,0.55)"
              strokeWidth="1"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <div className="flex gap-3">
          {["♥", "～", "◎"].map((s) => (
            <span key={s} className="text-[10px]" style={{ color: "rgba(0,229,255,0.3)" }}>{s}</span>
          ))}
        </div>
      </div>

      {/* Right controls */}
      <div className="absolute top-[36px] right-[20px] flex flex-col gap-2.5">
        {["MENU", "SUBMIT"].map((btn) => (
          <div
            key={btn}
            className="w-[56px] h-[13px] flex items-center justify-center"
            style={{
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: "3px",
            }}
          >
            <span className="font-mono text-[5.5px] tracking-[0.3em] text-white/25 uppercase">
              {btn}
            </span>
          </div>
        ))}
        {/* Joystick */}
        <div
          className="w-[56px] h-[56px] mt-1 rounded-full flex items-center justify-center"
          style={{
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          <div
            className="w-4 h-4 rounded-full"
            style={{ background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.12)" }}
          />
        </div>
      </div>

      {/* Sensor contact strip bottom */}
      <div className="absolute bottom-[20px] left-[20px] flex gap-[6px] items-center">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="w-[14px] h-[4px] rounded-full"
            style={{ background: "rgba(255,255,255,0.12)", border: "1px solid rgba(255,255,255,0.08)" }}
          />
        ))}
      </div>

      {/* USB-C port bottom-right */}
      <div
        className="absolute bottom-[20px] right-[20px] w-[18px] h-[6px] rounded-sm"
        style={{ background: "rgba(0,0,0,0.6)", border: "1px solid rgba(255,255,255,0.1)" }}
      />

      {/* Bottom label */}
      <div className="absolute bottom-[8px] left-[20px]">
        <span className="font-mono text-[6px] tracking-[0.25em] text-white/16 uppercase">
          68 × 45 × 11 mm  ·  32g
        </span>
      </div>
    </div>
  )
}

// ─── NAVBAR ──────────────────────────────────────────────────────────────────

function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40)
    window.addEventListener("scroll", handler, { passive: true })
    return () => window.removeEventListener("scroll", handler)
  }, [])

  return (
    <motion.nav
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-3 transition-all duration-500"
      style={{
        background: scrolled
          ? "rgba(3,3,10,0.94)"
          : "linear-gradient(to bottom, rgba(3,3,10,0.88) 0%, transparent 100%)",
        backdropFilter: "blur(14px)",
        WebkitBackdropFilter: "blur(14px)",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.05)" : "1px solid transparent",
      }}
    >
      {/* Logo + branding */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="flex items-center gap-3 cursor-pointer"
      >
        <img
          src="/logo.svg"
          alt="Eunoia"
          className="h-6 w-auto select-none"
          style={{ opacity: 0.68, filter: "brightness(1.1)" }}
          draggable={false}
        />
        <div className="flex flex-col leading-none">
          <span className="font-mono text-[10px] tracking-[0.35em] text-white/45 uppercase">
            EUNOIA
          </span>
          <span className="font-mono text-[7px] tracking-[0.15em] mt-0.5" style={{ color: "#ff2200", opacity: 0.45 }}>
            ユーノイア株式会社
          </span>
        </div>
      </button>

      {/* Nav links */}
      <div className="flex items-center gap-8">
        {(["PRODUCTS", "WORLD", "ARCHIVE"] as const).map((link) => (
          <button
            key={link}
            onClick={() => scrollTo(link.toLowerCase())}
            className="font-mono text-[10px] tracking-[0.3em] text-white/28 uppercase transition-colors duration-200 hover:text-white/65 cursor-pointer"
          >
            {link}
          </button>
        ))}
        <div className="flex items-center gap-2 ml-4">
          <span
            className="h-[5px] w-[5px] rounded-full bg-[#00e5ff] animate-pulse"
            style={{ boxShadow: "0 0 6px rgba(0,229,255,0.8)" }}
          />
          <span className="font-mono text-[9px] tracking-[0.2em] uppercase">
            <span className="text-[#00e5ff]/36">2069 · </span><span style={{ color: "#ff2200", opacity: 0.5 }}>東京</span>
          </span>
        </div>
      </div>
    </motion.nav>
  )
}

// ─── HERO ────────────────────────────────────────────────────────────────────

function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] })
  const videoY = useTransform(scrollYProgress, [0, 1], [0, 80])
  const copyY = useTransform(scrollYProgress, [0, 1], [0, -40])
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  return (
    <section ref={ref} className="relative min-h-screen flex items-center overflow-hidden pt-20">
      {/* Large faint 感情 watermark */}
      <div
        className="pointer-events-none absolute -left-10 top-1/2 -translate-y-1/2 select-none font-sans font-bold text-white"
        style={{
          fontSize: "clamp(200px, 28vw, 380px)",
          opacity: 0.018,
          lineHeight: 1,
          letterSpacing: "-0.05em",
        }}
      >
        感情
      </div>

      {/* Ambient glows */}
      <div
        className="pointer-events-none absolute -top-20 right-0 h-[750px] w-[700px] opacity-30"
        style={{ background: "radial-gradient(ellipse at top right, rgba(255,69,0,0.18) 0%, transparent 60%)" }}
      />
      <div
        className="pointer-events-none absolute bottom-0 left-0 h-[500px] w-[500px] opacity-20"
        style={{ background: "radial-gradient(ellipse at bottom left, rgba(0,170,255,0.14) 0%, transparent 65%)" }}
      />

      <div className="relative z-10 w-full px-8 lg:px-16 flex flex-col lg:flex-row items-center gap-12 lg:gap-0">
        {/* Left — copy */}
        <motion.div style={{ y: copyY }} className="flex-1 lg:w-[55%] flex flex-col gap-6">
          <motion.div {...fadeInAnimate(0.1)} className="flex items-center gap-3">
            <span className="h-px w-8 bg-white/18" />
            <div className="flex flex-col gap-0.5">
              <span className="font-mono text-[9px] tracking-[0.45em] text-white/28 uppercase">
                Emotion Economy — 2069
              </span>
              <span className="font-mono text-[8px] tracking-[0.2em]" style={{ color: "#ff2200", opacity: 0.5 }}>
                感情経済 · 東京
              </span>
            </div>
          </motion.div>

          <div className="flex flex-col gap-0 overflow-hidden">
            {(["FEEL.", "STORED.", "TRADED."] as const).map((word, i) => (
              <div key={word} className="overflow-hidden">
                <motion.h1
                  initial={{ y: "110%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 1, ease, delay: 0.15 + i * 0.13 }}
                  className="text-white font-sans font-semibold leading-none tracking-tight"
                  style={{ fontSize: "clamp(52px, 9vw, 118px)" }}
                >
                  {word}
                </motion.h1>
              </div>
            ))}
          </div>

          {/* Japanese echo of headline */}
          <motion.div {...fadeInAnimate(0.55)} className="flex flex-col gap-0.5 -mt-2">
            {["感じる。", "保存する。", "取引する。"].map((jp) => (
              <span key={jp} className="font-mono text-[11px] tracking-[0.12em]" style={{ color: "#ff2200", opacity: 0.45 }}>
                {jp}
              </span>
            ))}
          </motion.div>

          <motion.p {...fadeInAnimate(0.62)} className="max-w-[420px] text-white/35 text-sm leading-relaxed">
            In 2069, human emotion is the most valuable currency. Extract it.
            Refine it. Package it. The Eunoia system lets you own what you feel —
            and trade what you don't need.
          </motion.p>

          <motion.div {...fadeInAnimate(0.76)} className="flex items-center gap-5 mt-2">
            <button
              onClick={() => scrollTo("products")}
              className="font-mono text-[10px] tracking-[0.3em] uppercase text-white/62 border border-white/12 px-5 py-2.5 transition-all duration-300 hover:border-white/35 hover:text-white cursor-pointer"
            >
              EXPLORE PRODUCTS
            </button>
            <button
              onClick={() => scrollTo("world")}
              className="font-mono text-[10px] tracking-[0.3em] uppercase text-white/26 transition-colors duration-200 hover:text-white/52 cursor-pointer"
            >
              THE SYSTEM →
            </button>
          </motion.div>
        </motion.div>

        {/* Right — floating video */}
        <motion.div style={{ y: videoY, opacity }} className="flex-1 lg:w-[45%] flex items-center justify-center">
          <motion.video
            src="/hf_20260426_185537_8ec46821-b342-470b-8ee4-0e7be7e293db.mp4"
            autoPlay loop muted playsInline
            className="w-full max-w-[500px] select-none"
            style={{
              mixBlendMode: "screen",
              filter: "brightness(1.1) contrast(1.05) saturate(0.88)",
              borderRadius: "24px",
              WebkitMaskImage: "-webkit-radial-gradient(white, black)",
            }}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1, y: [0, -16, 0] }}
            transition={{
              opacity: { duration: 1.4, ease, delay: 0.35 },
              scale: { duration: 1.4, ease, delay: 0.35 },
              y: { duration: 6.5, repeat: Infinity, repeatType: "loop", ease: "easeInOut", delay: 2 },
            }}
            draggable={false}
          />
        </motion.div>
      </div>

      {/* Bottom coordinates */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
        className="absolute bottom-6 left-0 right-0 px-8 lg:px-16 flex items-center justify-between"
      >
        <span className="font-mono text-[8px] tracking-[0.22em] uppercase">
          <span className="text-white/14">35.6762° N · 139.6503° E — </span><span style={{ color: "#ff2200", opacity: 0.45 }}>東京</span>
        </span>
        <span className="font-mono text-[8px] tracking-[0.22em] uppercase">
          <span className="text-white/14">SECTOR 07 · NODE ACTIVE · </span><span style={{ color: "#ff2200", opacity: 0.45 }}>2069年</span>
        </span>
      </motion.div>
    </section>
  )
}

// ─── STATS STRIP ─────────────────────────────────────────────────────────────

const stats = [
  { value: "2.3B", label: "Emotional Assets Traded Daily", jp: "感情資産" },
  { value: "99.7%", label: "Extraction Accuracy", jp: "抽出精度" },
  { value: "1.5M", label: "Snapshots Per Unit", jp: "記憶容量" },
  { value: "∞", label: "Forms of Synthetic Feeling", jp: "合成感情" },
]

function StatsStrip() {
  return (
    <section
      className="relative py-16 px-8 lg:px-16"
      style={{ borderTop: "1px solid rgba(255,255,255,0.04)", borderBottom: "1px solid rgba(255,255,255,0.04)" }}
    >
      <div className="max-w-6xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8">
        {stats.map((s, i) => (
          <motion.div key={s.value} {...fadeIn(i * 0.08)} className="flex flex-col gap-1">
            <div
              className="font-sans font-semibold text-white leading-none"
              style={{ fontSize: "clamp(32px, 4vw, 52px)" }}
            >
              {s.value}
            </div>
            <div className="font-mono text-[9px] tracking-[0.22em] text-white/26 uppercase leading-relaxed">
              {s.label}
            </div>
            <div className="font-mono text-[8px] tracking-[0.15em] mt-0.5" style={{ color: "#ff2200", opacity: 0.5 }}>
              {s.jp}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

// ─── PRODUCTS ────────────────────────────────────────────────────────────────

const emotiCoreAnnotations: Pin[] = [
  { xPct: 22, yPct: 86, dir: "l", label: "PPG SENSOR", sub: "心拍変動" },
  { xPct: 38, yPct: 86, dir: "l", label: "EDA SENSOR", sub: "皮膚電気反応" },
  { xPct: 10, yPct: 55, dir: "l", label: "OLED DISPLAY", sub: "72 × 40 px" },
  { xPct: 55, yPct: 18, dir: "l", label: "MEMORY CORE", sub: "150万スナップショット" },
  { xPct: 85, yPct: 60, dir: "r", label: "JOYSTICK", sub: "感情選択" },
  { xPct: 88, yPct: 92, dir: "r", label: "USB-C  I/O", sub: "ハプティック" },
]

const emoPodAnnotations: Pin[] = [
  { xPct: 50, yPct: 22, dir: "r", label: "NEURAL INTERFACE", sub: "神経インターフェース" },
  { xPct: 72, yPct: 48, dir: "r", label: "BIOMETRIC CORE", sub: "感情センサー" },
  { xPct: 60, yPct: 72, dir: "r", label: "BIOLUM SHELL", sub: "生物発光体" },
  { xPct: 30, yPct: 55, dir: "l", label: "AFFECT MATRIX", sub: "感情マトリクス" },
]

function SpecPanel({
  emotion, name, code, desc, specs, accent,
}: {
  emotion: string
  name: string
  code: string
  desc: string
  specs: readonly (readonly [string, string])[]
  accent: string
}) {
  return (
    <div
      className="lg:w-[290px] p-6 flex-shrink-0"
      style={{
        background: "rgba(255,255,255,0.025)",
        backdropFilter: "blur(8px)",
        WebkitBackdropFilter: "blur(8px)",
        border: "1px solid rgba(255,255,255,0.07)",
        boxShadow: `0 0 60px ${accent}0d`,
      }}
    >
      <div className="flex items-center gap-2 mb-4">
        <span
          className="h-2 w-2 rounded-full flex-shrink-0"
          style={{ background: accent, boxShadow: `0 0 8px ${accent}` }}
        />
        <span className="font-mono text-[9px] tracking-[0.3em] text-white/36 uppercase">
          {emotion}
        </span>
      </div>
      <h2 className="text-white text-2xl font-semibold tracking-tight mb-1">{name}</h2>
      <p className="font-mono text-[10px] tracking-[0.16em] text-white/26 uppercase mb-4">{code}</p>
      <p className="text-white/38 text-xs leading-relaxed mb-6">{desc}</p>
      <div className="grid grid-cols-2 gap-3 mb-5">
        {specs.map(([k, v]) => (
          <div key={k}>
            <div className="font-mono text-[7px] tracking-[0.3em] text-white/16 uppercase mb-0.5">{k}</div>
            <div className="font-mono text-[10px] tracking-[0.1em] text-white/50">{v}</div>
          </div>
        ))}
      </div>
      <button className="w-full font-mono text-[9px] tracking-[0.25em] uppercase text-white/42 border border-white/08 py-2 transition-all duration-300 hover:border-white/25 hover:text-white/72 cursor-pointer">
        VIEW SPECS →
      </button>
    </div>
  )
}

function BrowseAllCTA() {
  const navigate = useNavigate()
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.9, ease }}
      className="flex flex-col lg:flex-row items-center justify-between gap-8 py-10 px-8"
      style={{
        background: "rgba(255,255,255,0.015)",
        border: "1px solid rgba(255,255,255,0.06)",
      }}
    >
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-3">
          <span className="h-px w-6 bg-white/15" />
          <span className="font-mono text-[8px] tracking-[0.4em] uppercase"><span className="text-white/22">Consumable Series · </span><span style={{ color: "#ff2200", opacity: 0.6 }}>感情カプセル</span></span>
        </div>
        <h3 className="text-white font-semibold" style={{ fontSize: "clamp(20px, 2.5vw, 30px)" }}>
          INTENSITY™ · STABILIS™ · REGENA™
        </h3>
        <p className="text-white/30 text-xs leading-relaxed max-w-[420px]">
          Three refined emotional compounds — Passion, Stability, Recovery.
          Plus the Neural Helm interface and unreleased series. View the full catalog with interactive anatomy overlays.
        </p>
        <div className="flex items-center gap-3 mt-1">
          {[["#ff4500","激情"],["#00aaff","安定"],["#00d97e","回復"],["#ffe033","未発表"]].map(([color, jp]) => (
            <div key={jp} className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full" style={{ background: color, boxShadow: `0 0 6px ${color}` }} />
              <span className="font-mono text-[7px] tracking-[0.15em]" style={{ color: "#ff2200", opacity: 0.6 }}>{jp}</span>
            </div>
          ))}
        </div>
      </div>
      <button
        onClick={() => navigate("/products")}
        className="flex-shrink-0 flex items-center gap-3 font-mono text-[11px] tracking-[0.35em] uppercase text-white/70 border border-white/15 px-8 py-3.5 transition-all duration-300 hover:border-white/40 hover:text-white hover:bg-white/5 cursor-pointer"
      >
        BROWSE ALL PRODUCTS
        <span className="text-[13px]">→</span>
      </button>
    </motion.div>
  )
}

function Products() {
  const [hovered1, setHovered1] = useState(false)
  const [hovered2, setHovered2] = useState(false)

  return (
    <section id="products" className="relative py-32 px-8 lg:px-16">
      {/* Vertical label */}
      <div
        className="absolute left-3 top-1/2 font-mono text-[8px] tracking-[0.4em] text-white/10 uppercase pointer-events-none hidden lg:block"
        style={{ writingMode: "vertical-rl", transform: "translateY(-50%) rotate(180deg)" }}
      >
        <span style={{ color: "#ff2200", opacity: 0.45 }}>製品</span> // EC SERIES
      </div>

      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div {...fadeIn()} className="mb-20 flex items-center gap-4">
          <span className="h-px w-12 bg-white/10" />
          <div className="flex flex-col gap-0.5">
            <span className="font-mono text-[9px] tracking-[0.4em] text-white/22 uppercase">
              Catalog · 2069
            </span>
            <span className="font-mono text-[8px] tracking-[0.15em]" style={{ color: "#ff2200", opacity: 0.5 }}>製品カタログ</span>
          </div>
        </motion.div>

        {/* ── Product 1 — EMOTI-CORE ── */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 1.1, ease }}
          className="flex flex-col lg:flex-row items-center gap-8 mb-24"
        >
          {/* Abstract device with annotations */}
          <div
            className="flex-1 flex items-center justify-center relative overflow-visible"
            onMouseEnter={() => setHovered1(true)}
            onMouseLeave={() => setHovered1(false)}
            style={{ minHeight: "260px" }}
          >
            {/* Ambient glow */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{ background: "radial-gradient(ellipse at center, rgba(255,69,0,0.06) 0%, transparent 70%)" }}
            />
            <div className="relative" style={{ overflow: "visible" }}>
              <EmotiCoreDevice />
              {/* Hover instruction */}
              <motion.div
                animate={{ opacity: hovered1 ? 0 : 0.45 }}
                transition={{ duration: 0.2 }}
                className="absolute -bottom-7 left-1/2 -translate-x-1/2 font-mono text-[7px] tracking-[0.3em] uppercase whitespace-nowrap"
              >
                <span style={{ color: "#ff2200", opacity: 0.65 }}>ホバー</span><span className="text-white/25"> — HOVER FOR DETAILS</span>
              </motion.div>
              {/* Annotation pins */}
              {emotiCoreAnnotations.map((pin, i) => (
                <AnnotationPin
                  key={i}
                  {...pin}
                  visible={hovered1}
                  delay={i * 0.06}
                />
              ))}
            </div>
          </div>

          <SpecPanel
            emotion="Passion / Aggression"
            name="EMOTI-CORE"
            code="EC-01 · Emotional Processor & Memory Unit"
            desc="Captures real-time emotional signals through PPG, EDA, and temperature sensors, processes them via an AI affective engine, and stores up to 1.5M encrypted snapshots in a solid-state core."
            specs={[
              ["MODEL", "EC-01"],
              ["WEIGHT", "32 g"],
              ["STORAGE", "1.5M"],
              ["BATTERY", "7 DAYS"],
              ["INTERFACE", "USB-C"],
              ["MATERIAL", "GLASS-P"],
            ] as const}
            accent="#ff4500"
          />
        </motion.div>

        {/* Divider */}
        <div
          className="mb-24 h-px max-w-6xl"
          style={{ background: "linear-gradient(to right, transparent, rgba(255,255,255,0.06), transparent)" }}
        />

        {/* ── Product 2 — EmoPod ── */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 1.1, ease }}
          className="flex flex-col lg:flex-row-reverse items-center gap-8 mb-24"
        >
          {/* EmoPod image with annotations */}
          <div
            className="flex-1 relative flex justify-center overflow-visible"
            onMouseEnter={() => setHovered2(true)}
            onMouseLeave={() => setHovered2(false)}
            style={{ minHeight: "300px" }}
          >
            <div
              className="absolute inset-0 pointer-events-none"
              style={{ background: "radial-gradient(ellipse at center, rgba(0,217,126,0.07) 0%, transparent 65%)" }}
            />
            <div className="relative" style={{ overflow: "visible" }}>
              <img
                src="/Group 19.png"
                alt="EmoPod"
                className="w-full max-w-[440px] object-contain select-none"
                style={{ mixBlendMode: "lighten", filter: "brightness(1.0) contrast(1.06) saturate(1.1)" }}
                draggable={false}
              />
              {/* Hover instruction */}
              <motion.div
                animate={{ opacity: hovered2 ? 0 : 0.45 }}
                transition={{ duration: 0.2 }}
                className="absolute -bottom-7 left-1/2 -translate-x-1/2 font-mono text-[7px] tracking-[0.3em] uppercase whitespace-nowrap"
              >
                <span style={{ color: "#ff2200", opacity: 0.65 }}>ホバー</span><span className="text-white/25"> — HOVER FOR DETAILS</span>
              </motion.div>
              {emoPodAnnotations.map((pin, i) => (
                <AnnotationPin
                  key={i}
                  {...pin}
                  visible={hovered2}
                  delay={i * 0.06}
                />
              ))}
            </div>
          </div>

          <SpecPanel
            emotion="Calm / Growth"
            name="EmoPod"
            code="EP-01 · Biometric Emotion Sensor"
            desc="A precision biometric sensor that reads galvanic skin response, micro-expression patterns, and neural oscillations. Pairs wirelessly with EMOTI-CORE to deliver full-spectrum emotional data capture."
            specs={[
              ["MODEL", "EP-01"],
              ["TYPE", "SENSOR"],
              ["PAIRING", "BT 5.4"],
              ["BATTERY", "14 DAYS"],
              ["GLOW", "BIO-LUM"],
              ["MATERIAL", "GLASS-P"],
            ] as const}
            accent="#00d97e"
          />
        </motion.div>

        {/* Divider */}
        <div
          className="mb-24 h-px max-w-6xl"
          style={{ background: "linear-gradient(to right, transparent, rgba(255,255,255,0.06), transparent)" }}
        />

        {/* ── Browse All CTA ── */}
        <BrowseAllCTA />
      </div>
    </section>
  )
}

// ─── MARQUEE STRIP ────────────────────────────────────────────────────────────

const marqueeSegments: { text: string; jp: boolean }[] = [
  { text: "感情は通貨だ", jp: true },
  { text: " · EMOTION IS CURRENCY · ", jp: false },
  { text: "感じる。所有する。取引する。", jp: true },
  { text: "· FEEL MORE. OWN MORE. TRADE MORE. · ", jp: false },
  { text: "ユーノイア", jp: true },
  { text: " · EUNOIA SYSTEMS · ", jp: false },
  { text: "東京 2069年", jp: true },
  { text: " · SECTOR 07 · ", jp: false },
]

function MarqueeStrip() {
  return (
    <div
      className="relative py-4 overflow-hidden"
      style={{ borderTop: "1px solid rgba(255,255,255,0.04)", borderBottom: "1px solid rgba(255,255,255,0.04)" }}
    >
      <motion.div
        animate={{ x: [0, -2400] }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        className="flex whitespace-nowrap items-center"
        style={{ width: "max-content" }}
      >
        {[...Array(4)].map((_, i) => (
          <span key={i} className="font-mono text-[9px] tracking-[0.3em] uppercase">
            {marqueeSegments.map((seg, si) => (
              <span
                key={si}
                style={seg.jp ? { color: "#ff2200", opacity: 0.55 } : { color: "rgba(255,255,255,0.16)" }}
              >
                {seg.text}
              </span>
            ))}
          </span>
        ))}
      </motion.div>
    </div>
  )
}

// ─── VENDING MACHINE ─────────────────────────────────────────────────────────

function VendingMachine() {
  const capsuleRows = [
    [emotionColors[0], emotionColors[1], emotionColors[2]],
    [emotionColors[3], emotionColors[4], emotionColors[5]],
    [emotionColors[0], emotionColors[3], emotionColors[1]],
  ]

  return (
    <section className="relative py-20 px-8 lg:px-16 flex items-center justify-center overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(ellipse at center, rgba(0,170,255,0.04) 0%, transparent 65%)" }}
      />

      <div className="relative z-10 flex flex-col lg:flex-row items-center gap-16 max-w-5xl w-full">
        {/* Copy */}
        <motion.div {...fadeIn()} className="lg:w-[45%]">
          <div className="flex items-center gap-3 mb-6">
            <span className="h-px w-8 bg-white/12" />
            <div className="flex flex-col gap-0.5">
              <span className="font-mono text-[9px] tracking-[0.4em] text-white/20 uppercase">
                Distribution Network
              </span>
              <span className="font-mono text-[8px] tracking-[0.15em]" style={{ color: "#ff2200", opacity: 0.45 }}>
                感情配送ネットワーク
              </span>
            </div>
          </div>
          <h3
            className="text-white font-semibold leading-tight mb-5"
            style={{ fontSize: "clamp(24px, 3.5vw, 40px)" }}
          >
            Emotions. On demand.
          </h3>
          <p className="text-white/32 text-sm leading-relaxed mb-3">
            The EC-Vend network spans 4,200 nodes across Tokyo's emotional grid.
            Insert your neural card. Select your state. Dispense.
          </p>
          <p className="font-mono text-[9px] tracking-[0.2em] text-white/18 uppercase">
            <span className="text-white/18">RAW · SYNTHESIZED · HYBRID · </span><span style={{ color: "#ff2200", opacity: 0.55 }}>闇市場</span>
          </p>
        </motion.div>

        {/* Machine */}
        <motion.div
          {...fadeIn(0.1)}
          animate={{ y: [0, -12, 0] }}
          transition={{
            ...fadeIn(0.1).transition,
            y: { duration: 7, repeat: Infinity, repeatType: "loop", ease: "easeInOut", delay: 1 },
          }}
          className="lg:w-[55%] flex justify-center"
        >
          <div
            className="relative w-[210px] select-none"
            style={{
              background: "rgba(255,255,255,0.025)",
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
              border: "1px solid rgba(255,255,255,0.08)",
              boxShadow: "0 0 80px rgba(0,170,255,0.07), inset 0 1px 0 rgba(255,255,255,0.06)",
            }}
          >
            {/* Header */}
            <div
              className="px-4 py-2.5 flex items-center justify-between"
              style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}
            >
              <div className="flex flex-col gap-0.5">
                <span className="font-mono text-[7px] tracking-[0.3em] text-white/30 uppercase">
                  EC-VEND
                </span>
                <span className="font-mono text-[6px] tracking-[0.1em]" style={{ color: "#ff2200", opacity: 0.5 }}>
                  感情自動販売機
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <span
                  className="h-1.5 w-1.5 rounded-full animate-pulse"
                  style={{ background: "#00e5ff", boxShadow: "0 0 4px rgba(0,229,255,0.8)" }}
                />
                <span className="font-mono text-[7px] tracking-[0.2em]" style={{ color: "#ff2200", opacity: 0.5 }}>稼働中</span>
              </div>
            </div>

            {/* Display */}
            <div
              className="mx-3 mt-3 mb-3 p-3 flex flex-col items-center"
              style={{ background: "rgba(0,0,0,0.4)", border: "1px solid rgba(255,255,255,0.04)" }}
            >
              <span className="font-mono text-[7px] tracking-[0.3em] uppercase mb-1" style={{ color: "#ff2200", opacity: 0.5 }}>
                感情を選択
              </span>
              <div className="font-mono text-[16px] text-white/65 tracking-[0.15em]">_ _ _</div>
              <div
                className="mt-1 h-px w-full"
                style={{ background: "linear-gradient(to right, transparent, rgba(0,229,255,0.35), transparent)" }}
              />
            </div>

            {/* Capsule grid */}
            <div className="px-3 pb-3 flex flex-col gap-2">
              {capsuleRows.map((row, ri) => (
                <div key={ri} className="grid grid-cols-3 gap-2">
                  {row.map((e, ci) => (
                    <div
                      key={`${ri}-${ci}`}
                      className="flex flex-col items-center gap-1 py-2 cursor-pointer transition-all duration-200 hover:scale-105"
                      style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)" }}
                    >
                      <div
                        className="w-5 h-8 rounded-full relative overflow-hidden"
                        style={{
                          background: "linear-gradient(to bottom, rgba(255,255,255,0.12), rgba(255,255,255,0.03))",
                          border: `1px solid ${e.color}44`,
                          boxShadow: `0 0 10px ${e.glow.replace("0.75","0.3")}, inset 0 0 6px ${e.color}1a`,
                        }}
                      >
                        <div
                          className="absolute inset-x-0 bottom-0 h-1/2 rounded-b-full"
                          style={{ background: e.color, opacity: 0.4, filter: "blur(2px)" }}
                        />
                      </div>
                      <span
                        className="font-mono text-[6px] tracking-[0.1em] uppercase"
                        style={{ color: e.color, opacity: 0.5 }}
                      >
                        {e.label.slice(0, 4)}
                      </span>
                    </div>
                  ))}
                </div>
              ))}
            </div>

            {/* Dispense slot */}
            <div
              className="mx-3 mb-3 h-5 flex items-center justify-center"
              style={{ background: "rgba(0,0,0,0.5)", border: "1px solid rgba(255,255,255,0.04)" }}
            >
              <span className="font-mono text-[6px] tracking-[0.3em] uppercase" style={{ color: "#ff2200", opacity: 0.4 }}>
                — 取り出し口 —
              </span>
            </div>

            {/* Footer */}
            <div
              className="px-4 py-2 flex items-center justify-between"
              style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}
            >
              <span className="font-mono text-[6px] tracking-[0.15em]" style={{ color: "#ff2200", opacity: 0.4 }}>ユーノイア</span>
              <span className="font-mono text-[6px] tracking-[0.15em]" style={{ color: "#ff2200", opacity: 0.4 }}>東京 · 2069年</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

// ─── WORLD SECTION ────────────────────────────────────────────────────────────

function WorldSection() {
  return (
    <section
      id="world"
      className="relative py-28 px-8 lg:px-16"
      style={{
        borderTop: "1px solid rgba(255,255,255,0.05)",
        background: "linear-gradient(to bottom, rgba(255,255,255,0.01) 0%, transparent 100%)",
      }}
    >
      {/* Large faint 感情経済 */}
      <div
        className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 select-none font-sans font-bold text-white text-right leading-none"
        style={{ fontSize: "clamp(80px, 12vw, 160px)", opacity: 0.015, letterSpacing: "-0.04em" }}
      >
        感情<br />経済
      </div>

      <div className="max-w-6xl mx-auto">
        {/* Header row */}
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-start mb-20">
          <motion.div {...fadeIn()} className="lg:w-[45%]">
            <div className="flex items-center gap-3 mb-7">
              <span className="h-px w-8 bg-white/12" />
              <div className="flex flex-col gap-0.5">
                <span className="font-mono text-[9px] tracking-[0.4em] text-white/20 uppercase">
                  The System
                </span>
                <span className="font-mono text-[8px] tracking-[0.15em]" style={{ color: "#ff2200", opacity: 0.45 }}>システム</span>
              </div>
            </div>
            <h3
              className="text-white font-semibold leading-tight mb-6"
              style={{ fontSize: "clamp(26px, 4vw, 42px)" }}
            >
              Emotion is the new economy.
            </h3>
            <p className="text-white/35 text-sm leading-relaxed mb-4">
              In 2069, raw human emotion is extracted, refined, and packaged into
              consumable assets. The Eunoia system operates across Tokyo's dense
              emotional grid — where feelings are bought, sold, and traded like
              commodities on an open market.
            </p>
            <p className="text-white/19 text-xs leading-relaxed">
              The system has a dark side. Addiction to synthetic happiness.
              Emotional inequality. Black markets for rare states. What begins as
              healing becomes dependency — and authentic feeling becomes the
              scarcest luxury of all.
            </p>
          </motion.div>

          {/* Emotion color system */}
          <motion.div {...fadeIn(0.12)} className="lg:w-[55%]">
            <div className="flex items-center gap-3 mb-7">
              <span className="h-px w-8 bg-white/12" />
              <div className="flex flex-col gap-0.5">
                <span className="font-mono text-[9px] tracking-[0.4em] text-white/20 uppercase">
                  Emotion Color System
                </span>
                <span className="font-mono text-[8px] tracking-[0.15em]" style={{ color: "#ff2200", opacity: 0.45 }}>感情カラーシステム</span>
              </div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {emotionColors.map((e) => (
                <div
                  key={e.label}
                  className="flex items-start gap-3 p-3"
                  style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.045)" }}
                >
                  <span
                    className="mt-0.5 h-3 w-3 rounded-full flex-shrink-0"
                    style={{ background: e.color, boxShadow: `0 0 10px ${e.glow}` }}
                  />
                  <div>
                    <div className="font-mono text-[9px] tracking-[0.2em] text-white/52 uppercase">{e.label}</div>
                    <div className="font-mono text-[8px] tracking-[0.12em] text-white/20 uppercase mt-0.5">{e.sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Process flow */}
        <motion.div {...fadeIn(0.05)}>
          <div className="flex items-center gap-3 mb-10">
            <span className="h-px w-8 bg-white/12" />
            <div className="flex flex-col gap-0.5">
              <span className="font-mono text-[9px] tracking-[0.4em] text-white/20 uppercase">The Process</span>
              <span className="font-mono text-[8px] tracking-[0.15em]" style={{ color: "#ff2200", opacity: 0.45 }}>プロセス</span>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 relative">
            {[
              { step: "01", title: "EXTRACT", jp: "抽出", desc: "Neural sensors capture raw emotional data — PPG, galvanic skin response, micro-expression, skin temperature — in real time." },
              { step: "02", title: "REFINE", jp: "精製", desc: "AI affective engines classify, filter, and compress emotional signals into pure data parcels: raw, synthesized, or hybrid blends." },
              { step: "03", title: "TRADE", jp: "取引", desc: "Parcels enter the open emotional market. Buy calm. Sell aggression. Gift joy. The exchange is live, 24/7, across all nodes." },
            ].map((p, i) => (
              <motion.div
                key={p.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewportOnce}
                transition={{ duration: 0.9, ease, delay: i * 0.12 }}
                className="p-5 relative"
                style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)" }}
              >
                <div className="font-mono text-[9px] tracking-[0.4em] text-white/14 uppercase mb-1">{p.step}</div>
                <div className="flex items-baseline gap-2 mb-3">
                  <h4 className="text-white text-sm font-semibold tracking-widest">{p.title}</h4>
                  <span className="font-mono text-[9px]" style={{ color: "#ff2200", opacity: 0.6 }}>{p.jp}</span>
                </div>
                <p className="text-white/30 text-xs leading-relaxed">{p.desc}</p>
                {i < 2 && (
                  <div className="hidden sm:block absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 z-10">
                    <span className="font-mono text-[10px] text-white/14">→</span>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

// ─── FOOTER ───────────────────────────────────────────────────────────────────

function Footer() {
  return (
    <motion.footer
      {...fadeIn()}
      className="px-8 lg:px-16 py-7 flex flex-col sm:flex-row items-center justify-between gap-3"
      style={{ borderTop: "1px solid rgba(255,255,255,0.04)" }}
    >
      <div className="flex items-center gap-3">
        <img src="/logo.svg" alt="Eunoia" className="h-4 w-auto opacity-22" draggable={false} />
        <div className="flex flex-col">
          <span className="font-mono text-[8px] tracking-[0.3em] text-white/14 uppercase">Eunoia Systems</span>
          <span className="font-mono text-[7px] tracking-[0.1em]" style={{ color: "#ff2200", opacity: 0.38 }}>ユーノイア株式会社</span>
        </div>
      </div>
      <span className="font-mono text-[8px] tracking-[0.22em] uppercase">
        <span className="text-white/12">35.6762° N · 139.6503° E · </span><span style={{ color: "#ff2200", opacity: 0.38 }}>東京</span><span className="text-white/12"> · SECTOR 07</span>
      </span>
      <span className="font-mono text-[8px] tracking-[0.22em] uppercase">
        <span className="text-white/12">© </span><span style={{ color: "#ff2200", opacity: 0.38 }}>2069年</span><span className="text-white/12"> — V 0.1.0 // BUILD 2069</span>
      </span>
    </motion.footer>
  )
}

// ─── BACKGROUND ───────────────────────────────────────────────────────────────

function GridBackground() {
  return (
    <div
      className="pointer-events-none fixed inset-0"
      style={{
        zIndex: 3,
        backgroundImage: `
          linear-gradient(rgba(255,255,255,0.014) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255,255,255,0.014) 1px, transparent 1px)
        `,
        backgroundSize: "80px 80px",
      }}
    />
  )
}

function ScanLines() {
  return (
    <div
      className="pointer-events-none fixed inset-0"
      style={{
        zIndex: 4,
        backgroundImage:
          "repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(0,0,0,0.02) 3px, rgba(0,0,0,0.02) 4px)",
      }}
    />
  )
}

// ─── BACKGROUND VIDEO ────────────────────────────────────────────────────────

function BackgroundVideo() {
  return (
    <>
      {/* Video layer */}
      <video
        src="/bg-video.mp4"
        autoPlay
        loop
        muted
        playsInline
        className="pointer-events-none fixed inset-0 w-full h-full object-cover"
        style={{ zIndex: 1, opacity: 0.35 }}
      />
      {/* Dark overlay — keeps content readable over bright video frames */}
      <div
        className="pointer-events-none fixed inset-0"
        style={{
          zIndex: 2,
          background: "rgba(3,3,10,0.62)",
        }}
      />
    </>
  )
}

// ─── APP ──────────────────────────────────────────────────────────────────────

function App() {
  return (
    <div className="relative min-h-screen bg-[#03030a] text-white overflow-x-hidden">
      <BackgroundVideo />
      <GridBackground />
      <ScanLines />
      <div className="relative" style={{ zIndex: 10 }}>
        <Navbar />
        <Hero />
        <StatsStrip />
        <Products />
        <MarqueeStrip />
        <VendingMachine />
        <WorldSection />
        <Footer />
      </div>
    </div>
  )
}

export default App
