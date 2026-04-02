"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
  return (
    <motion.nav
      className="fixed left-0 right-0 top-0 z-50 flex items-center justify-between bg-gradient-to-b from-[rgba(10,10,10,0.9)] to-transparent px-6 py-4 backdrop-blur-md sm:px-10"
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Logo */}
      <Link href="/" className="flex items-center gap-2">
        <Image src="/pulse-logo.svg" alt="Pulse logo" width={28} height={34} priority />
        <span className="text-xl font-black tracking-[0.18em] text-white">PULSE</span>
      </Link>

      {/* Nav links — hidden on mobile */}
      <div className="hidden items-center gap-8 text-sm font-medium text-[#888888] sm:flex">
        <a href="#features" className="transition-colors hover:text-white">Features</a>
        <a href="#twin" className="transition-colors hover:text-white">Your Twin</a>
        <a href="#trajectory" className="transition-colors hover:text-white">Trajectory</a>
      </div>

      {/* Sign Up CTA */}
      <Link
        href="/signup"
        className="flex h-9 items-center rounded-full border border-[#e53e3e] px-5 text-sm font-semibold text-[#e53e3e] transition-all hover:bg-[#e53e3e] hover:text-white"
      >
        Sign Up
      </Link>
    </motion.nav>
  );
}
