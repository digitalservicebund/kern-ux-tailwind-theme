import postcss from "postcss";

import { kernBreakpoints } from "./breakpoints.ts";
import type { KERNToken, KERNTokenCategory, KERNTokensByCategory } from "./tokens.ts";

export const themeVariableNamesByTokenCategory: Record<
  KERNTokenCategory,
  (token: KERNToken) => string[]
> = {
  baselineBottomPaddings: ({ label }) => [`--spacing-kern-baseline-${label}-padding-bottom`],
  baselineTopPaddings: ({ label }) => [`--spacing-kern-baseline-${label}-padding-top`],
  borderRadiuses: ({ label }) => [`--radius-kern-${label}`],
  borderWidths: ({ label }) => [`--border-width-kern-${label}`],
  colors: ({ label }) => [`--color-kern-${label}`],
  dimensions: ({ label }) => [`--spacing-kern-dimension-${label}`],
  fontFamilies: ({ label }) => [`--font-kern-${label}`],
  fontSizes: ({ label }) => [`--text-kern-${label}`],
  fontWeights: ({ label }) => [`--font-weight-kern-${label}`],
  lineHeights: ({ label }) => [`--leading-kern-${label}`, `--text-kern-${label}--line-height`],
  otherMetrics: ({ label }) => [`--spacing-kern-${label}`],
  shadowElevations: ({ label }) => [`--shadow-kern-elevation-${label}`],
  sizes: ({ label }) => [`--spacing-kern-${label}`],
  spacings: ({ label }) => [`--spacing-kern-${label}`, `--spacing-kern-space-${label}`],
  typographyWidths: ({ label }) => [`--spacing-kern-${label}`],
};

export type GenerateOptions = {
  overrideDefaultThemeVariables?: boolean;
};

/**
 * Generates a Tailwind theme using the previously extracted KERN tokens.
 *
 * The theme is additive - it does not replace any of the built-in Tailwind
 * theme variables, but only introduces new ones, always with the "kern-"
 * prefix (e.g., `--spacing-kern-default`).
 */
export function generateTailwindTheme(
  tokens: KERNTokensByCategory,
  { overrideDefaultThemeVariables = false }: GenerateOptions = {},
) {
  const root = postcss.root();

  const theme = postcss.atRule({
    name: "theme",
    // Generate "@theme inline" so that `var()` references are kept in the
    // Tailwind CSS output rather than resolved at build time.
    // See: https://tailwindcss.com/docs/theme#referencing-other-variables
    params: "inline",
  });

  root.append(theme);

  // Colors
  theme.append(postcss.comment({ text: "Colors" }));
  if (overrideDefaultThemeVariables) {
    appendThemeNamespaceReset(theme, "--color");
  }
  appendThemeVariablesForTokens(theme, tokens, "colors");

  // Spacings
  theme.append(postcss.comment({ text: "Spacings" }));
  if (overrideDefaultThemeVariables) {
    appendThemeNamespaceReset(theme, "--spacing");
  }
  appendThemeVariablesForTokens(theme, tokens, "spacings");
  appendThemeVariablesForTokens(theme, tokens, "dimensions");
  appendThemeVariablesForTokens(theme, tokens, "sizes");
  appendThemeVariablesForTokens(theme, tokens, "baselineTopPaddings");
  appendThemeVariablesForTokens(theme, tokens, "baselineBottomPaddings");
  appendThemeVariablesForTokens(theme, tokens, "typographyWidths");
  appendThemeVariablesForTokens(theme, tokens, "otherMetrics");

  // Font Families
  theme.append(postcss.comment({ text: "Font Families" }));
  if (overrideDefaultThemeVariables) {
    appendThemeNamespaceReset(theme, "--font");
  }
  appendThemeVariablesForTokens(theme, tokens, "fontFamilies");

  // Font Sizes
  theme.append(postcss.comment({ text: "Font Sizes" }));
  if (overrideDefaultThemeVariables) {
    appendThemeNamespaceReset(theme, "--text");
  }
  appendThemeVariablesForTokens(theme, tokens, "fontSizes");

  // Font Weights
  theme.append(postcss.comment({ text: "Font Weights" }));
  if (overrideDefaultThemeVariables) {
    appendThemeNamespaceReset(theme, "--font-weight");
  }
  appendThemeVariablesForTokens(theme, tokens, "fontWeights");

  // Line Heights
  theme.append(postcss.comment({ text: "Line Heights" }));
  if (overrideDefaultThemeVariables) {
    appendThemeNamespaceReset(theme, "--leading");
  }
  appendThemeVariablesForTokens(theme, tokens, "lineHeights");

  // Border Radiuses
  theme.append(postcss.comment({ text: "Border Radiuses" }));
  if (overrideDefaultThemeVariables) {
    appendThemeNamespaceReset(theme, "--radius");
  }
  appendThemeVariablesForTokens(theme, tokens, "borderRadiuses");

  // Border Widths
  theme.append(postcss.comment({ text: "Border Widths" }));
  if (overrideDefaultThemeVariables) {
    appendThemeNamespaceReset(theme, "--border-width");
  }
  appendThemeVariablesForTokens(theme, tokens, "borderWidths");

  // Shadows
  theme.append(postcss.comment({ text: "Shadows" }));
  if (overrideDefaultThemeVariables) {
    appendThemeNamespaceReset(theme, "--shadow");
  }
  appendThemeVariablesForTokens(theme, tokens, "shadowElevations");

  // Breakpoints
  theme.append(postcss.comment({ text: "Breakpoints" }));
  if (overrideDefaultThemeVariables) {
    appendThemeNamespaceReset(theme, "--breakpoint");
  }
  appendThemeVariablesForBreakpoints(theme);

  return root.toString();
}

function appendThemeVariable(theme: postcss.Container, name: string, value: string) {
  theme.append(postcss.decl({ prop: name, value }));
}

function appendThemeVariablesForTokens(
  theme: postcss.Container,
  tokens: KERNTokensByCategory,
  category: KERNTokenCategory,
) {
  const variableNamesFunction = themeVariableNamesByTokenCategory[category];
  for (const token of tokens[category]) {
    for (const variableName of variableNamesFunction(token)) {
      const value = `var(${token.cssVariableName})`;
      appendThemeVariable(theme, variableName, value);
    }
  }
}

function appendThemeVariablesForBreakpoints(theme: postcss.Container) {
  for (const [name, value] of Object.entries(kernBreakpoints)) {
    appendThemeVariable(theme, `--breakpoint-kern-${name}`, value);
  }
}

function appendThemeNamespaceReset(theme: postcss.Container, namespace: string) {
  appendThemeVariable(theme, `${namespace}-*`, "initial");
}
