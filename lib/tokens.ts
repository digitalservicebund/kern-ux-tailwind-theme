/**
 * The relevant types of design tokens specified by the KERN design system.
 */
export const kernTokenCategories = [
  "baselineTopPaddings",
  "baselineBottomPaddings",
  "borderWidths",
  "borderRadiuses",
  "colors",
  "dimensions",
  "fontFamilies",
  "fontSizes",
  "fontWeights",
  "lineHeights",
  "otherMetrics",
  "sizes",
  "shadowElevations",
  "spacings",
  "typographyWidths",
] as const;

export type KERNTokenCategory = (typeof kernTokenCategories)[number];

/**
 * Represents a design token (color, spacing value, etc.) from the KERN
 * design system. Each token corresponds to an CSS variable defined by
 * KERN's CSS file.
 */
export type KERNToken = Readonly<{
  /**
   * The design token's unique label within the category it belongs to.
   * Note that tokens belong to different categories may share the same label,
   * e.g. there is both a "spacings" and a "dimensions" token called "default".
   */
  label: string;
  /**
   * The name of the KERN CSS variable that represents the design token.
   */
  cssVariableName: string;
}>;

export type KERNTokensByCategory = {
  [key in KERNTokenCategory]: KERNToken[];
};

/**
 * Mapping of KERN CSS variable name patterns to the design token categories
 * they belong to.
 */
export const kernVariablePatternsByTokenCategory: Record<KERNTokenCategory, RegExp> = {
  baselineTopPaddings: /^--kern-metric-baseline-(.+)-padding-top$/,
  baselineBottomPaddings: /^--kern-metric-baseline-(.+)-padding-bottom$/,
  borderWidths: /^--kern-metric-border-width-(.+)$/,
  colors: /^--kern-color-(.+)$/,
  borderRadiuses: /^--kern-metric-border-radius-(.+)$/,
  dimensions: /^--kern-metric-dimension-(.+)$/,
  fontSizes: /^--kern-(?:typography-)?font-size-(.+)$/,
  fontWeights: /^--kern-typography-font-weight-(.+)$/,
  fontFamilies: /^--kern-typography-font-family-(.+)$/,
  lineHeights: /^--kern-typography-line-height-(.+)$/,
  otherMetrics: /^--kern-metric-(screen-size)$/,
  spacings: /^--kern-metric-space-(.+)$/,
  shadowElevations: /^--kern-shadow-elevation-(.+)$/,
  sizes: /^--kern-(\d+)$/,
  typographyWidths: /^--kern-typography-(reading-width)$/,
};

/**
 * Name patterns for KERN CSS variables that we ignore on purpose.
 * (The build fails if detects CSS variables in kern.css that are neither
 * extracted nor ignored.)
 */
export const kernVariablesToIgnore: RegExp[] = [
  // Component-specific variables make no sense to add to the theme
  /^--kern-component-.+$/,

  // Used within shadow elevation tokens, no need extract it separately
  /^--kern-shadow-color$/,
];

export function shouldKERNVariableBeIgnored(cssVariableName: string) {
  return kernVariablesToIgnore.some((pattern) => pattern.test(cssVariableName));
}
