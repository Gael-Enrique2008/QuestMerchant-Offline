// @ts-check
import { defineConfig } from "astro/config"
import react from "@astrojs/react"
import netlify from "@astrojs/netlify"
import tailwindcss from "@tailwindcss/vite"
import { AstroPWAIntegration } from "@vite-pwa/astro"
import { DEFAULT_LOCALE, LOCALES } from "./src/lib/locales.mjs"

export default defineConfig({
  output: "server",
      site: process.env.PUBLIC_SITE_URL || process.env.URL || undefined,
      i18n: {
        defaultLocale: DEFAULT_LOCALE,
        locales: [...LOCALES],
        routing: { prefixDefaultLocale: false }
      },
  integrations: [
    react(),
    AstroPWAIntegration({
      manifest: {
        id: "/",
        name: "Quest Merchant",
        short_name: "Quest",
        lang: "es-MX",
        start_url: "/",
        scope: "/",
        display: "standalone",
        theme_color: "#30435f", // --text
        background_color: "#e9f0f9", // --bg
        icons: [
          { src: "/icons/quest-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
          { src: "/icons/quest-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
          { src: "/icons/quest-maskable.png", sizes: "512x512", type: "image/png", purpose: "maskable" }
        ]
      },
      strategies: "build-sw",
      filename: "sw.js",
      injectRegister: false,
      buildSW: {
        swSrc: "src/sw.js",
        globPatterns: [
          "index.html",
          "offline-product/index.html",
          "offline.html",
          "offline/index.html",
          "_astro/**/*.{css,js,woff2}",
          "icons/*.png",
          "images/*",
          "avatars/*",
          "favicon.{svg,ico}"
        ],
        manifestTransforms: [async (entries) => ({
          manifest: entries.map((entry) => entry.url === "index.html" ? { ...entry, url: "/" } : entry),
          warnings: []
        })]
      }
    })
  ],
  adapter: netlify({
    devFeatures: {
      environmentVariables: false,
      images: true,
      edgeFunctions: false
    }
  }),
  vite: { plugins: [tailwindcss()] }
})
