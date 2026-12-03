import { defineConfig } from "cf/config";
export default defineConfig({
  worker: {
    name: "caltrianappapp",
    compatibilityDate: "2026-12-03",
    assets: { notFoundHandling: "404-page" },
  },
});
