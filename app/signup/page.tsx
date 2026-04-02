"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

type FormState = "idle" | "loading" | "success" | "error";

export default function SignupPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [state, setState] = useState<FormState>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault(); // stop the browser's default form behaviour (page reload)
    setState("loading");
    setErrorMsg("");

    const res = await fetch("/api/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email }),
    });

    if (res.ok) {
      setState("success");
    } else {
      const data = await res.json();
      setErrorMsg(data.error ?? "Something went wrong. Please try again.");
      setState("error");
    }
  }

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6">

      {/* Background glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#e53e3e] opacity-[0.06] blur-[120px]" />
      </div>

      <div className="relative w-full max-w-md">

        {/* Back link */}
        <Link
          href="/"
          className="mb-8 flex items-center gap-2 text-sm text-[#888888] transition-colors hover:text-white"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
            <polyline points="15 18 9 12 15 6" />
          </svg>
          Back to home
        </Link>

        {/* Card */}
        <div className="rounded-2xl border border-[#2a2a2a] bg-[#141414] p-8">

          <AnimatePresence mode="wait">

            {/* ── Success state ── */}
            {state === "success" ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center text-center"
              >
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[#e53e3e]/15 border border-[#e53e3e]/30">
                  <svg viewBox="0 0 24 24" fill="none" stroke="#e53e3e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-8 w-8">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <h1 className="mb-3 text-2xl font-black text-white">Check your inbox.</h1>
                <p className="text-[#888888] leading-relaxed">
                  We sent your private Pulse download link to{" "}
                  <span className="font-semibold text-white">{email}</span>.
                  Check your spam folder if it doesn&apos;t arrive within a minute.
                </p>
              </motion.div>

            ) : (

              /* ── Form state ── */
              <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>

                {/* Header */}
                <div className="mb-8">
                  <p className="mb-2 text-sm font-semibold tracking-[0.2em] text-[#e53e3e] uppercase">
                    Early Access
                  </p>
                  <h1 className="text-3xl font-black text-white">
                    Get your download link.
                  </h1>
                  <p className="mt-2 text-sm text-[#888888]">
                    Enter your details and we&apos;ll email you a private link to download Pulse.
                  </p>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">

                  {/* Name field */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold tracking-wider text-[#888888] uppercase">
                      Full Name
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Aaron Green"
                      required
                      className="h-12 rounded-xl border border-[#2a2a2a] bg-[#0a0a0a] px-4 text-sm text-white placeholder-[#444444] outline-none transition-colors focus:border-[#e53e3e]/50"
                    />
                  </div>

                  {/* Email field */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold tracking-wider text-[#888888] uppercase">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      required
                      className="h-12 rounded-xl border border-[#2a2a2a] bg-[#0a0a0a] px-4 text-sm text-white placeholder-[#444444] outline-none transition-colors focus:border-[#e53e3e]/50"
                    />
                  </div>

                  {/* Error message */}
                  {state === "error" && (
                    <p className="rounded-xl border border-[#e53e3e]/20 bg-[#1e0909] px-4 py-3 text-sm text-[#e53e3e]">
                      {errorMsg}
                    </p>
                  )}

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={state === "loading"}
                    className="mt-2 flex h-12 items-center justify-center rounded-full bg-[#e53e3e] text-sm font-semibold text-white transition-all hover:bg-[#c53030] active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {state === "loading" ? (
                      <svg className="h-5 w-5 animate-spin" viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
                      </svg>
                    ) : (
                      "Send My Download Link"
                    )}
                  </button>

                  <p className="text-center text-xs text-[#888888]">
                    No spam. Just your link.
                  </p>
                </form>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </main>
  );
}
