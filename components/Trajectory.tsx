"use client";

import { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { trajectoryData, DISEASES, type Disease } from "@/constants/diseaseData";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";

const conditions = [...DISEASES];

const events = [
  {
    year: "2022",
    label: "Weight increase +8kg",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#e53e3e" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 shrink-0">
        <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="16" /><line x1="8" y1="12" x2="16" y2="12" />
      </svg>
    ),
  },
  {
    year: "2023",
    label: "Sleep quality decline",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#e53e3e" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 shrink-0">
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
      </svg>
    ),
  },
  {
    year: "2024",
    label: "Started daily exercise",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#e53e3e" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 shrink-0">
        <circle cx="13" cy="4" r="1" /><path d="m7 21 3-6 2 2 3-6" /><path d="m14 9-2 1-1 3" />
      </svg>
    ),
  },
];

function CustomTooltip({ active, payload, label }: {
  active?: boolean;
  payload?: { name: string; value: number; color: string }[];
  label?: string;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-xl border border-[#2a2a2a] bg-[#141414] px-4 py-3 text-xs shadow-xl">
      <p className="mb-2 font-semibold text-[#888888]">{label}</p>
      {payload.map((entry) => (
        <p key={entry.name} className="font-bold" style={{ color: entry.color }}>
          {entry.name}: {entry.value.toFixed(1)}%
        </p>
      ))}
    </div>
  );
}

export default function Trajectory() {
  const [active, setActive] = useState<Disease>("Hypertension");
  // animKey forces the chart to remount and replay its draw animation
  const [animKey, setAnimKey] = useState(0);

  const sectionRef = useRef(null);
  // once: false means this fires EVERY time the section enters the viewport
  const inView = useInView(sectionRef, { once: false, amount: 0.3 });

  // Each time the section scrolls into view, increment the key → chart redraws
  useEffect(() => {
    if (inView) setAnimKey((k) => k + 1);
  }, [inView]);

  const data = trajectoryData[active];

  return (
    <section id="trajectory" ref={sectionRef} className="px-6 py-32">
      <div className="mx-auto max-w-6xl">

        {/* Section header — fades in on scroll */}
        <motion.div
          className="mb-16 text-center"
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 0.6 }}
        >
          <p className="mb-3 text-sm font-semibold tracking-[0.3em] text-[#e53e3e] uppercase">
            Trajectory
          </p>
          <h2 className="text-4xl font-bold text-white sm:text-5xl">
            See where you&apos;re headed
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-[#888888]">
            Pulse projects your disease risk forward in time — and shows how you
            compare against people just like you.
          </p>
        </motion.div>

        {/* Condition tabs — stagger in */}
        <motion.div
          className="mb-8 flex flex-wrap justify-center gap-2"
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.5, delay: 0.15 }}
        >
          {conditions.map((condition) => (
            <button
              key={condition}
              onClick={() => setActive(condition)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition-all ${
                active === condition
                  ? "bg-[#e53e3e] text-white"
                  : "border border-[#2a2a2a] bg-[#141414] text-[#888888] hover:border-[#e53e3e]/40 hover:text-white"
              }`}
            >
              {condition}
            </button>
          ))}
        </motion.div>

        {/* Chart card — slides up on scroll */}
        <motion.div
          className="rounded-2xl border border-[#2a2a2a] bg-[#141414] p-6 sm:p-8"
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 32 }}
          transition={{ duration: 0.6, delay: 0.25 }}
        >
          <h3 className="mb-1 text-xl font-bold text-white">Health Trajectory</h3>
          <p className="mb-6 text-sm text-[#888888]">Risk % over time — {active}</p>

          {/* key changes on scroll-in OR tab switch → remounts chart → replays draw animation */}
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart
              key={`${active}-${animKey}`}
              data={data}
              margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
            >
              <defs>
                <linearGradient id="youGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#e53e3e" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#e53e3e" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="similarGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#888888" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#888888" stopOpacity={0} />
                </linearGradient>
              </defs>

              <XAxis dataKey="year" tick={{ fill: "#888888", fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#888888", fontSize: 12 }} axisLine={false} tickLine={false} tickFormatter={(v) => `${v}%`} />
              <Tooltip content={<CustomTooltip />} />
              <ReferenceLine x="2025" stroke="#2a2a2a" strokeDasharray="4 4" label={{ value: "Today", fill: "#888888", fontSize: 11 }} />

              <Area
                type="monotone"
                dataKey="similar"
                name="Similar people"
                stroke="#888888"
                strokeWidth={1.5}
                fill="url(#similarGradient)"
                strokeDasharray="4 4"
                dot={false}
                animationDuration={1200}
              />
              <Area
                type="monotone"
                dataKey="you"
                name="Your projection"
                stroke="#e53e3e"
                strokeWidth={2}
                fill="url(#youGradient)"
                dot={false}
                activeDot={{ r: 5, fill: "#e53e3e" }}
                animationDuration={1000}
              />
            </AreaChart>
          </ResponsiveContainer>

          <div className="mt-4 flex flex-wrap gap-6">
            <div className="flex items-center gap-2">
              <div className="h-0.5 w-6 bg-[#e53e3e]" />
              <span className="text-xs text-[#888888]">Your projection</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-0.5 w-6 border-t border-dashed border-[#888888]" />
              <span className="text-xs text-[#888888]">Similar people</span>
            </div>
          </div>
        </motion.div>

        {/* Past events */}
        <motion.div
          className="mt-6 rounded-2xl border border-[#2a2a2a] bg-[#141414] px-6 py-5"
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <p className="mb-4 text-xs font-semibold tracking-widest text-[#888888] uppercase">
            Past Events
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:gap-8">
            {events.map((event) => (
              <div key={event.label} className="flex items-center gap-3">
                {event.icon}
                <div>
                  <p className="text-xs text-[#888888]">{event.year}</p>
                  <p className="text-sm font-medium text-white">{event.label}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
