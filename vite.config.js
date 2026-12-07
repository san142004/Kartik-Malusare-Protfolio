import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

function preloadCriticalFonts() {
  const criticalFonts = [
    "inter-latin-400-normal-",
    "manrope-latin-700-normal-",
  ];

  let base = "/";

  return {
    name: "preload-critical-local-fonts",
    enforce: "post",
    apply: "build",

    configResolved(config) {
      base = config.base;
    },

    generateBundle(_options, bundle) {
      const html = bundle["index.html"];

      if (!html || typeof html.source !== "string") {
        this.error("Could not inject local font preloads into index.html.");
      }

      const fontFiles = Object.keys(bundle).filter(
        (file) =>
          file.endsWith(".woff2") &&
          criticalFonts.some((font) => file.split("/").pop().startsWith(font)),
      );

      if (fontFiles.length !== criticalFonts.length) {
        this.error(
          `Expected ${criticalFonts.length} critical WOFF2 fonts, found ${fontFiles.length}.`,
        );
      }

      const preloads = fontFiles
        .map(
          (file) =>
            `<link rel="preload" href="${base}${file}" as="font" type="font/woff2" crossorigin />`,
        )
        .join("");

      html.source = html.source.replace("</head>", `${preloads}</head>`);
    },
  };
}

export default defineConfig({
  base: "/Kartik-Malusare-Protfolio/",

  plugins: [react(), tailwindcss(), preloadCriticalFonts()],

  test: {
    environment: "jsdom",
    setupFiles: "./src/tests/setup.js",
    globals: true,
    exclude: ["tests/e2e/**", "node_modules/**", "dist/**"],
  },
});
