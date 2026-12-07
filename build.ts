import * as fs from "node:fs/promises";
import path from "node:path";

import { extractTokensFromKERNVariables } from "./lib/extract.ts";
import { generateTailwindTheme } from "./lib/generate.ts";

const rootDir = import.meta.dirname;
const distDir = path.join(rootDir, "dist");
const cssOutputPath = path.join(distDir, "theme.css");

const filesToCopyToDistDir = ["package.json", "README.md"];
for await (const overridePath of fs.glob("overrides/*.css")) {
  filesToCopyToDistDir.push(overridePath);
}

// Re-create the output directory
await fs.rm(distDir, { force: true, recursive: true });
await fs.mkdir(distDir, { recursive: true });

// Generate Tailwind theme CSS file
const { tokens } = await extractTokensFromKERNVariables();
const output = generateTailwindTheme(tokens);
await fs.writeFile(cssOutputPath, output.toString(), { encoding: "utf-8" });

// Copy other files to include in the distribution
for (const filename of filesToCopyToDistDir) {
  const source = path.join(rootDir, filename);
  const destination = path.join(distDir, filename);
  await fs.cp(source, destination);
}
