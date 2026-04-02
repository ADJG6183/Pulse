"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay },
});

// Simulated app UI rendered inside the phone — mirrors the Twin screen
function AppScreen() {
  return (
    <div className="flex h-full flex-col bg-[#0a0a0a] px-4 pt-3 pb-4 text-white">

      {/* Status bar */}
      <div className="mb-3 flex items-center justify-between text-[10px] text-[#888888]">
        <span className="font-semibold">9:41</span>
        <div className="flex items-center gap-1">
          <svg viewBox="0 0 24 24" fill="currentColor" className="h-3 w-3"><path d="M1 1l22 22M16.72 11.06A10.94 10.94 0 0 1 19 12.55M5 12.55a10.94 10.94 0 0 1 5.17-2.39M10.71 5.05A16 16 0 0 1 22.56 9M1.42 9a15.91 15.91 0 0 1 4.7-2.88M8.53 16.11a6 6 0 0 1 6.95 0M12 20h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none"/></svg>
          <svg viewBox="0 0 24 24" fill="currentColor" className="h-3 w-3"><rect x="2" y="7" width="20" height="11" rx="2"/><path d="M22 11V13" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
        </div>
      </div>

      {/* Screen title */}
      <p className="mb-3 text-center text-xs font-semibold tracking-widest text-[#888888] uppercase">Your Twin</p>

      {/* Red info banner */}
      <div className="mb-3 flex items-center gap-2 rounded-xl bg-[#1e0909] px-3 py-2">
        <svg viewBox="0 0 24 24" fill="none" stroke="#e53e3e" strokeWidth="1.8" strokeLinecap="round" className="h-4 w-4 shrink-0">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
        </svg>
        <p className="text-[10px] text-[#888888]">Compared against your 1,000 closest health twins</p>
      </div>

      {/* Live vitals row */}
      <div className="mb-3 grid grid-cols-4 gap-1.5">
        {[
          { label: "bpm", icon: "❤️" },
          { label: "ms HRV", icon: "📈" },
          { label: "SpO₂", icon: "🫁" },
          { label: "steps", icon: "🚶" },
        ].map((v) => (
          <div key={v.label} className="flex flex-col items-center rounded-xl bg-[#141414] py-2">
            <span className="text-sm">{v.icon}</span>
            <span className="mt-0.5 text-[9px] font-bold text-white">--</span>
            <span className="text-[8px] text-[#888888]">{v.label}</span>
          </div>
        ))}
      </div>

      {/* BRI Score */}
      <div className="mb-3 flex items-center justify-between rounded-xl bg-[#141414] px-3 py-2.5">
        <div>
          <p className="text-[9px] font-semibold tracking-widest text-[#888888] uppercase">BRI Score</p>
          <p className="text-2xl font-black text-white">3.1</p>
          <p className="text-[9px] text-[#888888]">Body Roundness Index</p>
        </div>
        <svg viewBox="0 0 24 24" fill="none" className="h-10 w-10">
          <ellipse cx="12" cy="12" rx="4" ry="8" stroke="#22c55e" strokeWidth="1.5"/>
          <ellipse cx="12" cy="12" rx="8" ry="3" stroke="#22c55e" strokeWidth="1" strokeDasharray="2 2"/>
        </svg>
      </div>

      {/* Highest risk card */}
      <div className="mb-3 rounded-xl bg-[#1e0909] border border-[#e53e3e]/20 px-3 py-2.5">
        <p className="text-[9px] font-semibold tracking-widest text-[#888888] uppercase">Highest Risk</p>
        <p className="text-base font-black text-white">Hypertension</p>
        <p className="text-[10px] font-semibold text-[#e53e3e]">11% probability</p>
      </div>

      {/* Risk grid */}
      <div className="grid grid-cols-2 gap-1.5">
        {[
          { label: "Diabetes", val: "5%", barClass: "w-[5%]" },
          { label: "Hypertension", val: "11%", barClass: "w-[11%]" },
          { label: "CVD", val: "0%", barClass: "w-0" },
          { label: "Sleep Apnea", val: "0%", barClass: "w-0" },
        ].map((r) => (
          <div key={r.label} className="rounded-xl bg-[#141414] px-2.5 py-2">
            <div className="mb-1 flex items-center justify-between">
              <p className="text-[9px] font-semibold text-white">{r.label}</p>
              <span className="rounded-full bg-[#14532d] px-1.5 py-0.5 text-[7px] font-bold text-[#22c55e]">LOW</span>
            </div>
            <p className="text-sm font-black text-white">{r.val}</p>
            <div className="mt-1 h-0.5 w-full rounded-full bg-[#2a2a2a]">
              <div className={`h-0.5 rounded-full bg-[#22c55e] ${r.barClass}`} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// CSS iPhone frame wrapping the app screen
function PhoneMockup() {
  return (
    <div className="relative mx-auto w-[260px] sm:w-[300px]">
      {/* Glow under the phone */}
      <div className="absolute -bottom-8 left-1/2 h-24 w-48 -translate-x-1/2 rounded-full bg-[#e53e3e] opacity-20 blur-3xl" />

      {/* Phone shell */}
      <div className="relative h-[580px] overflow-hidden rounded-[44px] border-[6px] border-[#2a2a2a] bg-[#0a0a0a] shadow-2xl shadow-black/60">
        {/* Notch */}
        <div className="absolute left-1/2 top-0 z-10 h-5 w-24 -translate-x-1/2 rounded-b-2xl bg-[#0a0a0a]" />

        {/* App screen content */}
        <div className="h-full overflow-hidden pt-5">
          <AppScreen />
        </div>
      </div>

      {/* Side buttons (decorative) */}
      <div className="absolute -right-[9px] top-24 h-12 w-1.5 rounded-r-full bg-[#2a2a2a]" />
      <div className="absolute -left-[9px] top-20 h-8 w-1.5 rounded-l-full bg-[#2a2a2a]" />
      <div className="absolute -left-[9px] top-32 h-8 w-1.5 rounded-l-full bg-[#2a2a2a]" />
    </div>
  );
}

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden px-6 pt-28 pb-16 sm:px-10 lg:pt-32">

      {/* Atmospheric glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute right-0 top-0 h-[600px] w-[600px] translate-x-1/3 -translate-y-1/4 rounded-full bg-[#e53e3e] opacity-[0.07] blur-[120px]" />
        <div className="absolute left-0 bottom-0 h-[400px] w-[400px] -translate-x-1/3 translate-y-1/4 rounded-full bg-[#e53e3e] opacity-[0.04] blur-[100px]" />
      </div>

      <div className="relative mx-auto flex max-w-6xl flex-col items-center gap-12 lg:flex-row lg:items-center lg:gap-16">

        {/* ── Left column: text ── */}
        <div className="flex flex-1 flex-col items-start text-left">

          {/* Eyebrow */}
          <motion.div
            className="mb-5 flex items-center gap-2 rounded-full border border-[#2a2a2a] bg-[#141414] px-4 py-2"
            {...fadeUp(0.1)}
          >
            <div className="h-1.5 w-1.5 rounded-full bg-[#e53e3e]" />
            <span className="text-xs font-semibold tracking-wider text-[#888888] uppercase">
              Health Digital Twin
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            className="mb-6 text-5xl font-black leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl"
            {...fadeUp(0.2)}
          >
            Predict your health.{" "}
            <span className="text-[#e53e3e]">Before it&nbsp;tells you.</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            className="mb-10 max-w-lg text-lg leading-relaxed text-[#888888]"
            {...fadeUp(0.3)}
          >
            Pulse ingests your Apple Health data to map your disease risk,
            match you against 1,000 health twins, and simulate how lifestyle
            changes reshape your future.
          </motion.p>

          {/* CTAs */}
          <motion.div className="flex flex-col gap-3 sm:flex-row" {...fadeUp(0.4)}>
            <Link
              href="/signup"
              className="flex h-14 items-center gap-3 rounded-full bg-[#e53e3e] px-8 text-base font-semibold text-white transition-all hover:bg-[#c53030] active:scale-95"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
              </svg>
              Get Started Free
            </Link>
            <a
              href="#features"
              className="flex h-14 items-center rounded-full border border-[#2a2a2a] px-8 text-base font-semibold text-white transition-all hover:border-[#e53e3e]/40 hover:bg-[#e53e3e]/5"
            >
              See how it works
            </a>
          </motion.div>

          {/* Trust line */}
          <motion.p className="mt-8 text-sm text-[#888888]" {...fadeUp(0.5)}>
            Connects with{" "}
            <span className="font-semibold text-white">Apple Health</span> &{" "}
            <span className="font-semibold text-white">Apple Watch</span> — no manual input.
          </motion.p>
        </div>

        {/* ── Right column: phone mockup ── */}
        <motion.div
          className="flex-shrink-0"
          initial={{ opacity: 0, x: 40, rotate: 2 }}
          animate={{ opacity: 1, x: 0, rotate: 2 }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
        >
          <PhoneMockup />
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-[#888888]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.9 }}
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <div className="h-8 w-px bg-gradient-to-b from-[#888888] to-transparent" />
      </motion.div>
    </section>
  );
}
