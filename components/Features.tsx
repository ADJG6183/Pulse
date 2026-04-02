"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const features = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-7 w-7">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    label: "Twin",
    title: "Match your health cohort",
    description:
      "Pulse compares you against 1,000 of your closest health twins — people with the same age, body composition, and biometrics — to give you a risk profile grounded in real population data.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-7 w-7">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    ),
    label: "Trajectory",
    title: "Predict silent diseases",
    description:
      "Using your BRI score, HRV, SpO₂, resting heart rate, and lifestyle data, Pulse calculates your probability of Diabetes, Hypertension, CVD, Sleep Apnea, Kidney Disease, and Depression — before symptoms appear.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-7 w-7">
        <line x1="4" y1="21" x2="4" y2="14" /><line x1="4" y1="10" x2="4" y2="3" />
        <line x1="12" y1="21" x2="12" y2="12" /><line x1="12" y1="8" x2="12" y2="3" />
        <line x1="20" y1="21" x2="20" y2="16" /><line x1="20" y1="12" x2="20" y2="3" />
        <line x1="1" y1="14" x2="7" y2="14" />
        <line x1="9" y1="8" x2="15" y2="8" />
        <line x1="17" y1="16" x2="23" y2="16" />
      </svg>
    ),
    label: "Simulator",
    title: "Simulate lifestyle changes",
    description:
      "Adjust sliders for daily exercise, sleep duration, diet quality, stress, and alcohol. Watch your disease risk percentages update in real time — see exactly what 30 minutes of daily exercise does to your Hypertension risk.",
  },
];

export default function Features() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: false, amount: 0.2 });

  return (
    <section id="features" ref={ref} className="px-6 py-32">
      <div className="mx-auto max-w-6xl">

        {/* Header */}
        <motion.div
          className="mb-20 text-center"
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 0.6 }}
        >
          <p className="mb-3 text-sm font-semibold tracking-[0.3em] text-[#e53e3e] uppercase">
            How it works
          </p>
          <h2 className="text-4xl font-bold text-white sm:text-5xl">
            Your health, fully understood
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-[#888888]">
            Three powerful views. One unified picture of your health.
          </p>
        </motion.div>

        {/* Cards — stagger in one by one */}
        <div className="grid gap-6 md:grid-cols-3">
          {features.map((feature, i) => (
            <motion.div
              key={feature.label}
              initial={{ opacity: 0, y: 32 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 32 }}
              transition={{ duration: 0.5, delay: 0.15 + i * 0.12 }}
              className="group rounded-2xl border border-[#2a2a2a] bg-[#141414] p-8 transition-all hover:border-[#e53e3e]/30 hover:bg-[#1a1111]"
            >
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-[#e53e3e]/10 text-[#e53e3e] transition-colors group-hover:bg-[#e53e3e]/20">
                {feature.icon}
              </div>
              <span className="mb-3 inline-block rounded-full border border-[#2a2a2a] px-3 py-1 text-xs font-semibold tracking-wider text-[#888888] uppercase">
                {feature.label}
              </span>
              <h3 className="mb-3 text-xl font-bold text-white">{feature.title}</h3>
              <p className="text-sm leading-relaxed text-[#888888]">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
