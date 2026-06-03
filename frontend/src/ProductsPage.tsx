import { useState } from "react"
import { motion } from "framer-motion"
import { useNavigate } from "react-router-dom"
import { AnnotationPin, type Pin } from "./components/AnnotationPin"

const ease = [0.16, 1, 0.3, 1] as const
const viewportOnce = { once: true, margin: "-80px" } as const

function fadeIn(delay = 0) {
  return {
    initial: { opacity: 0, y: 28 },
    whileInView: { opacity: 1, y: 0 },
    viewport: viewportOnce,
    transition: { duration: 1, ease, delay },
  } as const
}

// ─── ANNOTATION DATA ──────────────────────────────────────────────────────────

const emotiCoreAnnotations: Pin[] = [
  { xPct: 22, yPct: 86, dir: "l", label: "PPG SENSOR", sub: "心拍変動" },
  { xPct: 38, yPct: 86, dir: "l", label: "EDA SENSOR", sub: "皮膚電気反応" },
  { xPct: 10, yPct: 55, dir: "l", label: "OLED DISPLAY", sub: "72×40 px" },
  { xPct: 55, yPct: 18, dir: "r", label: "MEMORY CORE", sub: "1.5M スナップショット" },
  { xPct: 88, yPct: 55, dir: "r", label: "JOYSTICK", sub: "感情選択" },
  { xPct: 88, yPct: 88, dir: "r", label: "USB-C I/O", sub: "ハプティック" },
]

const emoPodAnnotations: Pin[] = [
  { xPct: 50, yPct: 18, dir: "r", label: "NEURAL INTERFACE", sub: "神経インターフェース" },
  { xPct: 72, yPct: 45, dir: "r", label: "BIOMETRIC CORE", sub: "感情センサー" },
  { xPct: 62, yPct: 72, dir: "r", label: "BIOLUM SHELL", sub: "生物発光体" },
  { xPct: 28, yPct: 52, dir: "l", label: "AFFECT MATRIX", sub: "感情マトリクス" },
]

const helmAnnotations: Pin[] = [
  { xPct: 52, yPct: 22, dir: "r", label: "NEURAL INTERFACE", sub: "神経接続ポート" },
  { xPct: 68, yPct: 48, dir: "r", label: "SENSOR ARRAY", sub: "感情検知網" },
  { xPct: 55, yPct: 72, dir: "r", label: "MEMORY CORE", sub: "記憶コア" },
  { xPct: 28, yPct: 38, dir: "l", label: "BIOMETRIC I/O", sub: "生体認証" },
  { xPct: 20, yPct: 62, dir: "l", label: "HAPTIC RING", sub: "触覚フィードバック" },
]

const intensityAnnotations: Pin[] = [
  { xPct: 60, yPct: 10, dir: "r", label: "BATCH", sub: "EU-IRX-2069" },
  { xPct: 70, yPct: 34, dir: "r", label: "COMPOUND", sub: "情動合成物" },
  { xPct: 64, yPct: 60, dir: "r", label: "VOLUME", sub: "50 mL" },
  { xPct: 28, yPct: 45, dir: "l", label: "PURITY", sub: "92%" },
  { xPct: 34, yPct: 78, dir: "l", label: "CLASS", sub: "激情型" },
]

const stabilisAnnotations: Pin[] = [
  { xPct: 60, yPct: 10, dir: "r", label: "BATCH", sub: "EU-SBX-2069" },
  { xPct: 68, yPct: 34, dir: "r", label: "COMPOUND", sub: "安定化合物" },
  { xPct: 62, yPct: 60, dir: "r", label: "VOLUME", sub: "50 mL" },
  { xPct: 28, yPct: 45, dir: "l", label: "PURITY", sub: "99.4%" },
  { xPct: 34, yPct: 78, dir: "l", label: "CLASS", sub: "安定型" },
]

const regenaAnnotations: Pin[] = [
  { xPct: 60, yPct: 12, dir: "r", label: "BATCH", sub: "EU-RGX-2069" },
  { xPct: 68, yPct: 38, dir: "r", label: "COMPOUND", sub: "回復ブレンド" },
  { xPct: 62, yPct: 62, dir: "r", label: "VOLUME", sub: "50 mL" },
  { xPct: 28, yPct: 45, dir: "l", label: "PURITY", sub: "96.2%" },
  { xPct: 34, yPct: 78, dir: "l", label: "CLASS", sub: "回復型" },
]

// ─── ABSTRACT EMOTI-CORE DEVICE ───────────────────────────────────────────────

function EmotiCoreDevice() {
  return (
    <div
      className="relative w-[340px] h-[210px]"
      style={{
        background: "linear-gradient(135deg, rgba(255,255,255,0.055) 0%, rgba(255,255,255,0.02) 100%)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        border: "1px solid rgba(255,255,255,0.1)",
        borderRadius: "8px",
        boxShadow: "0 0 80px rgba(255,69,0,0.06), inset 0 1px 0 rgba(255,255,255,0.08)",
      }}
    >
      <div className="absolute top-0 left-0 right-0 h-6 flex items-center justify-between px-3" style={{ borderBottom: "1px solid rgba(255,255,255,0.06)", borderRadius: "8px 8px 0 0" }}>
        <span className="font-mono text-[6.5px] tracking-[0.3em] text-white/25 uppercase">EMOTI-CORE / EC-01</span>
        <span className="h-[4px] w-[4px] rounded-full animate-pulse" style={{ background: "#ff4500", boxShadow: "0 0 4px rgba(255,69,0,0.9)" }} />
      </div>
      <div className="absolute top-[30px] left-[16px] w-[208px] h-[130px] flex flex-col items-center justify-center gap-2" style={{ background: "rgba(0,0,0,0.55)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "3px" }}>
        <span className="font-mono text-[7px] tracking-[0.3em] text-white/40 uppercase">MEASURING</span>
        <svg viewBox="0 0 100 16" className="w-full h-4 px-2">
          <polyline points="0,8 8,8 14,3 20,13 26,8 32,8 38,5 44,11 50,8 56,8 62,5 68,11 74,8 80,8 86,4 92,12 98,8 100,8" stroke="rgba(0,229,255,0.5)" strokeWidth="1" fill="none" strokeLinecap="round" />
        </svg>
        <div className="flex gap-3">
          {["♥","～","◎"].map(s => <span key={s} className="text-[9px]" style={{ color: "rgba(0,229,255,0.28)" }}>{s}</span>)}
        </div>
      </div>
      <div className="absolute top-[30px] right-[14px] flex flex-col gap-2">
        {["MENU","OK"].map(btn => (
          <div key={btn} className="w-[50px] h-[12px] flex items-center justify-center" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: "2px" }}>
            <span className="font-mono text-[5px] tracking-widest text-white/20 uppercase">{btn}</span>
          </div>
        ))}
        <div className="w-[50px] h-[50px] mt-1 rounded-full flex items-center justify-center" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }}>
          <div className="w-3 h-3 rounded-full" style={{ background: "rgba(255,255,255,0.08)" }} />
        </div>
      </div>
      <div className="absolute bottom-[14px] left-[16px] flex gap-1.5">
        {[...Array(5)].map((_,i) => <div key={i} className="w-[10px] h-[3px] rounded-full" style={{ background: "rgba(255,255,255,0.1)" }} />)}
      </div>
      <div className="absolute bottom-[6px] left-[16px]">
        <span className="font-mono text-[5.5px] tracking-[0.2em] text-white/15 uppercase">68 × 45 × 11 mm · 32g</span>
      </div>
    </div>
  )
}

// ─── SECTION MARKER ───────────────────────────────────────────────────────────

function SectionMarker({ num, en, jp }: { num: string; en: string; jp: string }) {
  return (
    <motion.div {...fadeIn()} className="flex items-center gap-5 mb-20">
      <span className="font-mono text-[11px] tracking-[0.5em] text-white/10">{num}</span>
      <div className="flex-1 h-px bg-white/6" />
      <div className="flex flex-col items-end gap-0.5">
        <span className="font-mono text-[9px] tracking-[0.4em] text-white/22 uppercase">{en}</span>
        <span className="font-mono text-[8px] tracking-[0.15em]" style={{ color: "#ff2200", opacity: 0.55 }}>{jp}</span>
      </div>
    </motion.div>
  )
}

// ─── HOVER HINT ───────────────────────────────────────────────────────────────

function HoverHint({ visible }: { visible: boolean }) {
  return (
    <motion.div
      animate={{ opacity: visible ? 0 : 0.7 }}
      transition={{ duration: 0.2 }}
      className="absolute bottom-0 left-0 font-mono text-[6.5px] tracking-[0.3em] uppercase pointer-events-none whitespace-nowrap"
    >
      <span style={{ color: "#ff2200", opacity: 0.75 }}>ホバー</span>
      <span className="text-white/22"> — HOVER FOR ANATOMY</span>
    </motion.div>
  )
}

// ─── PRODUCT META ─────────────────────────────────────────────────────────────

function ProductMeta({ name, nameJp, sub, accent, tag, specs }: {
  name: string; nameJp: string; sub: string; accent: string; tag: string;
  specs: [string, string][]
}) {
  return (
    <div className="mt-5 flex flex-col gap-3">
          <div className="flex items-baseline gap-3">
            <h3 className="text-white font-semibold text-lg tracking-wide">{name}</h3>
            <span className="font-mono text-[9px] tracking-[0.15em]" style={{ color: "#ff2200", opacity: 0.65 }}>{nameJp}</span>
          </div>
      <div className="h-px w-full bg-white/6" />
      <div className="flex items-center justify-between">
        <span className="font-mono text-[8px] tracking-[0.18em] text-white/25 uppercase">{sub}</span>
        <div className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full" style={{ background: accent, boxShadow: `0 0 6px ${accent}` }} />
          <span className="font-mono text-[7.5px] tracking-[0.2em] text-white/30 uppercase">{tag}</span>
        </div>
      </div>
      <div className="flex gap-6 mt-1">
        {specs.map(([k,v]) => (
          <div key={k}>
            <div className="font-mono text-[6px] tracking-[0.25em] text-white/15 uppercase mb-0.5">{k}</div>
            <div className="font-mono text-[9px] tracking-[0.1em] text-white/45">{v}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

// ─── 01 HARDWARE SPREAD ───────────────────────────────────────────────────────

function HardwareSpread() {
  const [hov1, setHov1] = useState(false)
  const [hov2, setHov2] = useState(false)

  return (
    <section className="mb-36">
      <SectionMarker num="01" en="Hardware" jp="ハードウェア" />
      <div className="flex flex-col lg:flex-row gap-16 lg:gap-12 items-start">

        {/* EMOTI-CORE — left, larger */}
        <motion.div
          {...fadeIn()}
          className="lg:w-[55%]"
          onMouseEnter={() => setHov1(true)}
          onMouseLeave={() => setHov1(false)}
        >
          <div className="relative" style={{ overflow: "visible", paddingBottom: "32px" }}>
            {/* Accent glow */}
            <motion.div animate={{ opacity: hov1 ? 1 : 0 }} transition={{ duration: 0.4 }}
              className="absolute inset-0 pointer-events-none"
              style={{ background: "radial-gradient(ellipse at center, rgba(255,69,0,0.06) 0%, transparent 70%)" }}
            />
            <EmotiCoreDevice />
            {emotiCoreAnnotations.map((p, i) => (
              <AnnotationPin key={i} {...p} visible={hov1} delay={i * 0.06} />
            ))}
            <HoverHint visible={hov1} />
          </div>
          <ProductMeta
            name="EMOTI-CORE" nameJp="感情処理装置"
            sub="EC-01 · Emotional Processor & Memory Unit"
            accent="#ff4500" tag="Passion / Aggression"
            specs={[["MODEL","EC-01"],["WEIGHT","32 g"],["STORAGE","1.5M"],["BATTERY","7 DAYS"],["I/O","USB-C"]]}
          />
        </motion.div>

        {/* EmoPod — right, offset down */}
        <motion.div
          {...fadeIn(0.12)}
          className="lg:w-[45%] lg:mt-20"
          onMouseEnter={() => setHov2(true)}
          onMouseLeave={() => setHov2(false)}
        >
          <div className="relative" style={{ overflow: "visible", paddingBottom: "32px" }}>
            <motion.div animate={{ opacity: hov2 ? 1 : 0 }} transition={{ duration: 0.4 }}
              className="absolute inset-0 pointer-events-none"
              style={{ background: "radial-gradient(ellipse at center, rgba(0,217,126,0.06) 0%, transparent 70%)" }}
            />
            <img
              src="/Group 19.png"
              alt="EmoPod"
              className="w-full max-w-[380px] select-none"
              style={{ mixBlendMode: "lighten", filter: "brightness(1.0) contrast(1.06) saturate(1.1)" }}
              draggable={false}
            />
            {emoPodAnnotations.map((p, i) => (
              <AnnotationPin key={i} {...p} visible={hov2} delay={i * 0.06} />
            ))}
            <HoverHint visible={hov2} />
          </div>
          <ProductMeta
            name="EmoPod" nameJp="感情センサー"
            sub="EP-01 · Biometric Emotion Sensor"
            accent="#00d97e" tag="Calm / Growth"
            specs={[["MODEL","EP-01"],["PAIRING","BT 5.4"],["BATTERY","14 DAYS"],["GLOW","BIO-LUM"]]}
          />
        </motion.div>

      </div>
    </section>
  )
}

// ─── 02 NEURAL HELM (full-bleed feature) ─────────────────────────────────────

function NeuralHelmFeature() {
  const [hov, setHov] = useState(false)

  return (
    <section className="mb-36">
      <SectionMarker num="02" en="Neural Interface" jp="神経インターフェース" />

      <motion.div
        {...fadeIn()}
        className="relative"
        onMouseEnter={() => setHov(true)}
        onMouseLeave={() => setHov(false)}
        style={{ overflow: "visible" }}
      >
        {/* Ambient glow */}
        <motion.div
          animate={{ opacity: hov ? 1 : 0.3 }}
          transition={{ duration: 0.5 }}
          className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse at center, rgba(0,170,255,0.07) 0%, transparent 65%)" }}
        />

        {/* Video — full width, natural aspect */}
        <video
          src="/hf_20260426_185537_8ec46821-b342-470b-8ee4-0e7be7e293db.mp4"
          autoPlay loop muted playsInline
          className="w-full select-none block"
          style={{
            aspectRatio: "16 / 8",
            objectFit: "contain",
            mixBlendMode: "screen",
            filter: "brightness(1.08) contrast(1.04) saturate(0.92)",
          }}
          draggable={false}
        />

        {/* Annotation pins */}
        {helmAnnotations.map((p, i) => (
          <AnnotationPin key={i} {...p} visible={hov} delay={i * 0.06} />
        ))}

        <HoverHint visible={hov} />
      </motion.div>

      {/* Product info bar */}
      <div
        className="flex items-start justify-between mt-5 pt-4"
        style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
      >
        <div className="flex flex-col gap-1">
          <div className="flex items-baseline gap-3">
            <h3 className="text-white font-semibold text-lg tracking-wide">NEURAL HELM</h3>
            <span className="font-mono text-[9px] tracking-[0.15em]" style={{ color: "#ff2200", opacity: 0.65 }}>神経ヘルメット</span>
          </div>
          <span className="font-mono text-[8px] tracking-[0.18em] text-white/22 uppercase">
            NH-01 · Full-Spectrum Neural Interface Unit
          </span>
        </div>
        <div className="flex gap-8 flex-shrink-0">
          {[["MODEL","NH-01"],["RANGE","FULL"],["SYNC","EC-01"],["CLASS","INTERFACE"]].map(([k,v]) => (
            <div key={k}>
              <div className="font-mono text-[6px] tracking-[0.25em] text-white/15 uppercase mb-0.5">{k}</div>
              <div className="font-mono text-[9px] tracking-[0.1em] text-white/45">{v}</div>
            </div>
          ))}
          <div className="flex items-center gap-1.5 ml-4">
            <span className="h-1.5 w-1.5 rounded-full" style={{ background: "#00aaff", boxShadow: "0 0 6px #00aaff" }} />
            <span className="font-mono text-[7.5px] tracking-[0.2em] text-white/30 uppercase">All Spectrums</span>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── 03 CONSUMABLE LINEUP (editorial shelf) ───────────────────────────────────

interface ConsumableItem {
  name: string; nameJp: string; sub: string; accent: string; tag: string
  src: string; annotations: Pin[]
  specs: [string, string][]
  scale?: number  // visual weight multiplier
}

const consumables: ConsumableItem[] = [
  {
    name: "INTENSITY™", nameJp: "激情", sub: "(PASSION) · Emotional Unit 50 mL",
    accent: "#ff4500", tag: "Passion / Aggression",
    src: "/Prods/hf_20260427_112956_365847d2-ef73-4a8f-a739-d648bc6d3071.png",
    annotations: intensityAnnotations,
    specs: [["BATCH","EU-IRX-2069"],["PURITY","92%"],["VOLUME","50 mL"],["CLASS","激情型"]],
    scale: 1,
  },
  {
    name: "STABILIS™", nameJp: "安定", sub: "(STABILITY) · Emotional Unit 50 mL",
    accent: "#00aaff", tag: "Calm / Stability",
    src: "/Prods/hf_20260427_113531_12c39e86-7c7a-4efb-baa7-028ffb5195ce.png",
    annotations: stabilisAnnotations,
    specs: [["BATCH","EU-SBX-2069"],["PURITY","99.4%"],["VOLUME","50 mL"],["CLASS","安定型"]],
    scale: 0.88,
  },
  {
    name: "REGENA™", nameJp: "回復", sub: "(RECOVERY) · Emotional Unit 50 mL",
    accent: "#00d97e", tag: "Growth / Recovery",
    src: "/Prods/hf_20260427_114245_797b1f3b-ad46-4634-9052-87527e9ee39d.png",
    annotations: regenaAnnotations,
    specs: [["BATCH","EU-RGX-2069"],["PURITY","96.2%"],["VOLUME","50 mL"],["CLASS","回復型"]],
    scale: 0.88,
  },
]

function ConsumableCard({
  c, isHero, hov, setHov,
}: { c: ConsumableItem; isHero: boolean; hov: string | null; setHov: (v: string | null) => void }) {
  const active = hov === c.name
  return (
    <motion.div
      {...fadeIn(isHero ? 0 : 0.12)}
      className="flex flex-col"
      onMouseEnter={() => setHov(c.name)}
      onMouseLeave={() => setHov(null)}
    >
      {/* Image area */}
      <div
        className="relative flex items-end justify-center"
        style={{
          overflow: "visible",
          height: isHero ? "420px" : "210px",
          paddingBottom: "24px",
        }}
      >
        <motion.div
          animate={{ opacity: active ? 1 : 0.25 }}
          transition={{ duration: 0.5 }}
          className="absolute inset-0 pointer-events-none"
          style={{ background: `radial-gradient(ellipse at 50% 85%, ${c.accent}22 0%, transparent 65%)` }}
        />
        <img
          src={c.src}
          alt={c.name}
          className="select-none block"
          style={{
            objectFit: "contain",
            height: isHero ? "380px" : "190px",
            width: "100%",
            filter: "brightness(1.0) contrast(1.06)",
          }}
          draggable={false}
        />
        {c.annotations.map((p, i) => (
          <AnnotationPin key={i} {...p} visible={active} delay={i * 0.06} />
        ))}
        <HoverHint visible={active} />
      </div>

      {/* Info */}
      <div className="h-px w-full" style={{ background: `linear-gradient(to right, ${c.accent}40, transparent)` }} />
      <div className="pt-3 flex flex-col gap-1.5">
        <div className="flex items-baseline gap-2">
          <span className="text-white font-semibold tracking-wide" style={{ fontSize: isHero ? "1.1rem" : "0.85rem" }}>{c.name}</span>
          <span className="font-mono text-[8px] tracking-[0.12em]" style={{ color: "#ff2200", opacity: 0.65 }}>{c.nameJp}</span>
        </div>
        <span className="font-mono text-[7px] tracking-[0.18em] text-white/20 uppercase">{c.sub}</span>
        <div className="flex gap-4 mt-1 flex-wrap">
          {c.specs.map(([k, v]) => (
            <div key={k}>
              <div className="font-mono text-[5px] tracking-[0.25em] text-white/14 uppercase mb-0.5">{k}</div>
              <div className="font-mono text-[8px] tracking-[0.1em] text-white/40">{v}</div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

function ConsumableLineup() {
  const [hov, setHov] = useState<string | null>(null)
  const [hero, ...supporting] = consumables

  return (
    <section className="mb-36">
      <SectionMarker num="03" en="Consumable Series" jp="感情カプセルシリーズ" />

      {/* Editorial 2-col: hero dominates left, supporting stack right */}
      <div className="grid grid-cols-1 lg:grid-cols-[1.55fr_1fr] gap-8 lg:gap-10">

        {/* INTENSITY — hero, full height */}
        <ConsumableCard c={hero} isHero hov={hov} setHov={setHov} />

        {/* STABILIS + REGENA stacked vertically */}
        <div className="flex flex-col gap-6">
          {supporting.map(c => (
            <ConsumableCard key={c.name} c={c} isHero={false} hov={hov} setHov={setHov} />
          ))}
        </div>
      </div>

      <div className="mt-10 h-px w-full" style={{ background: "linear-gradient(to right, transparent, rgba(255,255,255,0.06) 20%, rgba(255,255,255,0.06) 80%, transparent)" }} />
    </section>
  )
}

// ─── BRAND EDITORIAL ──────────────────────────────────────────────────────────

const brandPhotos = [
  {
    src: "/Prods/hf_20260427_104906_8d4b2f55-7880-48f2-a871-98345b4036e1.png",
    caption: "CAMPAIGN 01",
    sub: "感情の時代",
  },
  {
    src: "/Prods/Group 20.png",
    caption: "CAMPAIGN 02",
    sub: "東京 2069年",
  },
]

function BrandEditorial() {
  return (
    <section>
      <SectionMarker num="04" en="Editorial" jp="ブランドビジュアル" />

      <div className="grid grid-cols-1 lg:grid-cols-2">
        {brandPhotos.map((photo, i) => (
          <motion.div
            key={photo.src}
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={viewportOnce}
            transition={{ duration: 1.3, ease, delay: i * 0.15 }}
            className="relative overflow-hidden group cursor-default"
            style={{ aspectRatio: "16/10" }}
          >
            <img
              src={photo.src}
              alt={photo.caption}
              className="w-full h-full object-cover select-none transition-transform duration-700 ease-out group-hover:scale-105"
              draggable={false}
            />
            <div
              className="absolute inset-0"
              style={{ background: "linear-gradient(to top, rgba(3,3,10,0.8) 0%, rgba(3,3,10,0.12) 45%, transparent 100%)" }}
            />
            <div className="absolute bottom-0 left-0 right-0 p-7 flex items-end justify-between">
              <div>
                <div className="font-mono text-[8px] tracking-[0.4em] text-white/40 uppercase mb-1">{photo.caption}</div>
                <div className="font-mono text-[11px] tracking-[0.15em]" style={{ color: "#ff2200", opacity: 0.7 }}>{photo.sub}</div>
              </div>
              <span className="font-mono text-[7px] tracking-[0.25em] uppercase" style={{ color: "#ff2200", opacity: 0.5 }}>ユーノイア · 2069年</span>
            </div>
            {/* Thin border that draws in on hover */}
            <motion.div
              className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-400"
              style={{ border: "1px solid rgba(255,255,255,0.1)", inset: "8px" }}
            />
          </motion.div>
        ))}
      </div>
    </section>
  )
}

// ─── PAGE NAV ─────────────────────────────────────────────────────────────────

function PageNav() {
  const navigate = useNavigate()
  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-4"
      style={{
        background: "rgba(3,3,10,0.92)",
        backdropFilter: "blur(14px)",
        WebkitBackdropFilter: "blur(14px)",
        borderBottom: "1px solid rgba(255,255,255,0.05)",
      }}
    >
      <button
        onClick={() => navigate("/")}
        className="flex items-center gap-2 font-mono text-[10px] tracking-[0.3em] text-white/30 uppercase cursor-pointer transition-colors hover:text-white/62"
      >
        <span>←</span>
        <span>BACK</span>
      </button>
      <div className="flex items-center gap-2">
        <img src="/logo.svg" alt="Eunoia" className="h-5 w-auto opacity-50" draggable={false} />
        <span className="font-mono text-[10px] tracking-[0.3em] text-white/35 uppercase">EUNOIA</span>
      </div>
      <div className="flex items-center gap-2">
        <span className="h-[5px] w-[5px] rounded-full bg-[#00e5ff] animate-pulse" style={{ boxShadow: "0 0 5px rgba(0,229,255,0.8)" }} />
        <span className="font-mono text-[9px] tracking-[0.2em] uppercase" style={{ color: "#ff2200", opacity: 0.4 }}>製品カタログ · 2069年</span>
      </div>
    </nav>
  )
}

// ─── PRODUCTS PAGE ────────────────────────────────────────────────────────────

export default function ProductsPage() {
  return (
    <div className="relative min-h-screen bg-[#03030a] text-white overflow-x-hidden">
      {/* Background layers */}
      <video src="/bg-video.mp4" autoPlay loop muted playsInline
        className="pointer-events-none fixed inset-0 w-full h-full object-cover"
        style={{ zIndex: 1, opacity: 0.2 }}
      />
      <div className="pointer-events-none fixed inset-0" style={{ zIndex: 2, background: "rgba(3,3,10,0.72)" }} />
      <div className="pointer-events-none fixed inset-0" style={{
        zIndex: 3,
        backgroundImage: "linear-gradient(rgba(255,255,255,0.012) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.012) 1px, transparent 1px)",
        backgroundSize: "80px 80px",
      }} />

      <div className="relative" style={{ zIndex: 10 }}>
        <PageNav />

        <main className="pt-24 pb-0 px-8 lg:px-16 max-w-7xl mx-auto">
          {/* Page title */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease }}
            className="pt-12 pb-24"
          >
            <div className="flex items-center gap-4 mb-6">
              <span className="h-px w-10 bg-white/12" />
              <span className="font-mono text-[9px] tracking-[0.45em] uppercase">
                <span className="text-white/20">Eunoia Systems · </span>
                <span style={{ color: "#ff2200", opacity: 0.6 }}>製品一覧</span>
              </span>
            </div>
            <h1
              className="text-white font-semibold leading-none tracking-tight mb-4"
              style={{ fontSize: "clamp(44px, 8vw, 110px)" }}
            >
              PRODUCT<br />
              <span className="text-white/25">CATALOG</span>
            </h1>
            <p className="text-sm max-w-[400px] leading-relaxed font-mono tracking-wide">
              <span style={{ color: "#ff2200", opacity: 0.6 }}>ホバーで解剖図を表示</span><br />
              <span className="text-white/25">Hover any product to reveal its anatomy.</span>
            </p>
          </motion.div>

          <HardwareSpread />
          <NeuralHelmFeature />
          <ConsumableLineup />
        </main>

        {/* Editorial — full bleed, no padding */}
        <div className="px-0">
          <div className="px-8 lg:px-16 max-w-7xl mx-auto">
            <BrandEditorial />
          </div>
        </div>

        <footer
          className="px-8 lg:px-16 py-7 mt-16 flex items-center justify-between"
          style={{ borderTop: "1px solid rgba(255,255,255,0.04)" }}
        >
          <span className="font-mono text-[8px] tracking-[0.22em] uppercase">
            <span className="text-white/12">35.6762° N · 139.6503° E · </span>
            <span style={{ color: "#ff2200", opacity: 0.35 }}>東京</span>
            <span className="text-white/12"> · SECTOR 07</span>
          </span>
          <span className="font-mono text-[8px] tracking-[0.22em] uppercase">
            <span className="text-white/12">© </span>
            <span style={{ color: "#ff2200", opacity: 0.35 }}>2069年</span>
            <span className="text-white/12"> — EUNOIA SYSTEMS</span>
          </span>
        </footer>
      </div>
    </div>
  )
}
