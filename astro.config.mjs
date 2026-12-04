// @ts-check
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { defineConfig } from "astro/config";

import tailwindcss from "@tailwindcss/vite";

import sitemap from "@astrojs/sitemap";

const themeInit = readFileSync(new URL("./src/scripts/theme-init.js", import.meta.url));
const themeInitHash = `sha256-${createHash("sha256").update(themeInit).digest("base64")}`;

export default defineConfig({
  site: "https://ckt.fyi",

  vite: {
    plugins: [tailwindcss()],
  },

  integrations: [sitemap()],

  security: {
    csp: {
      directives: [
        "default-src 'self'",
        "img-src 'self' data:",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self'",
      ],
      scriptDirective: {
        hashes: [themeInitHash],
      },
    },
  },
});
