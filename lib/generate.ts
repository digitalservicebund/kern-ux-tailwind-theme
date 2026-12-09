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
  lineHeights: ({ label }) => [`--leading-${label}`, `--text-kern-${label}--line-height`],
  otherMetrics: ({ label }) => [`--spacing-kern-${label}`],
  shadowElevations: ({ label }) => [`--shadow-kern-elevation-${label}`],
  sizes: ({ label }) => [`--spacing-kern-${label}`], // TODO
  spacings: ({ label }) => [`--spacing-kern-${label}`, `--spacing-kern-space-${label}`],
  typographyWidths: ({ label }) => [`--spacing-kern-${label}`], // TODO
};

/**
 * Generates a Tailwind theme using the previously extracted KERN tokens.
 *
 * The theme is additive - it does not replace any of the built-in Tailwind
 * theme variables, but only introduces new ones, always with the "kern-"
 * prefix (e.g., `--spacing-kern-default`).
 */
export function generateTailwindTheme(tokens: KERNTokensByCategory) {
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
  appendThemeVariablesForTokens(theme, tokens, "colors");

  // Spacings
  theme.append(postcss.comment({ text: "Spacings" }));
  appendThemeVariablesForTokens(theme, tokens, "spacings");
  appendThemeVariablesForTokens(theme, tokens, "dimensions");
  appendThemeVariablesForTokens(theme, tokens, "sizes");
  appendThemeVariablesForTokens(theme, tokens, "baselineTopPaddings");
  appendThemeVariablesForTokens(theme, tokens, "baselineBottomPaddings");
  appendThemeVariablesForTokens(theme, tokens, "typographyWidths");
  appendThemeVariablesForTokens(theme, tokens, "otherMetrics");

  // Font Families
  theme.append(postcss.comment({ text: "Font Families" }));
  appendThemeVariablesForTokens(theme, tokens, "fontFamilies");

  // Font Sizes
  theme.append(postcss.comment({ text: "Font Sizes" }));
  appendThemeVariablesForTokens(theme, tokens, "fontSizes");

  // Font Weights
  theme.append(postcss.comment({ text: "Font Weights" }));
  appendThemeVariablesForTokens(theme, tokens, "fontWeights");

  // Line Heights
  theme.append(postcss.comment({ text: "Line Heights" }));
  appendThemeVariablesForTokens(theme, tokens, "lineHeights");

  // Border Radiuses
  theme.append(postcss.comment({ text: "Border Radiuses" }));
  appendThemeVariablesForTokens(theme, tokens, "borderRadiuses");

  // Border Widths
  theme.append(postcss.comment({ text: "Border Widths" }));
  appendThemeVariablesForTokens(theme, tokens, "borderWidths");

  // Shadows
  theme.append(postcss.comment({ text: "Shadows" }));
  appendThemeVariablesForTokens(theme, tokens, "shadowElevations");

  // Breakpoints
  theme.append(postcss.comment({ text: "Breakpoints" }));
  appendThemeVariablesForBreakpoints(theme);

  return root.toString();
}

function appendThemeVariablesForTokens(
  theme: postcss.Container,
  tokens: KERNTokensByCategory,
  category: KERNTokenCategory,
) {
  const variableNamesFunction = themeVariableNamesByTokenCategory[category];
  for (const token of tokens[category]) {
    for (const variableName of variableNamesFunction(token)) {
      theme.append(
        postcss.decl({
          prop: variableName,
          value: `var(${token.cssVariableName})`,
        }),
      );
    }
  }
}

function appendThemeVariablesForBreakpoints(theme: postcss.Container) {
  for (const [name, value] of Object.entries(kernBreakpoints)) {
    theme.append(
      postcss.decl({
        prop: `--breakpoint-kern-${name}`,
        value,
      }),
    );
  }
}
