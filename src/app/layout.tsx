import type { Metadata, Viewport } from "next";
import "./globals.css";

/** Set NEXT_PUBLIC_SITE_URL in production (e.g. https://khs.router); localhost is the dev fallback. */
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
const ogImage = "/og-khs-router.png";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "KHS.ROUTER AI — One Router. 60+ AI Providers. Zero Downtime.",
  description:
    "Connect every CLI/IDE to all major AI providers through one OpenAI-compatible endpoint. Smart 3-tier fallback, RTK & Caveman token savings, 9 service kinds.",
  keywords: [
    "KHS.ROUTER AI",
    "AI router",
    "OpenAI-compatible",
    "Claude Code",
    "Codex",
    "Cursor",
    "Cline",
    "LLM gateway",
    "3-tier fallback",
  ],
  icons: {
    icon: "/favicon.svg",
    apple: "/apple-icon.png",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "KHS.ROUTER AI",
    title: "KHS.ROUTER AI — One Router. 60+ AI Providers. Zero Downtime.",
    description:
      "Connect every CLI/IDE to all major AI providers through one OpenAI-compatible endpoint. Smart 3-tier fallback, RTK & Caveman token savings, 9 service kinds.",
    images: [
      {
        url: ogImage,
        width: 1200,
        height: 630,
        alt: "KHS.ROUTER AI — One Router. 60+ AI Providers. Zero Downtime.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "KHS.ROUTER AI — One Router. 60+ AI Providers. Zero Downtime.",
    description:
      "Connect every CLI/IDE to all major AI providers through one OpenAI-compatible endpoint. Smart 3-tier fallback, RTK & Caveman token savings, 9 service kinds.",
    images: [ogImage],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fcfbf9" },
    { media: "(prefers-color-scheme: dark)", color: "#1a1a1a" },
  ],
};

const themeInitScript = `
(function () {
  try {
    var stored = localStorage.getItem("theme");
    if (stored === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
