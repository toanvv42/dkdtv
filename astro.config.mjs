import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

const productionSite = "https://toanvv42.github.io";

export default defineConfig({
  site: productionSite,
  base: "/dkdtv",
  integrations: [sitemap()],
  output: "static"
});
