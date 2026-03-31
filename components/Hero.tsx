export default function Hero() {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 text-center">

      {/* Radial glow behind the icon */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="h-[500px] w-[500px] rounded-full bg-[#e53e3e] opacity-[0.07] blur-[120px]" />
      </div>

      {/* Pulse icon with animated rings */}
      <div className="relative mb-8 flex items-center justify-center">
        {/* Outer ring */}
        <div className="absolute h-36 w-36 rounded-full border border-[#e53e3e] opacity-20 animate-ping" />
        {/* Middle ring */}
        <div className="absolute h-24 w-24 rounded-full border border-[#e53e3e] opacity-30" />
        {/* Icon circle */}
        <div className="relative flex h-20 w-20 items-center justify-center rounded-full bg-[#e53e3e]/20 border border-[#e53e3e]/40">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="#e53e3e"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-9 w-9"
          >
            <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
          </svg>
        </div>
      </div>

      {/* Wordmark */}
      <p className="mb-3 text-sm font-semibold tracking-[0.3em] text-[#e53e3e] uppercase">
        Pulse
      </p>

      {/* Headline */}
      <h1 className="mb-6 max-w-3xl text-5xl font-bold leading-tight tracking-tight text-white sm:text-6xl lg:text-7xl">
        Know your body.{" "}
        <span className="text-[#e53e3e]">Before it tells you.</span>
      </h1>

      {/* Subheadline */}
      <p className="mb-10 max-w-xl text-lg leading-relaxed text-[#888888]">
        Pulse is your Health Digital Twin — ingesting real-time data from Apple
        Health to predict silent diseases and simulate how lifestyle changes
        transform your future.
      </p>

      {/* CTA Buttons */}
      <div className="flex flex-col items-center gap-4 sm:flex-row">
        <a
          href="#"
          className="flex h-14 items-center gap-3 rounded-full bg-[#e53e3e] px-8 text-base font-semibold text-white transition-all hover:bg-[#c53030] active:scale-95"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
            <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
          </svg>
          Download on App Store
        </a>
        <a
          href="#features"
          className="flex h-14 items-center rounded-full border border-[#2a2a2a] px-8 text-base font-semibold text-white transition-all hover:border-[#e53e3e]/40 hover:bg-[#e53e3e]/5"
        >
          See how it works
        </a>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 flex flex-col items-center gap-2 text-[#888888]">
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <div className="h-8 w-px bg-gradient-to-b from-[#888888] to-transparent" />
      </div>
    </section>
  );
}
