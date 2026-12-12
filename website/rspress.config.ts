import { defineConfig } from "@rspress/core";
import path from "node:path";

const SITE_ORIGIN = "https://muse-player.pages.dev";

// Cloudflare Web Analytics is cookie-free and off unless the token is present at build time.
const ANALYTICS_TOKEN = process.env.CF_ANALYTICS_TOKEN;

const head: [string, Record<string, string>][] = [
  [
    "meta",
    { content: "website", property: "og:type" },
  ],
  [
    "meta",
    { content: SITE_ORIGIN, property: "og:url" },
  ],
  [
    "meta",
    { content: "Muse Player", property: "og:site_name" },
  ],
  [
    "meta",
    { content: `${SITE_ORIGIN}/og-image.png`, property: "og:image" },
  ],
  [
    "meta",
    { content: "1200", property: "og:image:width" },
  ],
  [
    "meta",
    { content: "630", property: "og:image:height" },
  ],
  [
    "meta",
    { content: "summary_large_image", name: "twitter:card" },
  ],
  [
    "meta",
    { content: `${SITE_ORIGIN}/og-image.png`, name: "twitter:image" },
  ],
  [
    "meta",
    { content: "#f7f2e7", name: "theme-color" },
  ],
];

if (ANALYTICS_TOKEN) {
  head.push([
    "script",
    {
      "data-cf-beacon": JSON.stringify({ token: ANALYTICS_TOKEN }),
      "defer": "true",
      "src": "https://static.cloudflareinsights.com/beacon.min.js",
    },
  ]);
}

export default defineConfig({
  description: "MXL/MusicXML score rendering and playback with React hooks.",
  globalStyles: path.join(__dirname, "theme/styles/global.css"),
  head,
  icon: "/muse-icon.svg",
  lang: "en",
  locales: [
    {
      description: "MXL/MusicXML score rendering and playback with React hooks.",
      label: "English",
      lang: "en",
      title: "Muse Player",
    },
    {
      description: "基于 React Hooks 的 MXL/MusicXML 乐谱渲染与回放。",
      label: "简体中文",
      lang: "zh",
      title: "Muse Player",
    },
  ],
  logo: {
    dark: "/muse-logo-dark.svg",
    light: "/muse-logo-light.svg",
  },
  root: path.join(__dirname, "docs"),
  themeConfig: {
    socialLinks: [
      {
        content: "https://github.com/muse-player/muse-player",
        icon: "github",
        mode: "link",
      },
    ],
  },
  title: "Muse Player",
});
