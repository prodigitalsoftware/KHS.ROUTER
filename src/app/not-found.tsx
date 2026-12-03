import Link from "next/link";

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen items-center justify-center px-6">
      <div className="landing-bg" aria-hidden="true">
        <div className="landing-grid" />
        <div className="landing-vignette" />
      </div>
      <div className="relative z-10 mx-auto max-w-lg text-center">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-gradient shadow-warm">
          <span className="material-symbols-outlined text-3xl text-white">router</span>
        </div>
        <h1 className="mb-3 text-5xl font-black tracking-tight text-textMain">404</h1>
        <h2 className="mb-4 text-xl font-bold text-textMain">
          This route isn&apos;t in our <span className="text-brand-gradient">routing table</span>.
        </h2>
        <p className="mb-8 text-base leading-relaxed text-mutedLr">
          The page you requested doesn&apos;t exist or has moved. Our 3-tier fallback couldn&apos;t
          help you here — but the homepage can.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-brand-500 px-6 text-base font-semibold text-white no-underline shadow-glow transition-all duration-200 hover:bg-brand-600"
          >
            <span className="material-symbols-outlined">home</span>
            Back to Home
          </Link>
          <a
            href="/#get-started"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border-2 border-bord bg-surface px-6 text-base font-semibold text-mutedLr no-underline transition-all duration-200 hover:border-brand-500 hover:text-textMain"
          >
            <span className="material-symbols-outlined">rocket_launch</span>
            Get Started
          </a>
        </div>
      </div>
    </main>
  );
}
