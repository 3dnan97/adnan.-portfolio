// @ts-check
import { defineConfig, fontProviders } from "astro/config";

import react from "@astrojs/react";

// https://astro.build/config
export default defineConfig({
  // Production URL — enables canonical + absolute hreflang links. Update if you move to a custom domain.
  site: "https://adnanalkhlaki.netlify.app",
  integrations: [react()],

  // Fonts are downloaded at build time and served from this site (no Google CDN → GDPR-friendly + faster).
  fonts: [
    {
      provider: fontProviders.google(),
      name: "Cormorant Garamond",
      cssVariable: "--font-display",
      weights: [400, 500, 600],
      styles: ["normal", "italic"],
      fallbacks: ["Georgia", "serif"],
    },
    {
      provider: fontProviders.google(),
      name: "Instrument Sans",
      cssVariable: "--font-sans",
      weights: ["400 700"],
      styles: ["normal"],
      fallbacks: ["system-ui", "sans-serif"],
    },
    {
      provider: fontProviders.google(),
      name: "JetBrains Mono",
      cssVariable: "--font-mono",
      weights: [400, 500],
      styles: ["normal"],
      fallbacks: ["ui-monospace", "monospace"],
    },
    {
      provider: fontProviders.google(),
      name: "IBM Plex Sans Arabic",
      cssVariable: "--font-arabic",
      weights: [300, 400, 500, 600],
      styles: ["normal"],
      subsets: ["arabic"],
      fallbacks: ["Tahoma", "sans-serif"],
    },
  ],
});
