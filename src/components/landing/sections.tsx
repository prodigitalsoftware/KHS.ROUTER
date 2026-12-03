"use client";

import { useState } from "react";
import { GITHUB_URL } from "./links";
import {
  apiKeyProviders,
  cliTools,
  features,
  freeProviders,
  mitmTools,
  pricingPlans,
  serviceKinds,
  subscriptionProviders,
  testimonialsRow1,
  testimonialsRow2,
  type PricingPlan,
  type ProviderItem,
  type Testimonial,
} from "./data";
import { ProviderCard, TestimonialCard, ToolCard } from "./top";

function SectionHeading({
  icon,
  plain,
  gradient,
  sub,
}: {
  icon?: string;
  plain: string;
  gradient: string;
  sub: string;
}) {
  return (
    <div className="mb-16 text-center" data-reveal>
      <h2 className="mb-4 text-3xl font-bold leading-tight sm:text-4xl">
        {icon && (
          <span className="material-symbols-outlined mr-2 align-middle text-4xl text-brand-500">
            {icon}
          </span>
        )}
        <span className="text-textMain">{plain} </span>
        <span className="text-brand-gradient">{gradient}</span>
      </h2>
      <p className="mx-auto max-w-2xl text-lg text-mutedLr">{sub}</p>
    </div>
  );
}

/* ------------------------------- 9 service kinds ------------------------------ */

function Services() {
  return (
    <section id="services" className="relative scroll-mt-20 px-6 py-24">
      <div className="mx-auto max-w-[1280px]">
        <SectionHeading
          icon="api"
          plain="9 Service Kinds"
          gradient="OpenAI-Compatible"
          sub="Every endpoint is OpenAI-compatible. Point your tool to one URL — run LLM, Embedding, TTS, STT, Image, Video, Web Search and more."
        />
        <div className="flex flex-wrap gap-5" data-reveal-stagger>
          {serviceKinds.map((s) => (
            <div key={s.title} className="min-w-[280px] flex-1 basis-72">
              <div className="card card-hover h-full p-5">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-brand-500/10 text-brand-500">
                  <span className="material-symbols-outlined">{s.icon}</span>
                </div>
                <h3 className="mb-2 text-base font-bold text-textMain">{s.title}</h3>
                <p className="m-0 text-sm leading-relaxed text-mutedLr">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------- how it works -------------------------------- */

function HowItWorks() {
  return (
    <section id="how-it-works" className="relative scroll-mt-20 px-6 py-24">
      <div className="mx-auto max-w-[1280px]">
        <SectionHeading
          plain="How KHS.ROUTER AI"
          gradient="Works"
          sub="Install once, connect providers, code non-stop with smart 3-tier fallback."
        />
        <div className="grid gap-6 md:grid-cols-3" data-reveal-stagger>
          <div className="card card-hover relative flex h-full flex-col p-6">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-bord bg-bgAlt text-sm font-bold text-textMain">
                1
              </div>
              <span className="material-symbols-outlined text-xl text-mutedLr">download</span>
            </div>
            <h3 className="mb-3 text-lg font-bold text-textMain">Install &amp; Connect</h3>
            <ul className="m-0 list-none p-0 text-sm leading-relaxed text-mutedLr">
              {[
                <>
                  <code className="rounded bg-bgAlt px-1.5 py-0.5 font-mono text-xs text-textMain">
                    npm install -g khs.router
                  </code>
                </>,
                <>Dashboard opens automatically</>,
                <>OAuth or API key per provider</>,
              ].map((item, i) => (
                <li key={i} className={`flex items-start gap-2 ${i > 0 ? "mt-2" : ""}`}>
                  <span className="mt-1.5 h-1 w-1 flex-none rounded-full bg-mutedLr" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="card card-hover relative flex h-full flex-col p-6">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-bord bg-bgAlt text-sm font-bold text-textMain">
                2
              </div>
              <span className="material-symbols-outlined text-xl text-mutedLr">hub</span>
            </div>
            <h3 className="mb-3 text-lg font-bold text-textMain">Smart 3-Tier Routing</h3>
            <div className="text-left text-sm leading-relaxed">
              {[
                { tier: "Tier 1 — Subscription", sub: "Claude Code · Codex · Gemini · Copilot" },
                { tier: "Tier 2 — Cheap", sub: "GLM $0.60 · MiniMax $0.20 · Kimi $9/mo" },
                { tier: "Tier 3 — FREE", sub: "iFlow · Qwen · Kiro · OpenCode unlimited" },
              ].map((t) => (
                <div key={t.tier} className="mb-2 flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 flex-none rounded-full bg-brand-500" />
                  <div>
                    <div className="font-semibold text-textMain">{t.tier}</div>
                    <div className="text-xs text-mutedLr">{t.sub}</div>
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-3 text-xs text-mutedLr">⚡ Auto fallback when quota runs out</p>
          </div>

          <div className="card card-hover relative flex h-full flex-col p-6">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-bord bg-bgAlt text-sm font-bold text-textMain">
                3
              </div>
              <span className="material-symbols-outlined text-xl text-mutedLr">code</span>
            </div>
            <h3 className="mb-3 text-lg font-bold text-textMain">Code Non-Stop</h3>
            <ul className="m-0 list-none p-0 text-sm leading-relaxed text-mutedLr">
              {[
                <>
                  Point your CLI to{" "}
                  <code className="rounded bg-bgAlt px-1.5 py-0.5 font-mono text-xs text-textMain">
                    localhost:20128
                  </code>
                </>,
                <>Zero downtime, automatic switching</>,
                <>Track quota &amp; usage in real time</>,
              ].map((item, i) => (
                <li key={i} className={`flex items-start gap-2 ${i > 0 ? "mt-2" : ""}`}>
                  <span className="mt-1.5 h-1 w-1 flex-none rounded-full bg-mutedLr" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------- providers --------------------------------- */

function ProviderGroup({
  title,
  count,
  borderClass,
  titleClass,
  providers,
}: {
  title: string;
  count: number;
  borderClass?: string;
  titleClass: string;
  providers: ProviderItem[];
}) {
  return (
    <div className={`card p-6 ${borderClass ?? ""}`}>
      <div className="mb-4 flex items-center gap-3">
        <span className={`text-sm font-bold uppercase tracking-wider ${titleClass}`}>{title}</span>
        <span className="text-xs text-mutedLr">{count} providers</span>
      </div>
      <div className="flex flex-wrap gap-3">
        {providers.map((p) => (
          <ProviderCard key={p.name} p={p} />
        ))}
      </div>
    </div>
  );
}

function Providers() {
  return (
    <section id="providers" className="relative scroll-mt-20 px-6 py-24">
      <div className="mx-auto max-w-[1280px]">
        <SectionHeading
          icon="hub"
          plain="60+ AI"
          gradient="Providers"
          sub="OAuth, API key or browser cookie. Featured 24 below — full list inside the app."
        />
        <div className="flex flex-col gap-8" data-reveal-stagger>
          <ProviderGroup
            title="FREE Forever"
            count={8}
            borderClass="border border-success/30"
            titleClass="text-success"
            providers={freeProviders}
          />
          <ProviderGroup
            title="OAuth Subscription"
            count={6}
            titleClass="text-textMain"
            providers={subscriptionProviders}
          />
          <ProviderGroup
            title="API Key"
            count={10}
            titleClass="text-textMain"
            providers={apiKeyProviders}
          />
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------- tools ----------------------------------- */

function Tools() {
  return (
    <section id="tools" className="relative scroll-mt-20 px-6 py-24">
      <div className="mx-auto max-w-[1280px]">
        <SectionHeading
          icon="terminal"
          plain="CLI / IDE"
          gradient="Integrations"
          sub="Point any tool to localhost:20128. Per-tool setup guides included."
        />
        <div className="mb-12" data-reveal>
          <h3 className="mb-5 flex items-center gap-2 text-lg font-bold text-textMain">
            <span className="material-symbols-outlined text-brand-500">terminal</span>
            CLI Tools (10)
          </h3>
          <div className="flex flex-wrap gap-4">
            {cliTools.map((t) => (
              <ToolCard key={t.name} p={t} />
            ))}
          </div>
        </div>
        <div data-reveal>
          <h3 className="mb-2 flex items-center gap-2 text-lg font-bold text-textMain">
            <span className="material-symbols-outlined text-brand-500">shield</span>
            MITM Bridge — IDE Subscription Intercept
          </h3>
          <p className="mb-5 max-w-3xl text-sm text-mutedLr">
            Intercept Antigravity / GitHub Copilot / Kiro IDE traffic — use IDE subscriptions to
            call any backend through KHS.ROUTER AI (mind each tool&apos;s policy).
          </p>
          <div className="flex flex-wrap gap-4">
            {mitmTools.map((t) => (
              <ToolCard key={t.name} p={t} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------- features ---------------------------------- */

function Features() {
  return (
    <section id="features" className="relative scroll-mt-20 px-6 py-24">
      <div className="mx-auto max-w-[1280px]">
        <SectionHeading
          icon="auto_awesome"
          plain="Advanced"
          gradient="Features"
          sub="Combos, Translator, RTK, Caveman, Multi-account, Cloud sync, Tunnel, Proxy pools, MITM bridge."
        />
        <div className="flex flex-wrap gap-6" data-reveal-stagger>
          {features.map((f) => (
            <div key={f.title} className="min-w-[280px] flex-1 basis-72">
              <div className="card card-hover h-full p-6">
                <div
                  className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg"
                  style={{ background: `${f.color}1a`, color: f.color }}
                >
                  <span className="material-symbols-outlined">{f.icon}</span>
                </div>
                <h3 className="mb-2 text-lg font-bold text-textMain">{f.title}</h3>
                <p className="m-0 text-sm leading-relaxed text-mutedLr">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------- savings (RTK/Caveman) --------------------------- */

function Savings() {
  return (
    <section id="savings" className="relative scroll-mt-20 px-6 py-24">
      <div className="mx-auto max-w-[1280px]">
        <div className="mb-14 text-center" data-reveal>
          <span className="mb-4 inline-block rounded-full bg-success/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-success">
            Built-in Bonus
          </span>
          <h2 className="mb-3 text-3xl font-bold leading-tight sm:text-4xl">
            <span className="text-textMain">And while we&apos;re at it, </span>
            <span className="text-brand-gradient">save 20–65% tokens for free</span>
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-mutedLr">
            RTK and Caveman Mode ship with KHS.ROUTER AI. They quietly compress what goes in and trim
            what comes out — same answers, fewer tokens.
          </p>
        </div>
        <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2" data-reveal-stagger>
          {/* RTK */}
          <div className="card card-hover flex h-full flex-col p-6">
            <div className="mb-4 flex items-center justify-between">
              <div
                className="flex h-11 w-11 items-center justify-center rounded-lg"
                style={{ background: "#22c55e1a", color: "#22c55e" }}
              >
                <span className="material-symbols-outlined">compress</span>
              </div>
              <span
                className="rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider"
                style={{ background: "#22c55e1a", color: "#22c55e" }}
              >
                INPUT
              </span>
            </div>
            <div className="mb-3 flex items-baseline gap-3">
              <h3 className="m-0 text-xl font-bold text-textMain">RTK Token Saver</h3>
              <span className="text-2xl font-extrabold" style={{ color: "#22c55e" }}>
                −20–40%
              </span>
            </div>
            <p className="mb-5 text-sm leading-relaxed text-mutedLr">
              Auto-compress tool_result content (git diff, grep, ls, find, tree…) before it reaches
              the LLM. Lossless, safe, default ON.
            </p>
            <div className="mt-auto rounded-lg border border-bord bg-bgAlt p-4 font-mono text-xs">
              <div className="flex items-center gap-2 text-mutedLr">
                <span className="text-danger">−</span>
                <span className="line-through">47K tokens</span>
              </div>
              <div className="mt-1 flex items-center gap-2 text-textMain">
                <span className="text-success">+</span>
                <span className="font-semibold" style={{ color: "#22c55e" }}>
                  28K tokens
                </span>
              </div>
              <div className="mt-2 text-[11px] italic text-subtle">same context · same answer</div>
            </div>
          </div>

          {/* Caveman */}
          <div className="card card-hover flex h-full flex-col p-6">
            <div className="mb-4 flex items-center justify-between">
              <div
                className="flex h-11 w-11 items-center justify-center rounded-lg"
                style={{ background: "#E56A4A1a", color: "#E56A4A" }}
              >
                <span className="material-symbols-outlined">format_size</span>
              </div>
              <span
                className="rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider"
                style={{ background: "#E56A4A1a", color: "#E56A4A" }}
              >
                OUTPUT
              </span>
            </div>
            <div className="mb-3 flex items-baseline gap-3">
              <h3 className="m-0 text-xl font-bold text-textMain">Caveman Mode</h3>
              <span className="text-2xl font-extrabold" style={{ color: "#E56A4A" }}>
                −65%
              </span>
            </div>
            <p className="mb-5 text-sm leading-relaxed text-mutedLr">
              Inject a terse-style system prompt — LLM replies stay technical but compact. Five
              intensity levels.
            </p>
            <div className="mt-auto rounded-lg border border-bord bg-bgAlt p-4 font-mono text-xs">
              <div className="flex items-center gap-2 text-mutedLr">
                <span className="text-danger">−</span>
                <span className="line-through">verbose paragraph</span>
              </div>
              <div className="mt-1 flex items-center gap-2 text-textMain">
                <span className="text-success">+</span>
                <span className="font-semibold" style={{ color: "#E56A4A" }}>
                  telegraphic
                </span>
              </div>
              <div className="mt-2 text-[11px] italic text-subtle">
                why use many token when few do trick
              </div>
            </div>
          </div>
        </div>
        <div className="mt-8 text-center text-sm text-mutedLr" data-reveal>
          💡 Combine with FREE-tier providers and you&apos;re routing for $0/month with built-in
          token savings.
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------- pricing ----------------------------------- */

const pricingFaq = [
  {
    q: "How do I pay for Pro or Team?",
    a: "Click your plan's button and you'll open a secure ABA PayWay checkout with a KHQR code. Scan it with any mobile banking app that supports KHQR — ABA Mobile or your own bank's app — then confirm the payment. The plan amount for the billing period you picked (monthly USD 9 or yearly USD 90 for Pro, monthly USD 29 or yearly USD 290 for Team) is passed to the checkout; verify the amount shown in your banking app before you confirm.",
  },
  {
    q: "Which currency am I charged in?",
    a: "Plans are priced in USD. Your banking app always shows the exact amount before you confirm — if your account is in riel, the app displays the converted total for approval first.",
  },
  {
    q: "Is the Free plan really free?",
    a: "Yes — forever. The self-hosted plan includes all 60+ providers, all 9 service kinds, smart 3-tier fallback and the RTK & Caveman token savers. Paid plans only add hosted conveniences: cloud sync, tunnel access and the quota dashboard on Pro, plus shared seats and team quotas on Team.",
  },
  {
    q: "Can I cancel my subscription?",
    a: "Monthly plans are month-to-month through ABA PayWay with no lock-in — cancel whenever you like. Yearly plans prepay 12 months with 2 months free. The self-hosted Free plan keeps working forever.",
  },
];

function FaqItem({ q, a }: { q: string; a: string }) {
  return (
    <details className="group border-b border-bord last:border-b-0">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 [&::-webkit-details-marker]:hidden">
        <span className="text-[15px] font-semibold text-textMain transition-colors group-hover:text-brand-500">
          {q}
        </span>
        <span className="material-symbols-outlined flex-none text-xl text-brand-500 transition-transform duration-200 group-open:rotate-180">
          expand_more
        </span>
      </summary>
      <p className="pb-5 pr-8 text-sm leading-relaxed text-mutedLr">{a}</p>
    </details>
  );
}

function PlanCard({ plan, billing }: { plan: PricingPlan; billing: "monthly" | "yearly" }) {
  const yearlyPlan = billing === "yearly" ? plan.yearly : undefined;
  const price = yearlyPlan ? yearlyPlan.price : plan.price;
  const period = yearlyPlan ? "/ year" : plan.period;
  const cta = yearlyPlan ? yearlyPlan.cta : plan.cta;
  const ctaClass = plan.highlighted
    ? "bg-brand-500 text-white shadow-glow hover:bg-brand-600"
    : "border-2 border-bord bg-surface text-textMain hover:border-brand-500";
  return (
    <div
      className={`card card-hover relative mt-4 flex h-full flex-col p-6 ${
        plan.highlighted ? "border-2 border-brand-500 shadow-warm" : ""
      }`}
    >
      {plan.badge && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-brand-gradient px-4 py-1 text-xs font-bold uppercase tracking-wider text-white shadow-warm">
          {plan.badge}
        </div>
      )}
      <div className="mb-3 flex items-center gap-2">
        <span className="material-symbols-outlined text-brand-500">
          {plan.name === "Free" ? "volunteer_activism" : plan.name === "Pro" ? "workspace_premium" : "groups"}
        </span>
        <h3 className="m-0 text-lg font-bold text-textMain">{plan.name}</h3>
      </div>
      <div className="mb-1 flex items-baseline gap-1.5">
        <span className="text-4xl font-extrabold tracking-tight text-textMain">{price}</span>
        <span className="text-sm text-mutedLr">{period}</span>
      </div>
      {yearlyPlan && (
        <p className="mb-3 text-xs font-semibold text-success">
          2 months free — billed once a year
        </p>
      )}
      <p className="mb-6 text-sm text-mutedLr">{plan.tagline}</p>
      <ul className="m-0 mb-8 list-none p-0">
        {plan.features.map((f) => (
          <li
            key={f}
            className="mb-2.5 flex items-start gap-2 text-sm leading-relaxed text-mutedLr"
          >
            <span className="material-symbols-outlined mt-0.5 flex-none text-base text-success">
              check_circle
            </span>
            <span>{f}</span>
          </li>
        ))}
      </ul>
      <a
        href={cta.href}
        {...(cta.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className={`mt-auto inline-flex h-11 items-center justify-center gap-2 rounded-xl px-5 text-sm font-semibold no-underline transition-all duration-200 ${ctaClass}`}
      >
        {cta.external && (
          <span className="material-symbols-outlined text-base">lock</span>
        )}
        {cta.label}
      </a>
    </div>
  );
}

function Pricing() {
  const [billing, setBilling] = useState<"monthly" | "yearly">("monthly");
  return (
    <section id="pricing" className="relative scroll-mt-20 px-6 py-24">
      <div className="mx-auto max-w-[1280px]">
        <SectionHeading
          icon="payments"
          plain="Simple"
          gradient="Pricing"
          sub="Start free forever — upgrade only when you need cloud sync, tunnel and team seats. Secure checkout via ABA PayWay."
        />
        <div className="mb-10 flex justify-center" data-reveal>
          <div
            role="group"
            aria-label="Billing period"
            className="inline-flex items-center gap-1 rounded-full border border-bord bg-surface p-1 shadow-warm"
          >
            <button
              type="button"
              aria-pressed={billing === "monthly"}
              onClick={() => setBilling("monthly")}
              className={`inline-flex h-9 items-center rounded-full px-5 text-sm font-semibold transition-all duration-200 ${
                billing === "monthly"
                  ? "bg-brand-500 text-white shadow-glow"
                  : "text-mutedLr hover:text-textMain"
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              aria-pressed={billing === "yearly"}
              onClick={() => setBilling("yearly")}
              className={`inline-flex h-9 items-center gap-2 rounded-full px-5 text-sm font-semibold transition-all duration-200 ${
                billing === "yearly"
                  ? "bg-brand-500 text-white shadow-glow"
                  : "text-mutedLr hover:text-textMain"
              }`}
            >
              Yearly
              <span
                className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                  billing === "yearly" ? "bg-white/20 text-white" : "bg-success/10 text-success"
                }`}
              >
                2 months free
              </span>
            </button>
          </div>
        </div>
        <div className="grid gap-6 pb-4 md:grid-cols-3" data-reveal-stagger>
          {pricingPlans.map((p) => (
            <PlanCard key={p.name} plan={p} billing={billing} />
          ))}
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2 text-sm text-mutedLr" data-reveal>
          <span className="material-symbols-outlined text-base text-success">verified_user</span>
          <span>
            Payments processed securely by ABA PayWay · Scan the KHQR with any mobile banking app ·
            Confirm the plan amount before paying · Cancel anytime
          </span>
        </div>
        <div className="mx-auto mt-16 max-w-3xl" data-reveal>
          <h3 className="mb-6 text-center text-2xl font-bold text-textMain">
            <span className="material-symbols-outlined mr-2 align-middle text-2xl text-brand-500">
              help
            </span>
            <span>Pricing </span>
            <span className="text-brand-gradient">FAQ</span>
          </h3>
          <div className="rounded-2xl border border-bord bg-surface px-6 py-2 sm:px-8">
            {pricingFaq.map((f) => (
              <FaqItem key={f.q} q={f.q} a={f.a} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------- get started -------------------------------- */

function GetStarted() {
  return (
    <section id="get-started" className="relative scroll-mt-20 px-6 py-24">
      <div className="mx-auto max-w-[1280px]">
        <SectionHeading
          icon="rocket_launch"
          plain="Get Started in"
          gradient="Two Commands"
          sub="Install globally, connect providers, code with smart auto-fallback."
        />
        <div className="mb-10 grid gap-8 md:grid-cols-3" data-reveal-stagger>
          <div className="card card-hover relative mt-4 flex h-full flex-col p-6">
            <div className="absolute -top-4 left-6 flex h-8 w-8 items-center justify-center rounded-full bg-brand-gradient text-sm font-bold text-white shadow-warm">
              1
            </div>
            <h3 className="mb-2 mt-2 text-lg font-bold text-textMain">Install Globally</h3>
            <p className="mb-4 text-sm leading-relaxed text-mutedLr">
              One command installs KHS.ROUTER AI system-wide.
            </p>
            <code className="mt-auto inline-block rounded-md border border-bord bg-bgAlt px-3 py-2 font-mono text-xs text-brand-500">
              npm install -g khs.router
            </code>
          </div>
          <div className="card card-hover relative mt-4 flex h-full flex-col p-6">
            <div className="absolute -top-4 left-6 flex h-8 w-8 items-center justify-center rounded-full bg-brand-gradient text-sm font-bold text-white shadow-warm">
              2
            </div>
            <h3 className="mb-2 mt-2 text-lg font-bold text-textMain">Connect Providers</h3>
            <p className="mb-4 text-sm leading-relaxed text-mutedLr">
              Open the dashboard and add OAuth or API keys per tier.
            </p>
            <div className="mt-auto flex flex-wrap gap-2">
              <span className="rounded bg-success px-2.5 py-1 text-xs font-semibold text-white">
                FREE
              </span>
              <span className="rounded bg-info px-2.5 py-1 text-xs font-semibold text-white">
                CHEAP
              </span>
              <span className="rounded bg-brand-500 px-2.5 py-1 text-xs font-semibold text-white">
                SUBSCRIPTION
              </span>
            </div>
          </div>
          <div className="card card-hover relative mt-4 flex h-full flex-col p-6">
            <div className="absolute -top-4 left-6 flex h-8 w-8 items-center justify-center rounded-full bg-brand-gradient text-sm font-bold text-white shadow-warm">
              3
            </div>
            <h3 className="mb-2 mt-2 text-lg font-bold text-textMain">Point Your Tool</h3>
            <p className="mb-4 text-sm leading-relaxed text-mutedLr">
              Set Cursor / Cline / Claude Code / Codex to the OpenAI-compatible endpoint.
            </p>
            <code className="mt-auto inline-block rounded-md border border-bord bg-bgAlt px-3 py-2 font-mono text-xs text-brand-500">
              http://localhost:20128/v1
            </code>
          </div>
        </div>

        {/* Terminal window */}
        <div className="overflow-hidden rounded-xl border border-bord bg-bgAlt shadow-elev" data-reveal>
          <div className="flex items-center gap-2 border-b border-bord bg-bg px-5 py-3">
            <div className="h-3 w-3 rounded-full bg-danger" />
            <div className="h-3 w-3 rounded-full bg-warning" />
            <div className="h-3 w-3 rounded-full bg-success" />
            <div className="ml-3 font-mono text-xs font-semibold text-mutedLr">
              terminal — khs.router setup
            </div>
          </div>
          <div className="overflow-x-auto p-6 font-mono text-sm leading-relaxed">
            <div className="mb-2 flex items-center gap-2">
              <span className="font-bold text-success">$</span>
              <span className="text-textMain">npm install -g khs.router</span>
            </div>
            <div className="mb-4 pl-4 text-mutedLr">
              <span className="font-bold text-success">✓</span> KHS.ROUTER AI installed globally
            </div>
            <div className="mb-2 flex items-center gap-2">
              <span className="font-bold text-success">$</span>
              <span className="text-textMain">khs.router</span>
            </div>
            <div className="pl-4 text-mutedLr">
              <div>
                <span className="text-brand-500">&gt;</span> Server:{" "}
                <span className="text-info">localhost:20128</span>
              </div>
              <div>
                <span className="text-brand-500">&gt;</span> Dashboard:{" "}
                <span className="text-info">localhost:20128/dashboard</span>
              </div>
              <div>
                <span className="text-success">&gt;</span>{" "}
                <span className="font-semibold text-success">Ready to route ✓</span>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-6 flex items-center justify-center gap-2 text-sm text-mutedLr" data-reveal>
          <span className="material-symbols-outlined text-base text-brand-500">info</span>
          <span>
            Then point your tool to{" "}
            <code className="rounded bg-bgAlt px-1.5 py-0.5 font-mono text-brand-500">
              http://localhost:20128/v1
            </code>
          </span>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------- testimonials -------------------------------- */

function MarqueeRow({ items, direction }: { items: Testimonial[]; direction: "left" | "right" }) {
  return (
    <div className="overflow-hidden mask-fade-x">
      <div
        className={`flex w-max gap-5 ${direction === "left" ? "animate-marqueeLeft" : "animate-marqueeRight"}`}
      >
        {[...items, ...items].map((t, i) => (
          <TestimonialCard key={`${t.handle}-${i}`} t={t} />
        ))}
      </div>
    </div>
  );
}

function Testimonials() {
  return (
    <section id="social-proof" className="relative overflow-hidden py-24">
      <div className="mx-auto mb-14 max-w-[1280px] px-6">
        <SectionHeading
          plain="What Developers"
          gradient="Say"
          sub="Real developers. Real workflows. Zero rate limits."
        />
      </div>
      <div className="flex flex-col gap-5" data-reveal>
        <MarqueeRow items={testimonialsRow1} direction="left" />
        <MarqueeRow items={testimonialsRow2} direction="right" />
      </div>
    </section>
  );
}

/* --------------------------------- final CTA ---------------------------------- */

function FinalCta() {
  return (
    <section className="relative overflow-hidden px-6 py-32">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-500/5 to-transparent" />
      <div className="relative z-10 mx-auto max-w-3xl text-center" data-reveal>
        <h2 className="mb-6 text-4xl font-black text-textMain sm:text-5xl">
          Stop Wasting Your AI Subscriptions
        </h2>
        <div className="mx-auto mb-8 max-w-2xl text-left">
          {[
            "Subscription quota expires unused every month",
            "Rate limits cut your coding session mid-flow",
            "Manually switching between providers wastes time",
          ].map((t) => (
            <div key={t} className="mb-4 flex items-start gap-3">
              <span className="text-2xl leading-none text-brand-500">✓</span>
              <p className="m-0 text-lg leading-relaxed text-textMain/85">
                <strong className="text-textMain">{t}</strong>
              </p>
            </div>
          ))}
        </div>
        <div className="mb-8 inline-block rounded-2xl border-2 border-brand-500 bg-surface px-10 py-6 shadow-warm">
          <div className="mb-3 text-xl font-bold text-textMain">KHS.ROUTER AI solves this</div>
          <div className="flex flex-col gap-2 text-left">
            <div className="text-base text-textMain/85">
              ✅ <strong>Track quota</strong> in real time, use it before reset
            </div>
            <div className="text-base text-textMain/85">
              ✅ <strong>Auto fallback</strong> to cheap or free when quota runs out
            </div>
            <div className="text-base text-textMain/85">
              ✅ <strong>Zero downtime</strong> with smart 3-tier routing
            </div>
          </div>
        </div>
        <div className="mb-10 flex flex-wrap items-center justify-center gap-6 text-sm text-mutedLr">
          {["FREE tier available", "No credit card", "Open source · MIT"].map((t) => (
            <div key={t} className="flex items-center gap-2">
              <span className="text-success">✓</span>
              <span>{t}</span>
            </div>
          ))}
        </div>
        <a
          href="#get-started"
          className="inline-flex h-14 animate-ctaGlow items-center justify-center gap-2 rounded-xl bg-brand-500 px-10 text-lg font-semibold text-white no-underline shadow-glow transition-all duration-200 hover:bg-brand-600"
        >
          Get Started Free
        </a>
      </div>
    </section>
  );
}

/* ----------------------------------- footer ----------------------------------- */

function Footer() {
  return (
    <footer className="border-t border-bord bg-bg/60 px-6 pb-8 pt-16">
      <div className="mx-auto max-w-[1280px]">
        <div className="mb-12 grid gap-10 md:grid-cols-4">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand-500">
                <span className="material-symbols-outlined text-base text-white">hub</span>
              </div>
              <h3 className="m-0 text-lg font-bold text-textMain">KHS.ROUTER AI</h3>
            </div>
            <p className="m-0 max-w-xs text-sm leading-relaxed text-mutedLr">
              60+ AI providers · 9 service kinds · 3-tier smart fallback.
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <h4 className="m-0 text-sm font-bold text-textMain">Providers</h4>
            <div className="flex flex-col">
              <span className="text-xs font-semibold uppercase tracking-wider text-mutedLr">
                Subscription
              </span>
              <span className="text-sm text-mutedLr">Claude · Codex · Gemini</span>
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-semibold uppercase tracking-wider text-mutedLr">
                Cheap
              </span>
              <span className="text-sm text-mutedLr">GLM · MiniMax · Kimi</span>
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-semibold uppercase tracking-wider text-brand-500">
                FREE
              </span>
              <span className="text-sm text-mutedLr">iFlow · Qwen · Kiro</span>
            </div>
          </div>
          <div className="flex flex-col gap-3">
            <h4 className="m-0 text-sm font-bold text-textMain">Resources</h4>
            {[
              { label: "Quick Start", href: `${GITHUB_URL}#quick-start` },
              { label: "Setup Guide", href: `${GITHUB_URL}#setup-guide` },
              { label: "All Models", href: `${GITHUB_URL}#all-models` },
            ].map((l) => (
              <a
                key={l.label}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-mutedLr no-underline transition-colors hover:text-brand-500"
              >
                {l.label}
              </a>
            ))}
          </div>
          <div className="flex flex-col gap-3">
            <h4 className="m-0 text-sm font-bold text-textMain">Legal</h4>
            {[
              { label: "MIT License", href: `${GITHUB_URL}/blob/main/LICENSE` },
              { label: "GitHub", href: GITHUB_URL },
            ].map((l) => (
              <a
                key={l.label}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-mutedLr no-underline transition-colors hover:text-brand-500"
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>
        <div className="flex flex-col items-center gap-4 border-t border-bord pt-8 md:flex-row md:justify-between">
          <div className="flex flex-wrap justify-center gap-6">
            {[
              { icon: "speed", label: "Smart Routing" },
              { icon: "savings", label: "Cost Optimized" },
              { icon: "shield", label: "Always Available" },
            ].map((i) => (
              <div key={i.label} className="flex items-center gap-2">
                <span className="material-symbols-outlined text-sm text-mutedLr">{i.icon}</span>
                <span className="text-[13px] text-mutedLr">{i.label}</span>
              </div>
            ))}
          </div>
          <p className="m-0 text-sm text-subtle">© 2026 KHS.ROUTER AI. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export { Services, HowItWorks, Providers, Tools, Features, Savings, Pricing, GetStarted, Testimonials, FinalCta, Footer };
