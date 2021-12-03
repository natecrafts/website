import { readFileSync } from "node:fs";
import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://" + readFileSync("static/CNAME", "utf8").trim(),
  srcDir: "./app",
  publicDir: "./static",
  trailingSlash: "always",
  integrations: [react(), mdx(), sitemap({ filter: (url) => !url.endsWith("/page/1/") })],
  markdown: {
    shikiConfig: {
      themes: { light: "catppuccin-latte", dark: "catppuccin-frappe" },
      defaultColor: false,
      wrap: true,
      transformers: [
        {
          // Retain the filename labels from existing Markdown fences.
          pre(node) {
            const file = /(?:file|filename|title)="([^"]+)"/.exec(this.options.meta?.__raw ?? "");
            if (file) node.properties["data-filename"] = file[1];
            this.addClassToHast(node, "highlight");
          },
        },
      ],
    },
  },
});
