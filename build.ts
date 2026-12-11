import * as fs from "node:fs/promises";
import path from "node:path";

import { extractTokensFromKERNVariables } from "./lib/extract.ts";
import { generateTailwindTheme, type GenerateOptions } from "./lib/generate.ts";

const rootDir = import.meta.dirname;
const distDir = path.join(rootDir, "dist");
const filesToCopyToDistDir = ["package.json", "README.md"];

type ThemeVariant = {
  outputPath: string;
  options: GenerateOptions;
};

const themeVariants: ThemeVariant[] = [
  {
    outputPath: path.join(distDir, "theme.css"),
    options: {},
  },
  {
    outputPath: path.join(distDir, "theme.override.css"),
    options: { overrideDefaultThemeVariables: true },
  },
];

// Re-create the output directory
await fs.rm(distDir, { force: true, recursive: true });
await fs.mkdir(distDir, { recursive: true });

// Generate Tailwind theme CSS files
const { tokens } = await extractTokensFromKERNVariables();
for (const { outputPath, options } of themeVariants) {
  const output = generateTailwindTheme(tokens, options);
  await fs.writeFile(outputPath, output.toString(), { encoding: "utf-8" });
}

// Copy other files to include in the distribution
for (const filename of filesToCopyToDistDir) {
  const source = path.join(rootDir, filename);
  const destination = path.join(distDir, filename);
  await fs.cp(source, destination);
}
