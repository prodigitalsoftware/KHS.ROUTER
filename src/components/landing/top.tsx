"use client";

import { useCallback, useState, useSyncExternalStore } from "react";
import { GITHUB_README, GITHUB_URL } from "./links";
import type { ProviderItem, Testimonial } from "./data";

/* ------------------------------ small pieces ------------------------------ */

/** Tracks the `dark` class on <html> as an external system (no setState-in-effect). */
const themeSubscribe = (onChange: () => void) => {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });
  return () => observer.disconnect();
};
const themeSnapshot = () => document.documentElement.classList.contains("dark");
const themeServerSnapshot = () => false;

function CodeChip({ text, className = "" }: { text: string; className?: string }) {
  const [copied, setCopied] = useState(false);

  const copy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1400);
    } catch {
      /* clipboard unavailable */
    }
  }, [text]);

  return (
    <code
      onClick={copy}
      title="Click to copy"
      className={`min-w-[240px] cursor-pointer rounded-lg border border-bord bg-bgAlt px-5 py-2.5 text-center font-mono text-sm font-semibold text-textMain transition-all hover:border-brand-500 hover:bg-surface ${className}`}
    >
      {copied ? (
        <span className="text-success">
          ✓ <span className="font-sans">Copied!</span>
        </span>
      ) : (
        text
      )}
    </code>
  );
}

function LogoBadge({ img, size = 28 }: { img: string; size?: number }) {
  return (
    <div
      className="flex flex-none items-center justify-center rounded-md bg-white p-1 shadow-sm"
      style={{ width: size, height: size }}
    >
      <img src={img} alt="" loading="lazy" decoding="async" className="h-full w-full object-contain" />
    </div>
  );
}

function ProviderCard({ p }: { p: ProviderItem }) {
  return (
    <div
      title={p.name}
      className="flex items-center gap-2.5 rounded-lg border border-bord bg-bgAlt px-3 py-2 transition-all hover:-translate-y-0.5 hover:border-brand-500/50"
    >
      <LogoBadge img={p.img} size={28} />
      <span className="text-sm font-medium text-textMain">{p.name}</span>
    </div>
  );
}

function ToolCard({ p }: { p: ProviderItem }) {
  return (
    <div className="flex-1 basis-64 min-w-[240px]">
      <div className="card card-hover p-5">
        <div className="flex items-center gap-3">
          <LogoBadge img={p.img} size={44} />
          <div className="min-w-0">
            <h3 className="m-0 truncate text-base font-bold text-textMain">{p.name}</h3>
            <p className="m-0 truncate text-xs text-mutedLr">{p.desc}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TestimonialCard({ t }: { t: Testimonial }) {
  return (
    <div className="relative w-[320px] flex-shrink-0 rounded-xl border border-bord bg-surface p-6 sm:w-[380px]">
      <span className="absolute right-5 top-4 text-4xl leading-none text-brand-500/30">“</span>
      <p className="m-0 mb-5 text-[15px] leading-relaxed text-textMain/90">{t.quote}</p>
      <div>
        <span className="text-sm font-semibold text-brand-500">{t.handle}</span>
        <span className="ml-2 text-xs text-mutedLr">{t.role}</span>
      </div>
    </div>
  );
}

/* ---------------------------------- nav ---------------------------------- */

const NAV_LINKS = [
  { href: "#providers", label: "Providers" },
  { href: "#tools", label: "Tools" },
  { href: "#features", label: "Features" },
  { href: "#pricing", label: "Pricing" },
  { href: "#get-started", label: "Get Started" },
];

function Nav() {
  const dark = useSyncExternalStore(themeSubscribe, themeSnapshot, themeServerSnapshot);
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleTheme = () => {
    const el = document.documentElement;
    const next = !el.classList.contains("dark");
    el.classList.toggle("dark", next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {
      /* storage unavailable */
    }
  };

  return (
    <nav className="fixed top-0 z-50 w-full">
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between border-b border-bord bg-bg/70 px-4 backdrop-blur-xl sm:px-6">
        <a href="/" className="flex flex-none cursor-pointer items-center gap-3 no-underline">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-gradient">
            <span className="material-symbols-outlined text-xl text-white">hub</span>
          </div>
          <h2 className="m-0 whitespace-nowrap text-lg font-bold tracking-tight text-textMain sm:text-xl">KHS.ROUTER AI</h2>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="flex items-center gap-1 no-underline transition-colors"
            >
              <span className="text-sm font-medium text-mutedLr hover:text-textMain">{l.label}</span>
            </a>
          ))}
          <a
            href={GITHUB_README}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 no-underline transition-colors"
          >
            <span className="text-sm font-medium text-mutedLr hover:text-textMain">Docs</span>
          </a>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 no-underline transition-colors"
          >
            <span className="flex items-center gap-1 text-sm font-medium text-mutedLr hover:text-textMain">
              GitHub
              <span className="material-symbols-outlined text-sm">open_in_new</span>
            </span>
          </a>
        </div>

        <div className="flex flex-none items-center gap-2 sm:gap-3">
          <button
            aria-label="Toggle theme"
            onClick={toggleTheme}
            className="flex h-9 w-9 flex-none items-center justify-center rounded-lg border border-bord bg-surface text-textMain transition-colors hover:border-brand-500 hover:text-brand-500"
          >
            <span className="material-symbols-outlined text-lg">{dark ? "light_mode" : "dark_mode"}</span>
          </button>
          <a
            href="#get-started"
            className="inline-flex h-9 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-brand-500 px-3.5 text-sm font-semibold text-white no-underline shadow-glow transition-all duration-200 hover:bg-brand-600 sm:px-4"
          >
            Get Started
          </a>
          <button
            className="flex-none text-textMain md:hidden"
            aria-label="Menu"
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span className="material-symbols-outlined">{menuOpen ? "close" : "menu"}</span>
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-b border-bord bg-bg/95 px-6 py-4 backdrop-blur-xl md:hidden">
          <div className="flex flex-col gap-4">
            {[...NAV_LINKS, { href: GITHUB_README, label: "Docs" }, { href: GITHUB_URL, label: "GitHub" }].map(
              (l) => (
                <a
                  key={l.label}
                  href={l.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-sm font-medium text-mutedLr no-underline hover:text-textMain"
                >
                  {l.label}
                </a>
              ),
            )}
          </div>
        </div>
      )}
    </nav>
  );
}

/* ---------------------------------- hero ---------------------------------- */

function Hero() {
  return (
    <section className="relative px-6 pb-12 pt-32">
      <div className="mx-auto grid max-w-[1280px] items-center gap-12 lg:grid-cols-2">
        <div className="hero-anim flex flex-col items-start gap-7 text-left">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-500/30 bg-brand-500/10 px-3 py-1 text-xs font-semibold text-brand-500">
            <span className="material-symbols-outlined text-sm">hub</span>
            Smart AI Router · OpenAI-Compatible
          </span>
          <h1 className="m-0 text-4xl font-extrabold leading-tight tracking-tighter sm:text-5xl lg:text-6xl">
            <span className="text-textMain">One Router.</span>
            <br />
            <span className="text-brand-gradient">60+ AI Providers. Zero Downtime.</span>
          </h1>
          <p className="m-0 text-lg font-semibold leading-relaxed text-textMain sm:text-xl">
            Connect every CLI/IDE to all major AI providers through one OpenAI-compatible endpoint.
          </p>
          <p className="m-0 text-base leading-relaxed text-mutedLr">
            KHS.ROUTER AI is a smart gateway between your tools (Cursor, Claude Code, Codex, Cline,
            Copilot…) and 60+ AI providers. Smart 3-tier fallback maximizes your subscriptions and
            keeps you coding when limits hit. Bonus: built-in RTK &amp; Caveman save 20–65% tokens.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <CodeChip text="npm install -g khs.router" />
            <CodeChip text="khs.router" />
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#get-started"
              className="inline-flex h-11 animate-ctaGlow items-center justify-center gap-2 rounded-xl bg-brand-500 px-6 text-base font-semibold text-white no-underline shadow-glow transition-all duration-200 hover:bg-brand-600"
            >
              <span className="material-symbols-outlined">rocket_launch</span>
              Start FREE Now
            </a>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border-2 border-bord bg-surface px-6 text-base font-semibold text-mutedLr no-underline transition-all duration-200 hover:border-brand-500 hover:text-textMain"
            >
              <span className="material-symbols-outlined">code</span>
              GitHub
            </a>
          </div>
          <div className="mt-4 flex flex-wrap gap-x-8 gap-y-3">
            {[
              { value: "60+", label: "AI Providers" },
              { value: "9", label: "Service Kinds" },
              { value: "10+", label: "CLI Tools" },
              { value: "3-Tier", label: "Auto Fallback" },
            ].map((s) => (
              <div key={s.label} className="flex flex-col">
                <span className="text-2xl font-bold text-brand-500">{s.value}</span>
                <span className="text-xs uppercase tracking-wider text-mutedLr">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="hero-media-anim relative flex items-center justify-center">
          <img
            alt="KHS.ROUTER AI smart routing illustration"
            width={1344}
            height={768}
            fetchPriority="high"
            decoding="async"
            className="h-auto w-full max-w-[640px] rounded-2xl border border-bord shadow-elev"
            src="/khs-router-hero.png"
          />
        </div>
      </div>
    </section>
  );
}

export {
  CodeChip,
  LogoBadge,
  ProviderCard,
  TestimonialCard,
  ToolCard,
  Nav,
  Hero,
};
