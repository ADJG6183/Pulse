import Link from "next/link";

export default function ComingSoon() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#0a0a0a] px-6 text-center">
      <h1 className="text-4xl font-black tracking-[0.18em] text-white sm:text-5xl">
        COMING SOON
      </h1>
      <p className="mt-4 text-sm text-[#888888]">
        We&apos;re working on this. Check back soon.
      </p>
      <Link
        href="/"
        className="mt-8 text-sm text-[#888888] underline transition-colors hover:text-white"
      >
        ← Back to home
      </Link>
    </main>
  );
}
