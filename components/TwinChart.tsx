"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";
import { useCountUp } from "@/hooks/useCountUp";
import { currentRisk } from "@/constants/diseaseData";
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  ResponsiveContainer,
} from "recharts";

const data = currentRisk;

const stats = [
  { label: "BRI Score", value: "3.1", colorClass: "text-[#22c55e]", note: "Body Roundness Index" },
  { label: "Highest Risk", value: "11%", colorClass: "text-[#e53e3e]", note: "Hypertension" },
  { label: "Health Twins", value: "1,000", colorClass: "text-[#888888]", note: "Matched cohort" },
];

// Risk card — reacts to the section-level inView, not its own
function RiskCard({ condition, risk, delay, inView }: {
  condition: string;
  risk: number;
  delay: number;
  inView: boolean;
}) {
  const count = useCountUp(risk, 800, inView);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.5, delay }}
      className="rounded-2xl border border-[#2a2a2a] bg-[#141414] px-5 py-4"
    >
      <div className="mb-2 flex items-center justify-between">
        <p className="text-xs font-semibold text-white">{condition}</p>
        <span className="rounded-full bg-[#14532d] px-2 py-0.5 text-xs font-bold text-[#22c55e]">
          LOW
        </span>
      </div>
      <p className="text-2xl font-black text-white">{count}%</p>
      <div className="mt-2 h-1 w-full rounded-full bg-[#2a2a2a]">
        <motion.div
          className="h-1 rounded-full bg-[#22c55e]"
          initial={{ width: "0%" }}
          animate={inView ? { width: `${Math.max(risk, 2)}%` } : { width: "0%" }}
          transition={{ duration: 1, delay: delay + 0.2, ease: "easeOut" }}
        />
      </div>
    </motion.div>
  );
}

export default function TwinChart() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: false, amount: 0.2 });
  const [radarKey, setRadarKey] = useState(0);

  // Remount radar chart on each scroll-in to replay its draw animation
  useEffect(() => {
    if (inView) setRadarKey((k) => k + 1);
  }, [inView]);

  return (
    <section id="twin" ref={sectionRef} className="px-6 py-32">
      <div className="mx-auto max-w-6xl">

        {/* Header */}
        <motion.div
          className="mb-20 text-center"
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 0.6 }}
        >
          <p className="mb-3 text-sm font-semibold tracking-[0.3em] text-[#e53e3e] uppercase">
            Your Twin
          </p>
          <h2 className="text-4xl font-bold text-white sm:text-5xl">
            Your health, mapped completely
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-[#888888]">
            Pulse compares you against 1,000 of your closest health twins and
            builds a full risk profile across 6 silent conditions.
          </p>
        </motion.div>

        <div className="grid items-center gap-12 lg:grid-cols-2">

          {/* Left — radar chart slides in from left */}
          <motion.div
            className="flex flex-col items-center rounded-2xl border border-[#2a2a2a] bg-[#141414] p-8"
            initial={{ opacity: 0, x: -32 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -32 }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <p className="mb-1 text-sm font-semibold tracking-[0.2em] text-[#888888] uppercase">
              Your Twin
            </p>
            <p className="mb-6 text-xs text-[#e53e3e]">
              Compared against your 1,000 closest health twins
            </p>
            <ResponsiveContainer width="100%" height={320}>
              <RadarChart key={radarKey} data={data} margin={{ top: 10, right: 30, bottom: 10, left: 30 }}>
                <PolarGrid gridType="polygon" stroke="#2a2a2a" radialLines={true} />
                <PolarAngleAxis
                  dataKey="condition"
                  tick={{ fill: "#888888", fontSize: 12, fontWeight: 500 }}
                />
                <Radar
                  name="Risk"
                  dataKey="risk"
                  stroke="#e53e3e"
                  fill="#e53e3e"
                  fillOpacity={0.15}
                  strokeWidth={2}
                  dot={{ fill: "#e53e3e", r: 3 }}
                  animationDuration={1000}
                />
              </RadarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Right — stats slide in from right */}
          <motion.div
            className="flex flex-col gap-6"
            initial={{ opacity: 0, x: 32 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 32 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="flex items-center justify-between rounded-2xl border border-[#2a2a2a] bg-[#141414] px-6 py-5"
              >
                <div>
                  <p className="text-xs font-semibold tracking-widest text-[#888888] uppercase">
                    {stat.label}
                  </p>
                  <p className="mt-1 text-xs text-[#888888]">{stat.note}</p>
                </div>
                <p className={`text-3xl font-black ${stat.colorClass}`}>
                  {stat.value}
                </p>
              </div>
            ))}
            <p className="text-sm leading-relaxed text-[#888888]">
              The <span className="font-medium text-white">Body Roundness Index (BRI)</span> is
              a more accurate measure of body composition than BMI — factoring in waist
              circumference and height to assess visceral fat and cardiovascular risk. Pulse
              uses BRI alongside your live Apple Health data to power every prediction.
            </p>
          </motion.div>
        </div>

        {/* Risk cards — stagger up, count up, bars fill */}
        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3">
          {data.map((item, i) => (
            <RiskCard
              key={item.condition}
              condition={item.condition}
              risk={item.risk}
              delay={i * 0.08}
              inView={inView}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
