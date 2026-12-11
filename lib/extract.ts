import type { PathLike } from "node:fs";
import { readFile, type FileHandle } from "node:fs/promises";

import postcss from "postcss";

import {
  kernTokenCategories,
  kernVariablePatternsByTokenCategory,
  shouldKERNVariableBeIgnored,
  type KERNTokensByCategory,
} from "./tokens.ts";

function defaultSource() {
  return new URL(import.meta.resolve("@kern-ux/native/dist/kern.css"));
}

const scannedRuleSelectors = [":root", ".kern-layer.kern-level-0"];
const kernVariablePrefix = "--kern";

/**
 * Reads the KERN CSS file and extracts all design tokens from it. If no
 * file is specified, the CSS file is looked up in the `@kern-ux-native`
 * package using Node.js' usual module resolution rules.
 */
export async function extractTokensFromKERNVariables(source?: PathLike | FileHandle): Promise<{
  tokens: KERNTokensByCategory;
  ignoredVariables: Set<string>;
  unknownVariables: Set<string>;
}> {
  source ??= defaultSource();
  const root = postcss.parse(await readFile(source, "utf8"));

  const tokens: KERNTokensByCategory = {
    baselineTopPaddings: [],
    baselineBottomPaddings: [],
    borderRadiuses: [],
    borderWidths: [],
    colors: [],
    dimensions: [],
    fontFamilies: [],
    fontSizes: [],
    fontWeights: [],
    lineHeights: [],
    otherMetrics: [],
    sizes: [],
    shadowElevations: [],
    spacings: [],
    typographyWidths: [],
  };

  const seenVariables = new Set<string>();
  const ignoredVariables = new Set<string>();
  const unknownVariables = new Set<string>();

  walkKERNVariableDeclarations(root, (decl) => {
    const variableName = decl.prop;

    if (seenVariables.has(variableName)) {
      return;
    } else if (shouldKERNVariableBeIgnored(variableName)) {
      ignoredVariables.add(variableName);
      return;
    }

    seenVariables.add(variableName);

    for (const category of kernTokenCategories) {
      const variablePattern = kernVariablePatternsByTokenCategory[category];
      const match = variablePattern?.exec(variableName);
      if (match) {
        tokens[category].push({
          label: match[1] ?? "",
          cssVariableName: variableName,
        });
        return;
      }
    }

    unknownVariables.add(variableName);
  });

  return {
    tokens,
    ignoredVariables,
    unknownVariables,
  };
}

function walkKERNVariableDeclarations(
  root: postcss.Root,
  callback: (node: postcss.Declaration) => void,
) {
  root.walkRules((rule) => {
    if (rule.selectors.some((s) => scannedRuleSelectors.includes(s))) {
      rule.each((node) => {
        if (node.type === "decl" && node.prop.startsWith(kernVariablePrefix)) {
          callback(node);
        }
      });
    }
  });
}
