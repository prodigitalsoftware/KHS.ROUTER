import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "KHS.ROUTER AI — One Router. 60+ AI Providers. Zero Downtime.",
    short_name: "KHS.ROUTER AI",
    description:
      "Connect every CLI/IDE to all major AI providers through one OpenAI-compatible endpoint. Smart 3-tier fallback, RTK & Caveman token savings, 9 service kinds.",
    start_url: "/",
    display: "standalone",
    background_color: "#fcfbf9",
    theme_color: "#e56a4a",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
