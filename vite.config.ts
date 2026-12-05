import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";

function seoMetaPlugin(): Plugin {
  return {
    name: "medcall-seo-meta",
    transformIndexHtml(html) {
      const siteUrl = (process.env.VITE_SITE_URL ?? "").trim().replace(/\/+$/, "");
      if (!siteUrl) return html;

      return html
        .replaceAll("./assets/img/og-medcall.jpg", `${siteUrl}/assets/img/og-medcall.jpg`)
        .replace(
          "</head>",
          `  <link rel="canonical" href="${siteUrl}/" />\n    <meta property="og:url" content="${siteUrl}/" />\n  </head>`,
        );
    },
  };
}

export default defineConfig({
  base: process.env.VITE_BASE ?? "/",
  plugins: [react(), seoMetaPlugin()],
  build: {
    outDir: "dist",
    sourcemap: false,
  },
});
