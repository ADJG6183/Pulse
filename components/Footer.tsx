import Link from "next/link";

const footerLinks = [
  {
    heading: "Product",
    links: [
      { label: "Features", href: "#features" },
      { label: "Your Twin", href: "#twin" },
      { label: "Trajectory", href: "#trajectory" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About", href: "/coming-soon" },
      { label: "Blog", href: "/coming-soon" },
      { label: "Press", href: "/coming-soon" },
      { label: "Contact", href: "mailto:hello@getpulse.app" },
    ],
  },
  {
    heading: "Legal",
    links: [
      { label: "Privacy Policy", href: "/coming-soon" },
      { label: "Terms of Service", href: "/coming-soon" },
      { label: "HIPAA Compliance", href: "/coming-soon" },
      { label: "Cookie Policy", href: "/coming-soon" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-[#2a2a2a] bg-[#0a0a0a] px-6 pt-16 pb-8 sm:px-10">
      <div className="mx-auto max-w-6xl">

        {/* Top row — brand + links */}
        <div className="mb-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">

          {/* Brand column */}
          <div className="flex flex-col gap-4">
            <Link href="/" className="text-xl font-black tracking-[0.18em] text-white">
              PULSE
            </Link>
            <p className="text-sm leading-relaxed text-[#888888]">
              Your Health Digital Twin. Predicting silent diseases before
              they appear.
            </p>

            {/* App Store badge */}
            <Link
              href="/signup"
              className="mt-2 flex w-fit items-center gap-2 rounded-xl border border-[#2a2a2a] bg-[#141414] px-4 py-2.5 text-xs font-semibold text-white transition-all hover:border-[#e53e3e]/40"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4 text-[#e53e3e]">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
              </svg>
              Download on iOS
            </Link>
          </div>

          {/* Link columns */}
          {footerLinks.map((col) => (
            <div key={col.heading} className="flex flex-col gap-3">
              <p className="text-xs font-semibold tracking-[0.2em] text-[#888888] uppercase">
                {col.heading}
              </p>
              {col.links.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="text-sm text-[#888888] transition-colors hover:text-white"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="mb-8 h-px w-full bg-[#2a2a2a]" />

        {/* Bottom row — copyright + compliance note */}
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <p className="text-xs text-[#888888]">
            © {new Date().getFullYear()} Pulse Health, Inc. All rights reserved.
          </p>
          <p className="text-xs text-[#888888]">
            Pulse is not a medical device and does not provide medical advice.{" "}
            <Link href="/coming-soon" className="underline hover:text-white">
              Learn more.
            </Link>
          </p>
        </div>

      </div>
    </footer>
  );
}
