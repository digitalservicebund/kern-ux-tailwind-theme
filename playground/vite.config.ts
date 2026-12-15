import tailwindcss from "@tailwindcss/vite";
import { defineConfig, type Plugin } from "vite";

import { extractTokensFromKERNVariables } from "../lib/extract.ts";
import { generateTailwindTheme } from "../lib/generate.ts";

/**
 * Replaces `@import "@digitalservice/kern-ux-tailwind-theme/dist/theme.css";`
 * with the generated theme, removing the need to manually run `npm run build`
 * before using the playground.
 */
function themeBuildPlugin(): Plugin {
  const importRegex =
    /@import\s+["']@digitalservicebund\/kern-ux-tailwind-theme\/dist\/theme\.css["']\s*(?:layer\(theme\)\s*)?;/;

  return {
    name: "@digitalservicebund/kern-ux-tailwind-theme/playground-theme-build",
    enforce: "pre",
    transform: {
      filter: {
        id: /\.css(?:$|\?)/,
        code: importRegex,
      },
      async handler(code) {
        const { tokens } = await extractTokensFromKERNVariables();
        return code.replace(importRegex, () => generateTailwindTheme(tokens));
      },
    },
  };
}

export default defineConfig(() => ({
  plugins: [themeBuildPlugin(), tailwindcss()],
}));
