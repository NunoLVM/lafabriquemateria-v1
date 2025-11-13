// @ts-check
import { defineConfig } from "astro/config";
import node from "@astrojs/node";

import vercel from "@astrojs/vercel";

export default defineConfig({
  output: "server", // <- importante
  adapter: vercel(),
});