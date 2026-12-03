import { paywayLink } from "./links";

export interface ProviderItem {
  name: string;
  img: string;
  desc?: string;
}

export const freeProviders: ProviderItem[] = [
  { name: "Kiro AI", img: "/providers/kiro.png" },
  { name: "iFlow", img: "/providers/iflow.png" },
  { name: "Qwen", img: "/providers/qwen.png" },
  { name: "OpenCode Free", img: "/providers/opencode.png" },
  { name: "OpenRouter", img: "/providers/openrouter.png" },
  { name: "NVIDIA NIM", img: "/providers/nvidia.png" },
  { name: "Gemini", img: "/providers/gemini.png" },
  { name: "Cloudflare AI", img: "/providers/cloudflare-ai.png" },
];

export const subscriptionProviders: ProviderItem[] = [
  { name: "Claude Code", img: "/providers/claude.png" },
  { name: "OpenAI Codex", img: "/providers/codex.png" },
  { name: "GitHub Copilot", img: "/providers/copilot.png" },
  { name: "Cursor IDE", img: "/providers/cursor.png" },
  { name: "Kilo Code", img: "/providers/kilocode.png" },
  { name: "Cline", img: "/providers/cline.png" },
];

export const apiKeyProviders: ProviderItem[] = [
  { name: "GLM Coding", img: "/providers/glm.png" },
  { name: "Kimi", img: "/providers/kimi.png" },
  { name: "MiniMax", img: "/providers/minimax.png" },
  { name: "OpenAI", img: "/providers/openai.png" },
  { name: "Anthropic", img: "/providers/anthropic.png" },
  { name: "DeepSeek", img: "/providers/deepseek.png" },
  { name: "Groq", img: "/providers/groq.png" },
  { name: "xAI Grok", img: "/providers/xai.png" },
  { name: "Mistral", img: "/providers/mistral.png" },
  { name: "Azure OpenAI", img: "/providers/azure.png" },
];

export const cliTools: ProviderItem[] = [
  { name: "Claude Code", img: "/providers/claude.png", desc: "Anthropic Claude CLI" },
  { name: "OpenAI Codex", img: "/providers/codex.png", desc: "OpenAI Codex CLI" },
  { name: "OpenClaw", img: "/providers/openclaw.png", desc: "Open Claw assistant" },
  { name: "Cursor", img: "/providers/cursor.png", desc: "AI code editor" },
  { name: "Cline", img: "/providers/cline.png", desc: "AI coding assistant" },
  { name: "Kilo Code", img: "/providers/kilocode.png", desc: "Kilo Code AI" },
  { name: "Roo", img: "/providers/roo.png", desc: "Roo AI" },
  { name: "Continue", img: "/providers/continue.png", desc: "Continue AI" },
  { name: "Factory Droid", img: "/providers/droid.png", desc: "Factory AI" },
  { name: "Hermes Agent", img: "/providers/hermes.png", desc: "Self-improving agent" },
];

export const mitmTools: ProviderItem[] = [
  { name: "Antigravity", img: "/providers/antigravity.png", desc: "Google Antigravity IDE" },
  { name: "GitHub Copilot", img: "/providers/copilot.png", desc: "VS Code Copilot intercept" },
  { name: "Kiro IDE", img: "/providers/kiro.png", desc: "AWS Kiro IDE intercept" },
];

export interface ServiceKind {
  icon: string;
  title: string;
  desc: string;
}

export const serviceKinds: ServiceKind[] = [
  {
    icon: "chat",
    title: "Chat / LLM",
    desc: "OpenAI-compatible chat completions across 60+ providers.",
  },
  {
    icon: "data_array",
    title: "Embeddings",
    desc: "Voyage, Jina, OpenAI, Cohere, Mistral, NVIDIA, Together, Fireworks.",
  },
  {
    icon: "record_voice_over",
    title: "Text-to-Speech",
    desc: "ElevenLabs, Deepgram, Inworld, AWS Polly, Google/Edge TTS, OpenAI.",
  },
  {
    icon: "mic",
    title: "Speech-to-Text",
    desc: "Deepgram, AssemblyAI, OpenAI Whisper, Qwen STT.",
  },
  {
    icon: "brush",
    title: "Image Generation",
    desc: "Fal, Stability, BFL Flux, Recraft, OpenAI, Gemini, MiniMax.",
  },
  {
    icon: "image_search",
    title: "Vision / Image-to-Text",
    desc: "OpenAI, Gemini, Anthropic, Groq, xAI, Mistral, HuggingFace.",
  },
  {
    icon: "movie",
    title: "Video Generation",
    desc: "Runway ML, Topaz.",
  },
  {
    icon: "travel_explore",
    title: "Web Search",
    desc: "Tavily, Brave, Serper, Exa, Linkup, Perplexity, Google PSE, SearchAPI.",
  },
  {
    icon: "language",
    title: "Web Fetch",
    desc: "Tavily, Exa, Firecrawl, Jina Reader.",
  },
];

export interface Feature {
  icon: string;
  title: string;
  desc: string;
  color: string;
}

export const features: Feature[] = [
  {
    icon: "alt_route",
    title: "Smart Combos",
    desc: "Chain providers into one virtual provider with sticky round-robin and automatic fallback.",
    color: "#E56A4A",
  },
  {
    icon: "monitoring",
    title: "Real-time Quota",
    desc: "Live token tracking, reset countdown, cost estimation per provider.",
    color: "#a855f7",
  },
  {
    icon: "translate",
    title: "Format Translator",
    desc: "Convert between OpenAI / Anthropic / Gemini formats — any tool with any provider.",
    color: "#3b82f6",
  },
  {
    icon: "group",
    title: "Multi-Account",
    desc: "Multiple accounts per provider, round-robin load balancing, automatic failover.",
    color: "#22c55e",
  },
  {
    icon: "cloud_sync",
    title: "Cloud Sync + Tunnel",
    desc: "Cloudflare edge tunnel — use your router from anywhere, 300+ global locations.",
    color: "#0ea5e9",
  },
  {
    icon: "vpn_lock",
    title: "Proxy Pools",
    desc: "Vercel relay, outbound proxy, rotate IPs for region-restricted providers.",
    color: "#ec4899",
  },
  {
    icon: "shield",
    title: "MITM Bridge",
    desc: "Intercept Antigravity / Copilot / Kiro IDE traffic — use IDE subscriptions with any backend.",
    color: "#0EA5E9",
  },
  {
    icon: "api",
    title: "OpenAI-Compatible",
    desc: "One endpoint speaks chat, embeddings, TTS, STT, image, video, search and fetch.",
    color: "#f59e0b",
  },
  {
    icon: "dashboard",
    title: "Visual Dashboard",
    desc: "Manage providers, keys, combos and usage from a clean local UI.",
    color: "#22d3ee",
  },
];

export interface Testimonial {
  quote: string;
  handle: string;
  role: string;
}

export const testimonialsRow1: Testimonial[] = [
  {
    quote: "Finally no more rate-limit errors at 2am. KHS.ROUTER AI auto-switches to a free tier.",
    handle: "@devnull_kai",
    role: "Senior Engineer",
  },
  {
    quote: "Claude Code quota used to expire unused every month. Not anymore.",
    handle: "@priya_codes",
    role: "Full Stack Dev",
  },
  {
    quote: "Two commands and I was set. Endless coding sessions.",
    handle: "@tomasz_w",
    role: "Backend Dev",
  },
  {
    quote: "3-tier fallback is genius. Subscription → cheap → free, zero downtime.",
    handle: "@alex_builds",
    role: "Indie Hacker",
  },
  {
    quote: "Switched from juggling 3 API keys. KHS.ROUTER AI does it all for me.",
    handle: "@sarah_dev",
    role: "Staff Engineer",
  },
  {
    quote: "GLM at $0.60/1M as backup? I’m paying almost nothing now.",
    handle: "@minh_le_dev",
    role: "Freelancer",
  },
  {
    quote: "Cursor, Cline, Claude Desktop — point to localhost:20128 and done.",
    handle: "@rustam_dev",
    role: "DevOps",
  },
  {
    quote: "Open source, no lock-in, runs locally. Exactly what I needed.",
    handle: "@chen_xi_dev",
    role: "ML Engineer",
  },
];

export const testimonialsRow2: Testimonial[] = [
  {
    quote: "Free Gemini CLI + Claude Code = unlimited coding.",
    handle: "@marco_codes",
    role: "Startup Founder",
  },
  {
    quote: "The quota dashboard is incredibly satisfying to watch.",
    handle: "@anya_k",
    role: "Frontend Dev",
  },
  {
    quote: "My team had 3 AI subscriptions. KHS.ROUTER AI pools them all.",
    handle: "@james_t",
    role: "Tech Lead",
  },
  {
    quote: "iFlow as an emergency fallback means I literally never stop.",
    handle: "@nguyen_dev",
    role: "Solo Dev",
  },
  {
    quote: "Install once, forget rate limits forever.",
    handle: "@fatima_b",
    role: "Platform Eng",
  },
  {
    quote: "MiniMax M2.7 at $0.20/1M is insane. KHS.ROUTER AI routes to it automatically.",
    handle: "@lars_e",
    role: "OSS Dev",
  },
  {
    quote: "Quota countdown + auto-switch should be in every AI tool.",
    handle: "@diana_m",
    role: "Principal Eng",
  },
  {
    quote: "npm install -g khs.router and you’re done. Incredibly simple.",
    handle: "@kenji_s",
    role: "Software Architect",
  },
];

export interface PricingPlan {
  name: string;
  price: string;
  period: string;
  tagline: string;
  features: string[];
  cta: { label: string; href: string; external?: boolean };
  /** Optional yearly billing: 12 months for the price of 10 (2 months free). */
  yearly?: { price: string; cta: { label: string; href: string; external?: boolean } };
  highlighted?: boolean;
  badge?: string;
}

export const pricingPlans: PricingPlan[] = [
  {
    name: "Free",
    price: "$0",
    period: "/ month",
    tagline: "Self-hosted, forever free.",
    features: [
      "All 60+ providers, self-hosted",
      "9 service kinds, one endpoint",
      "Smart 3-tier fallback",
      "RTK & Caveman token saver",
      "Community support",
    ],
    cta: { label: "Start Free", href: "#get-started" },
  },
  {
    name: "Pro",
    price: "$9",
    period: "/ month",
    tagline: "Cloud sync, tunnel & priority help.",
    features: [
      "Everything in Free",
      "Cloud Sync + Tunnel (300+ edge locations)",
      "Real-time quota dashboard",
      "Multi-account load balancing",
      "Email support",
    ],
    cta: { label: "Get Pro · Pay with PayWay", href: paywayLink(9), external: true },
    yearly: {
      price: "$90",
      cta: { label: "Get Pro · Pay with PayWay", href: paywayLink(90), external: true },
    },
    highlighted: true,
    badge: "MOST POPULAR",
  },
  {
    name: "Team",
    price: "$29",
    period: "/ month",
    tagline: "Shared quotas for the whole squad.",
    features: [
      "Everything in Pro",
      "Up to 5 developer seats",
      "Shared combos & team quotas",
      "Proxy pools & region routing",
      "Priority support",
    ],
    cta: { label: "Get Team · Pay with PayWay", href: paywayLink(29), external: true },
    yearly: {
      price: "$290",
      cta: { label: "Get Team · Pay with PayWay", href: paywayLink(290), external: true },
    },
  },
];
